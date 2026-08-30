// Currently unreachable: nothing in App.tsx renders this screen anymore (the
// voluntary 'paywall' screen state + its Settings entry point were removed).
// The only render path left is App.tsx's hard-entitlement-gate branch, which
// is itself dead while FREE_MODE is on (src/iap.ts). To bring this screen
// back: flip FREE_MODE to false in src/iap.ts, restore the 'paywall' screen
// state + render branch in App.tsx, and re-add an entry point that navigates
// to it (e.g. the "Support the developer" row in SettingsScreen.tsx). Kept
// intact and compiling otherwise — see src/iap.ts for the underlying gate.
import { useEffect, useRef, useState } from 'react';
import Ionicons from '@expo/vector-icons/Ionicons';
import {
  ActivityIndicator,
  Alert,
  Linking,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {
  getProducts,
  isPurchaseDeferred,
  isUserCancelled,
  MONTHLY_ID,
  pollEntitlement,
  purchase,
  restore,
  setPurchaseErrorHandler,
  YEARLY_ID,
} from '../iap';
import type { ExpoPurchaseError } from 'expo-iap';
import { StringKey, useT } from '../i18n';
import { androidTop, cardShadow, contentColumn, useTheme } from '../theme';

const TERMS_URL =
  'https://www.apple.com/legal/internet-services/itunes/dev/stdeula/';
const PRIVACY_URL = 'https://timurgulyi.github.io/learning-lezu/privacy/';

// Shown when the App Store hasn't answered (offline, slow network); the
// purchase flow itself always uses live store pricing.
const FALLBACK_PRICES: Record<string, string> = {
  [MONTHLY_ID]: '$2.99',
  [YEARLY_ID]: '$20.99',
};

const BENEFITS: { icon: keyof typeof Ionicons.glyphMap; textKey: StringKey }[] = [
  { icon: 'chatbubbles', textKey: 'paywall.benefitWords' },
  { icon: 'bulb', textKey: 'paywall.benefitSrs' },
  { icon: 'flame', textKey: 'paywall.benefitStreaks' },
];

interface Props {
  // Called once a subscription (or trial) is confirmed active.
  onEntitled: () => void;
  // Present only when the paywall was reached voluntarily (e.g. from
  // Settings, in FREE_MODE) rather than as a hard gate — shows a back
  // button so the screen can be dismissed without purchasing.
  onClose?: () => void;
}

export function PaywallScreen({ onEntitled, onClose }: Props) {
  const t = useTheme();
  const tr = useT();
  const [prices, setPrices] = useState<Record<string, string> | null>(null);
  // Tracks whether at least one *live* StoreKit product actually loaded. This
  // is separate from `prices` (which always resolves, falling back to
  // FALLBACK_PRICES for display) so we never fire requestPurchase for a SKU
  // StoreKit never loaded — the reviewer's failed-purchase path.
  const [productsLoaded, setProductsLoaded] = useState(false);
  const [selected, setSelected] = useState<string>(YEARLY_ID);
  const [busy, setBusy] = useState<'purchase' | 'restore' | null>(null);
  // Latest purchase error delivered via the StoreKit event listener, used to
  // tell a deferred "Ask to Buy" approval apart from a plain lag once the
  // entitlement poll comes back empty.
  const lastPurchaseError = useRef<ExpoPurchaseError | null>(null);

  // Fetches live StoreKit products, updating display prices and the
  // products-loaded gate. A slow/unreachable network can leave the native
  // call hanging indefinitely (it may never resolve OR reject) — race it
  // against a timeout so the paywall always falls back to usable pricing
  // instead of spinning forever. Returns true if a live product loaded.
  const loadProducts = async (): Promise<boolean> => {
    const timeout = new Promise<never>((_, reject) =>
      setTimeout(() => reject(new Error('getProducts timed out')), 6000)
    );
    try {
      const products = await Promise.race([getProducts(), timeout]);
      const byId: Record<string, string> = { ...FALLBACK_PRICES };
      for (const p of products) byId[p.id] = p.displayPrice;
      setPrices(byId);
      setProductsLoaded(products.length > 0);
      return products.length > 0;
    } catch {
      setPrices(FALLBACK_PRICES);
      setProductsLoaded(false);
      return false;
    }
  };

  useEffect(() => {
    loadProducts();
    // Observe purchase errors StoreKit delivers as events (failures and
    // deferred approvals) so handlePurchase can react to them.
    setPurchaseErrorHandler((error) => {
      lastPurchaseError.current = error;
    });
    return () => setPurchaseErrorHandler(null);
    // loadProducts is stable for our purposes (no external deps); run once.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const price = (id: string) => (prices ?? FALLBACK_PRICES)[id];

  const handlePurchase = async () => {
    setBusy('purchase');
    try {
      // Gate: never initiate a purchase for a SKU StoreKit didn't load. If the
      // live products aren't in yet, re-fetch and bail if they still fail.
      if (!productsLoaded && !(await loadProducts())) {
        Alert.alert(
          tr('paywall.unavailableTitle'),
          tr('paywall.unavailableBody')
        );
        return;
      }
      lastPurchaseError.current = null;
      await purchase(selected);
      // Entitlement can lag the transaction — poll before deciding anything.
      if (await pollEntitlement()) {
        onEntitled();
        return;
      }
      // Poll came back empty: a deferred "Ask to Buy" purchase is waiting for
      // approval, not stuck — show that instead of the generic message.
      if (isPurchaseDeferred(lastPurchaseError.current)) {
        Alert.alert(tr('paywall.pendingTitle'), tr('paywall.pendingBody'));
      } else {
        Alert.alert(
          tr('paywall.almostThereTitle'),
          tr('paywall.almostThereBody')
        );
      }
    } catch (e) {
      if (isPurchaseDeferred(e)) {
        Alert.alert(tr('paywall.pendingTitle'), tr('paywall.pendingBody'));
      } else if (!isUserCancelled(e)) {
        // Prefer a friendly message over the raw native error text.
        Alert.alert(tr('paywall.purchaseFailedTitle'), tr('paywall.tryAgain'));
      }
    } finally {
      setBusy(null);
    }
  };

  const handleRestore = async () => {
    setBusy('restore');
    try {
      if (await restore()) {
        onEntitled();
        return;
      }
      Alert.alert(
        tr('paywall.nothingToRestoreTitle'),
        tr('paywall.nothingToRestoreBody')
      );
    } catch (e) {
      Alert.alert(
        tr('paywall.restoreFailedTitle'),
        e instanceof Error ? e.message : tr('paywall.tryAgain')
      );
    } finally {
      setBusy(null);
    }
  };

  const plans = [
    {
      id: YEARLY_ID,
      name: tr('paywall.planYearly'),
      period: tr('paywall.periodYear'),
      badge: tr('paywall.badgeSave'),
    },
    {
      id: MONTHLY_ID,
      name: tr('paywall.planMonthly'),
      period: tr('paywall.periodMonth'),
      badge: null,
    },
  ];
  const selectedPlan = plans.find((p) => p.id === selected)!;

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: t.bg }]}>
      <ScrollView contentContainerStyle={[styles.content, contentColumn]}>
        {onClose && (
          <Pressable
            onPress={onClose}
            hitSlop={12}
            style={styles.back}
            accessibilityRole="button"
          >
            <Text style={[styles.backText, { color: t.accent }]}>
              {tr('settings.back')}
            </Text>
          </Pressable>
        )}
        <Text style={[styles.title, { color: t.text }]}>
          {tr('paywall.title')}
        </Text>
        <Text style={[styles.subtitle, { color: t.textSecondary }]}>
          {tr('paywall.subtitle')}
        </Text>

        <View style={styles.benefits}>
          {BENEFITS.map((b) => (
            <View key={b.icon} style={styles.benefitRow}>
              <View
                style={[styles.emojiChip, { backgroundColor: t.accentSoft }]}
                accessibilityElementsHidden
                importantForAccessibility="no-hide-descendants"
              >
                <Ionicons name={b.icon} size={22} color={t.accent} />
              </View>
              <Text style={[styles.benefitText, { color: t.text }]}>
                {tr(b.textKey)}
              </Text>
            </View>
          ))}
        </View>

        {prices === null ? (
          <View style={styles.plansLoading}>
            <ActivityIndicator color={t.accent} />
          </View>
        ) : (
          plans.map((plan) => {
            const on = plan.id === selected;
            return (
              <Pressable
                key={plan.id}
                onPress={() => setSelected(plan.id)}
                disabled={busy !== null}
                accessibilityRole="button"
                accessibilityState={{ selected: on, disabled: busy !== null }}
                style={[
                  styles.planCard,
                  cardShadow,
                  {
                    backgroundColor: on ? t.accentSoft : t.surface,
                    borderColor: on ? t.accent : 'transparent',
                    shadowColor: t.shadow,
                  },
                ]}
              >
                <View style={styles.planText}>
                  <View style={styles.planNameRow}>
                    <Text style={[styles.planName, { color: t.text }]}>
                      {plan.name}
                    </Text>
                    {plan.badge && (
                      <View style={[styles.badge, { backgroundColor: t.accent }]}>
                        <Text style={[styles.badgeText, { color: t.onAccent }]}>
                          {plan.badge}
                        </Text>
                      </View>
                    )}
                  </View>
                  <Text style={[styles.planPrice, { color: t.textSecondary }]}>
                    {tr('paywall.pricePerPeriod', {
                      price: price(plan.id),
                      period: plan.period,
                    })}
                  </Text>
                </View>
                <View
                  style={[
                    styles.radio,
                    on
                      ? { backgroundColor: t.accent, borderColor: t.accent }
                      : { borderColor: t.hairline },
                  ]}
                >
                  {on && <Ionicons name="checkmark" size={14} color={t.onAccent} />}
                </View>
              </Pressable>
            );
          })
        )}
      </ScrollView>

      <View style={[styles.footer, contentColumn]}>
        <Pressable
          disabled={busy !== null || prices === null}
          onPress={handlePurchase}
          accessibilityRole="button"
          accessibilityState={{ disabled: busy !== null || prices === null }}
          style={({ pressed }) => [
            styles.cta,
            { backgroundColor: t.accent },
            (pressed || busy !== null || prices === null) && styles.ctaDimmed,
          ]}
        >
          {busy === 'purchase' ? (
            <ActivityIndicator color={t.onAccent} />
          ) : (
            <Text style={[styles.ctaText, { color: t.onAccent }]}>
              {tr('paywall.cta')}
            </Text>
          )}
        </Pressable>
        <Text style={[styles.smallPrint, { color: t.textSecondary }]}>
          {tr('paywall.smallPrint', {
            price: price(selectedPlan.id),
            period: selectedPlan.period,
          })}
        </Text>
        <Pressable
          disabled={busy !== null}
          onPress={handleRestore}
          accessibilityRole="button"
          accessibilityState={{ disabled: busy !== null }}
          style={styles.restore}
        >
          <Text style={[styles.restoreText, { color: t.accent }]}>
            {busy === 'restore' ? tr('paywall.restoring') : tr('paywall.restore')}
          </Text>
        </Pressable>
        <View style={styles.links}>
          <Text
            style={[styles.link, { color: t.textSecondary }]}
            accessibilityRole="link"
            onPress={() => Linking.openURL(TERMS_URL)}
          >
            {tr('paywall.terms')}
          </Text>
          <Text style={[styles.linkDot, { color: t.textSecondary }]}>·</Text>
          <Text
            style={[styles.link, { color: t.textSecondary }]}
            accessibilityRole="link"
            onPress={() => Linking.openURL(PRIVACY_URL)}
          >
            {tr('paywall.privacy')}
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, paddingTop: androidTop },
  content: { padding: 20, paddingTop: 40, paddingBottom: 12 },
  back: { alignSelf: 'flex-start', marginBottom: 12 },
  backText: { fontSize: 17, fontWeight: '600' },
  title: { fontSize: 32, fontWeight: '700' },
  subtitle: { fontSize: 17, marginTop: 8 },
  benefits: { marginTop: 24, marginBottom: 8 },
  benefitRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
  },
  emojiChip: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  benefitText: { flex: 1, fontSize: 15, fontWeight: '500' },
  plansLoading: { paddingVertical: 40, alignItems: 'center' },
  planCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 16,
    borderWidth: 2,
    padding: 16,
    marginTop: 12,
  },
  planText: { flex: 1 },
  planNameRow: { flexDirection: 'row', alignItems: 'center' },
  planName: { fontSize: 17, fontWeight: '700' },
  badge: {
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 3,
    marginLeft: 10,
  },
  badgeText: { fontSize: 11, fontWeight: '700', letterSpacing: 0.5 },
  planPrice: { fontSize: 15, marginTop: 4 },
  radio: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 12,
  },
  footer: { padding: 20, paddingTop: 8 },
  cta: {
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: 'center',
  },
  ctaDimmed: { opacity: 0.8 },
  ctaText: { fontSize: 17, fontWeight: '700' },
  smallPrint: { fontSize: 13, textAlign: 'center', marginTop: 10 },
  restore: { alignItems: 'center', marginTop: 14, paddingVertical: 6 },
  restoreText: { fontSize: 15, fontWeight: '600' },
  links: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 8,
  },
  link: { fontSize: 13, textDecorationLine: 'underline' },
  linkDot: { fontSize: 13, marginHorizontal: 8 },
});
