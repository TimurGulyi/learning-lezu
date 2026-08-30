import {
  Alert,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Settings } from '../types';
import { LANGUAGES, StringKey, useLanguage, useT } from '../i18n';
import { syncReminder } from '../notifications';
import { androidTop, cardShadow, contentColumn, useTheme } from '../theme';

interface Props {
  settings: Settings;
  onChange: (patch: Partial<Settings>) => void;
  onResetProgress: () => void;
  // Clears the tutorialSeen flag; the overlay shows again on Home.
  onReplayTutorial: () => void;
  // Opens the (optional, voluntary) purchase flow. Content is free for
  // everyone — this is reachable only from here, never forced.
  onOpenPaywall: () => void;
  onClose: () => void;
}

const THEME_OPTIONS: { value: Settings['theme']; labelKey: StringKey }[] = [
  { value: 'system', labelKey: 'settings.themeSystem' },
  { value: 'light', labelKey: 'settings.themeLight' },
  { value: 'dark', labelKey: 'settings.themeDark' },
];

const REMINDER_TIMES = [
  { hour: 8, minute: 0 },
  { hour: 12, minute: 0 },
  { hour: 19, minute: 0 },
  { hour: 21, minute: 0 },
];

const pad = (n: number) => String(n).padStart(2, '0');

