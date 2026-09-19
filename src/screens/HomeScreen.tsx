import {
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Session } from '../session';
import { plural, useLanguage, useT } from '../i18n';
import { androidTop, cardShadow, contentColumn, useTheme } from '../theme';

interface Props {
  streak: number;
  // True when the streak grace day was consumed today; shows the explainer.
  graceUsedToday: boolean;
  session: Session;
  // Count of learned words available to Practice; 0 disables the row.
  practiceCount: number;
  onStart: () => void;
  onPractice: () => void;
  onCategories: () => void;
  onSettings: () => void;
  onOpenAlphabet: () => void;
}

export function HomeScreen({
  streak,
  graceUsedToday,
  session,
  practiceCount,
  onStart,
  onPractice,
  onCategories,
  onSettings,
  onOpenAlphabet,
}: Props) {
  const t = useTheme();
  const tr = useT();
  const lang = useLanguage();
  const total = session.newWords.length + session.reviews.length;

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: t.bg }]}>
      <View style={[styles.content, contentColumn]}>
        <Text style={[styles.greeting, { color: t.text }]}>
          {tr('home.greeting')}
        </Text>
        <Text style={[styles.streak, { color: t.textSecondary }]}>
          <Ionicons name="flame" size={16} color={t.orange} />{' '}
          {tr('home.streak', { n: streak })}
        </Text>
        {graceUsedToday && (
          <Text style={[styles.graceHint, { color: t.green }]}>
            {tr('home.streakSaved')}
          </Text>
        )}

        <View
          style={[
            styles.card,
            cardShadow,
            { backgroundColor: t.surface, shadowColor: t.shadow },
          ]}
        >
          <Text style={[styles.cardLabel, { color: t.textSecondary }]}>
            {tr('home.todayLabel')}
          </Text>
          {total > 0 ? (
            <>
              <Text style={[styles.cardTitle, { color: t.text }]}>
                {tr('home.todaySummary', {
                  n: session.newWords.length,
                  m: session.reviews.length,
                  newWord: plural(lang, session.newWords.length, {
                    one: tr('home.newWordOne'),
                    few: tr('home.newWordFew'),
                    many: tr('home.newWordMany'),
                  }),
                  reviewWord: plural(lang, session.reviews.length, {
                    one: tr('home.reviewOne'),
                    few: tr('home.reviewFew'),
                    many: tr('home.reviewMany'),
                  }),
                })}
              </Text>
              <Pressable
                onPress={onStart}
                accessibilityRole="button"
                style={({ pressed }) => [
                  styles.button,
                  { backgroundColor: t.accent },
                  pressed && styles.buttonPressed,
                ]}
              >
                <Text style={[styles.buttonText, { color: t.onAccent }]}>
                  {tr('home.startStudying')}
                </Text>
              </Pressable>
            </>
          ) : (
            <View style={[styles.donePill, { backgroundColor: t.green + '1F' }]}>
              <Text style={[styles.doneText, { color: t.green }]}>
                {tr('home.allDone')}
              </Text>
            </View>
          )}
        </View>

        <Pressable
          onPress={onPractice}
          disabled={practiceCount === 0}
          accessibilityRole="button"
          accessibilityState={{ disabled: practiceCount === 0 }}
          style={({ pressed }) => [
            styles.catCard,
            cardShadow,
            {
              backgroundColor: pressed ? t.surfaceAlt : t.surface,
              shadowColor: t.shadow,
            },
            practiceCount === 0 && styles.rowDisabled,
          ]}
        >
          <View>
            <Text style={[styles.catText, { color: t.text }]}>
              {tr('home.practice')}
            </Text>
            {practiceCount === 0 && (
              <Text style={[styles.rowSubtitle, { color: t.textSecondary }]}>
                {tr('home.practiceEmpty')}
              </Text>
            )}
          </View>
          <Text style={[styles.chevron, { color: t.textSecondary }]}>›</Text>
        </Pressable>

        <Pressable
          onPress={onCategories}
          accessibilityRole="button"
          style={({ pressed }) => [
            styles.catCard,
            styles.settingsCard,
            cardShadow,
            {
              backgroundColor: pressed ? t.surfaceAlt : t.surface,
              shadowColor: t.shadow,
            },
          ]}
        >
          <Text style={[styles.catText, { color: t.text }]}>
            {tr('home.categories')}
          </Text>
          <Text style={[styles.chevron, { color: t.textSecondary }]}>›</Text>
        </Pressable>

        <Pressable
          onPress={onOpenAlphabet}
          accessibilityRole="button"
          style={({ pressed }) => [
            styles.catCard,
            styles.settingsCard,
            cardShadow,
            {
              backgroundColor: pressed ? t.surfaceAlt : t.surface,
              shadowColor: t.shadow,
            },
          ]}
        >
          <Text style={[styles.catText, { color: t.text }]}>
            {tr('home.alphabet')}
          </Text>
          <Text style={[styles.chevron, { color: t.textSecondary }]}>›</Text>
        </Pressable>

        <Pressable
          onPress={onSettings}
          accessibilityRole="button"
          style={({ pressed }) => [
            styles.catCard,
            styles.settingsCard,
            cardShadow,
            {
              backgroundColor: pressed ? t.surfaceAlt : t.surface,
              shadowColor: t.shadow,
            },
          ]}
        >
          <Text style={[styles.catText, { color: t.text }]}>
            {tr('home.settings')}
          </Text>
          <Text style={[styles.chevron, { color: t.textSecondary }]}>›</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, paddingTop: androidTop },
  content: { flex: 1, padding: 20, paddingTop: 40 },
  greeting: { fontSize: 32, fontWeight: '700' },
  streak: { fontSize: 17, marginTop: 10 },
  card: {
    borderRadius: 16,
    padding: 20,
    marginTop: 28,
  },
  cardLabel: {
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 1,
  },
  cardTitle: { fontSize: 20, fontWeight: '600', marginTop: 8 },
  button: {
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 20,
  },
  buttonPressed: { opacity: 0.8 },
  buttonText: { fontSize: 17, fontWeight: '700' },
  donePill: {
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 14,
  },
  doneText: { fontSize: 17, fontWeight: '600' },
  catCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 16,
    minHeight: 60,
    paddingHorizontal: 20,
    marginTop: 20,
  },
  settingsCard: { marginTop: 12 },
  catText: { fontSize: 17, fontWeight: '600' },
  chevron: { fontSize: 24, lineHeight: 26 },
  graceHint: { fontSize: 14, fontWeight: '600', marginTop: 6 },
  rowDisabled: { opacity: 0.55 },
  rowSubtitle: { fontSize: 13, marginTop: 2 },
});
