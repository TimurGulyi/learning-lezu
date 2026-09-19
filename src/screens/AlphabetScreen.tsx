import { Pressable, SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';
import { ALPHABET, CATEGORIES } from '../data';
import { Word } from '../types';
import { gloss, useLanguage, useT } from '../i18n';
import { androidTop, cardShadow, contentColumn, useTheme } from '../theme';

interface Props {
  onBack: () => void;
}

// The word categories are used to find a real example word starting with each
// letter. This screen is reference-only until separate letter-name recordings
// are added.
const WORD_CATEGORIES = CATEGORIES;

// First word (scanning the word categories in their fixed order) whose hy
// starts with the letter's upper or lower glyph, keyed by letter id.
// Computed once at module load — 39 letters over ~600 words is cheap, and it
// never changes at runtime, so there is no reason to redo it per render.
const EXAMPLE_BY_LETTER: Record<string, Word | undefined> = {};
for (const letter of ALPHABET) {
  outer: for (const cat of WORD_CATEGORIES) {
    for (const w of cat.words) {
      if (w.hy.startsWith(letter.upper) || w.hy.startsWith(letter.lower)) {
        EXAMPLE_BY_LETTER[letter.id] = w;
        break outer;
      }
    }
  }
}

export function AlphabetScreen({ onBack }: Props) {
  const t = useTheme();
  const tr = useT();
  const lang = useLanguage();

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: t.bg }]}>
      <ScrollView contentContainerStyle={[styles.content, contentColumn]}>
        <Pressable
          onPress={onBack}
          hitSlop={12}
          style={styles.back}
          accessibilityRole="button"
        >
          <Text style={[styles.backText, { color: t.accent }]}>
            {tr('settings.back')}
          </Text>
        </Pressable>
        <Text style={[styles.title, { color: t.text }]}>
          {tr('alphabet.title')}
        </Text>
        <Text style={[styles.subtitle, { color: t.textSecondary }]}>
          {tr('alphabet.subtitle')}
        </Text>

        <View
          style={[
            styles.card,
            cardShadow,
            { backgroundColor: t.surface, shadowColor: t.shadow },
          ]}
        >
          <View style={styles.cardInner}>
            {ALPHABET.map((letter, i) => {
              const example = EXAMPLE_BY_LETTER[letter.id];
              const nameLatin = lang === 'ru' ? letter.nameRu : letter.nameTranslit;
              return (
                <View
                  key={letter.id}
                  accessibilityLabel={`${letter.upper} ${letter.lower}, ${letter.name}`}
                  style={[
                    styles.row,
                    i < ALPHABET.length - 1 && [
                      styles.rowBorder,
                      { borderBottomColor: t.hairline },
                    ],
                  ]}
                >
                  <View
                    style={[styles.glyphChip, { backgroundColor: t.accentSoft }]}
                  >
                    <Text style={[styles.glyphText, { color: t.accent }]}>
                      {letter.upper}
                      {'\n'}
                      {letter.lower}
                    </Text>
                  </View>
                  <View style={styles.rowText}>
                    <Text style={[styles.name, { color: t.text }]}>
                      {letter.name} · {nameLatin}
                    </Text>
                    <Text style={[styles.sound, { color: t.textSecondary }]}>
                      {letter.sound}
                    </Text>
                    <Text style={[styles.example, { color: t.textSecondary }]}>
                      {example
                        ? `${tr('alphabet.exampleLabel')}: ${example.hy} (${example.translit}) — ${gloss(example, lang)}`
                        : tr('alphabet.noExample')}
                    </Text>
                  </View>
                </View>
              );
            })}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, paddingTop: androidTop },
  content: { padding: 20, paddingTop: 40, paddingBottom: 40 },
  back: { alignSelf: 'flex-start', marginBottom: 8 },
  backText: { fontSize: 17, fontWeight: '600' },
  title: { fontSize: 30, fontWeight: '700' },
  subtitle: {
    fontSize: 15,
    marginTop: 8,
    marginBottom: 24,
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
    minHeight: 72,
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  rowBorder: {
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  glyphChip: {
    width: 52,
    height: 52,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  glyphText: {
    fontSize: 16,
    fontWeight: '700',
    textAlign: 'center',
    lineHeight: 20,
  },
  rowText: { flex: 1 },
  name: { fontSize: 17, fontWeight: '600' },
  sound: { fontSize: 13, marginTop: 2 },
  example: { fontSize: 13, marginTop: 4 },
});