export function SettingsScreen({
  settings,
  onChange,
  onResetProgress,
  onReplayTutorial,
  onOpenPaywall,
  onClose,
}: Props) {
  const t = useTheme();
  const tr = useT();
  const lang = useLanguage();

  const toggleReminder = async (enabled: boolean) => {
    const next = { ...settings.reminder, enabled };
    onChange({ reminder: next });
    const ok = await syncReminder(next, lang);
    if (enabled && !ok) {
      onChange({ reminder: { ...next, enabled: false } });
      Alert.alert(
        tr('settings.notificationsOffTitle'),
        tr('settings.notificationsOffBody')
      );
    }
  };

  // Tapping the time row cycles through the presets.
  const cycleReminderTime = () => {
    const i = REMINDER_TIMES.findIndex(
      (p) =>
        p.hour === settings.reminder.hour &&
        p.minute === settings.reminder.minute
    );
    const next = {
      ...settings.reminder,
      ...REMINDER_TIMES[(i + 1) % REMINDER_TIMES.length],
    };
    onChange({ reminder: next });
    syncReminder(next, lang);
  };

  const confirmReset = () =>
    Alert.alert(tr('settings.resetConfirmTitle'), tr('settings.resetConfirmBody'), [
      { text: tr('settings.cancel'), style: 'cancel' },
      {
        text: tr('settings.reset'),
        style: 'destructive',
        onPress: () => {
          onResetProgress();
          onClose();
        },
      },
    ]);

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: t.bg }]}>
      <ScrollView contentContainerStyle={[styles.content, contentColumn]}>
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
        <Text style={[styles.title, { color: t.text }]}>
          {tr('settings.title')}
        </Text>

        <Text style={[styles.sectionLabel, { color: t.textSecondary }]}>
          {tr('settings.languageSection')}
        </Text>
        <View
          style={[
            styles.card,
            cardShadow,
            { backgroundColor: t.surface, shadowColor: t.shadow },
          ]}
        >
          <View style={styles.cardInner}>
            {LANGUAGES.map((l, i) => (
              <Pressable
                key={l.code}
                onPress={() => onChange({ language: l.code })}
                accessibilityRole="button"
                accessibilityState={{ selected: settings.language === l.code }}
                style={({ pressed }) => [
                  styles.row,
                  i < LANGUAGES.length - 1 && [
                    styles.rowBorder,
                    { borderBottomColor: t.hairline },
                  ],
                  pressed && { backgroundColor: t.surfaceAlt },
                ]}
              >
                <Text style={styles.flag}>{l.flag}</Text>
                <Text style={[styles.rowText, styles.langName, { color: t.text }]}>
                  {l.nativeName}
                </Text>
                {settings.language === l.code && (
                  <Ionicons name="checkmark" size={18} color={t.accent} />
                )}
              </Pressable>
            ))}
          </View>
        </View>

        <Text style={[styles.sectionLabel, { color: t.textSecondary }]}>
          {tr('settings.themeSection')}
        </Text>
        <View
          style={[
            styles.card,
            cardShadow,
            { backgroundColor: t.surface, shadowColor: t.shadow },
          ]}
        >
          <View style={styles.cardInner}>
            {THEME_OPTIONS.map((opt, i) => (
              <Pressable
                key={opt.value}
                onPress={() => onChange({ theme: opt.value })}
                accessibilityRole="button"
                accessibilityState={{ selected: settings.theme === opt.value }}
                style={({ pressed }) => [
                  styles.row,
                  i < THEME_OPTIONS.length - 1 && [
                    styles.rowBorder,
                    { borderBottomColor: t.hairline },
                  ],
                  pressed && { backgroundColor: t.surfaceAlt },
                ]}
              >
                <Text style={[styles.rowText, { color: t.text }]}>
                  {tr(opt.labelKey)}
                </Text>
                {settings.theme === opt.value && (
                  <Ionicons name="checkmark" size={18} color={t.accent} />
                )}
              </Pressable>
            ))}
          </View>
        </View>

        <Text style={[styles.sectionLabel, { color: t.textSecondary }]}>
          {tr('settings.audioSection')}
        </Text>
        <View
          style={[
            styles.card,
            cardShadow,
            { backgroundColor: t.surface, shadowColor: t.shadow },
          ]}
        >
          <View style={[styles.row, styles.switchRow]}>
            <Text style={[styles.rowText, { color: t.text }]}>
              {tr('settings.autoPlay')}
            </Text>
            <Switch
              value={settings.autoPlay}
              onValueChange={(v) => onChange({ autoPlay: v })}
              trackColor={{ true: t.accent }}
            />
          </View>
        </View>

        <Text style={[styles.sectionLabel, { color: t.textSecondary }]}>
          {tr('settings.reminderSection')}
        </Text>
        <View
          style={[
            styles.card,
            cardShadow,
            { backgroundColor: t.surface, shadowColor: t.shadow },
          ]}
        >
          <View style={styles.cardInner}>
            <View style={[styles.row, styles.switchRow]}>
              <Text style={[styles.rowText, { color: t.text }]}>
                {tr('settings.dailyReminder')}
              </Text>
              <Switch
                value={settings.reminder.enabled}
                onValueChange={toggleReminder}
                trackColor={{ true: t.accent }}
              />
            </View>
            {settings.reminder.enabled && (
              <Pressable
                onPress={cycleReminderTime}
                accessibilityRole="button"
                style={({ pressed }) => [
                  styles.row,
                  styles.rowTopBorder,
                  { borderTopColor: t.hairline },
                  pressed && { backgroundColor: t.surfaceAlt },
                ]}
              >
                <Text style={[styles.rowText, { color: t.text }]}>
                  {tr('settings.time')}
                </Text>
                <Text style={[styles.rowText, { color: t.textSecondary }]}>
                  {pad(settings.reminder.hour)}:{pad(settings.reminder.minute)}
                  {'  ›'}
                </Text>
              </Pressable>
            )}
          </View>
        </View>

        <Text style={[styles.sectionLabel, { color: t.textSecondary }]}>
          {tr('settings.helpSection')}
        </Text>
        <View
          style={[
            styles.card,
            cardShadow,
            { backgroundColor: t.surface, shadowColor: t.shadow },
          ]}
        >
          <View style={styles.cardInner}>
            <Pressable
              onPress={() => {
                onReplayTutorial();
                onClose();
              }}
              accessibilityRole="button"
              style={({ pressed }) => [
                styles.row,
                pressed && { backgroundColor: t.surfaceAlt },
              ]}
            >
              <Text style={[styles.rowText, { color: t.text }]}>
                {tr('settings.replayTutorial')}
              </Text>
              <Text style={[styles.chevron, { color: t.textSecondary }]}>›</Text>
            </Pressable>
          </View>
        </View>

        <Text style={[styles.sectionLabel, { color: t.textSecondary }]}>
          {tr('settings.supportSection')}
        </Text>
        <View
          style={[
            styles.card,
            cardShadow,
            { backgroundColor: t.surface, shadowColor: t.shadow },
          ]}
        >
          <View style={styles.cardInner}>
            <Pressable
              onPress={onOpenPaywall}
              accessibilityRole="button"
              style={({ pressed }) => [
                styles.row,
                pressed && { backgroundColor: t.surfaceAlt },
              ]}
            >
              <Text style={[styles.rowText, { color: t.text }]}>
                {tr('settings.supportDeveloper')}
              </Text>
              <Text style={[styles.chevron, { color: t.textSecondary }]}>›</Text>
            </Pressable>
          </View>
        </View>

        <Text style={[styles.sectionLabel, { color: t.textSecondary }]}>
          {tr('settings.dangerSection')}
        </Text>
        <View
          style={[
            styles.card,
            cardShadow,
            { backgroundColor: t.surface, shadowColor: t.shadow },
          ]}
        >
          <View style={styles.cardInner}>
            <Pressable
              onPress={confirmReset}
              accessibilityRole="button"
              style={({ pressed }) => [
                styles.row,
                pressed && { backgroundColor: t.surfaceAlt },
              ]}
            >
              <Text style={[styles.rowText, { color: t.red }]}>
                {tr('settings.resetProgress')}
              </Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, paddingTop: androidTop },
  content: { padding: 20, paddingTop: 20, paddingBottom: 40 },
  back: { alignSelf: 'flex-start' },
  backText: { fontSize: 17, fontWeight: '600' },
  title: { fontSize: 30, fontWeight: '700', marginTop: 12 },
  sectionLabel: {
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 1,
    marginTop: 28,
    marginBottom: 10,
    marginLeft: 4,
  },
  card: {
    borderRadius: 16,
  },
  cardInner: {
    borderRadius: 16,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 56,
    paddingVertical: 10,
    paddingHorizontal: 16,
  },
  rowBorder: {
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  rowTopBorder: {
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  switchRow: { paddingVertical: 8 },
  rowText: { fontSize: 17, fontWeight: '600' },
  langName: { flex: 1 },
  flag: { fontSize: 22, marginRight: 12 },
  chevron: { fontSize: 24, lineHeight: 26 },
});
