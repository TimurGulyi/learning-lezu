import {
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { LANGUAGES, useT } from '../i18n';
import { Language } from '../types';
import { androidTop, cardShadow, contentColumn, useTheme } from '../theme';

interface Props {
  // Called with the chosen UI language; not skippable (it's one tap).
  onSelect: (code: Language) => void;
}

// Post-purchase, one-time: shown at 'home' while settings.language is null.
export function LanguagePickerScreen({ onSelect }: Props) {
  const t = useTheme();
  const tr = useT();

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: t.bg }]}>
      <ScrollView contentContainerStyle={[styles.content, contentColumn]}>
        <Text style={[styles.title, { color: t.text }]}>
          {tr('picker.title')}
        </Text>
        <Text style={[styles.subtitle, { color: t.textSecondary }]}>
          {tr('picker.subtitle')}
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
                onPress={() => onSelect(l.code)}
                accessibilityRole="button"
                accessibilityLabel={l.nativeName}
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
                <Text style={[styles.name, { color: t.text }]}>
                  {l.nativeName}
                </Text>
                <Text style={[styles.chevron, { color: t.textSecondary }]}>
                  ›
                </Text>
              </Pressable>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, paddingTop: androidTop },
  content: { padding: 20, paddingTop: 40 },
  title: { fontSize: 30, fontWeight: '700' },
  subtitle: { fontSize: 15, marginTop: 8, marginBottom: 28 },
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
    minHeight: 60,
    paddingHorizontal: 18,
  },
  rowBorder: {
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  flag: { fontSize: 26, marginRight: 14 },
  name: { fontSize: 17, fontWeight: '600', flex: 1 },
  chevron: { fontSize: 24, lineHeight: 26 },
});
