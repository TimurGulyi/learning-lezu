import { useEffect, useState } from 'react';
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
  checkEntitlement,
  getProducts,
  isUserCancelled,
  MONTHLY_ID,
  purchase,
  restore,
  YEARLY_ID,
} from '../iap';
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
}

export function PaywallScreen({ onEntitled }: Props) {
  const t = useTheme();
  const tr = useT();
  const [prices, setPrices] = useState<Record<string, string> | null>(null);
  const [selected, setSelected] = useState<string>(YEARLY_ID);
  const [busy, setBusy] = useState<'purchase' | 'restore' | null>(null);

  useEffect(() => {
    let alive = true;
    // A slow/unreachable network can leave the native StoreKit call hanging
    // indefinitely (it may never resolve OR reject) — race it against a
    // timeout so the paywall always falls back to usable pricing instead of
    // spinning forever.
    const timeout = new Promise<never>((_, reject) =>
      setTimeout(() => reject(new Error('getProducts timed out')), 6000)
    );
    Promise.race([getProducts(), timeout])
      .then((products) => {
        if (!alive) return;
        const byId: Record<string, string> = { ...FALLBACK_PRICES };
        for (const p of products) byId[p.id] = p.displayPrice;
        setPrices(byId);
      })
      .catch(() => {
        if (alive) setPrices(FALLBACK_PRICES);
      });
    return () => {
      alive = false;
    };
  }, []);

  const price = (id: string) => (prices ?? FALLBACK_PRICES)[id];

  const handlePurchase = async () => {
    setBusy('purchase');
    try {
      await purchase(selected);
      if (await checkEntitlement()) {
        onEntitled();
        return;
      }
      Alert.alert(tr('paywall.almostThereTitle'), tr('paywall.almostThereBody'));
    } catch (e) {
      if (!isUserCancelled(e)) {
        Alert.alert(
          tr('paywall.purchaseFailedTitle'),
          e instanceof Error ? e.message : tr('paywall.tryAgain')
        );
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
