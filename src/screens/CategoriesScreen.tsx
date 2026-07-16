import { useState } from 'react';
import Ionicons from '@expo/vector-icons/Ionicons';
import {
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { CATEGORIES } from '../data';
import { categoryName, plural, useLanguage, useT } from '../i18n';
import { androidTop, cardShadow, contentColumn, useTheme } from '../theme';

// UI-layer mapping from category id to its Ionicons glyph; the data files
// keep their emoji field untouched (and harness-covered).
const CATEGORY_ICONS: Record<string, keyof typeof Ionicons.glyphMap> = {
  animals: 'paw',
  body: 'body',
  clothes: 'shirt',
  colors: 'color-palette',
  essentials: 'chatbubbles',
  family: 'people',
  food: 'restaurant',
  home: 'home',
  nature: 'leaf',
  numbers: 'keypad',
  time: 'time',
  travel: 'airplane',
  verbs: 'walk',
};

interface Props {
  title: string;
  initial: string[];
  buttonLabel: string;
  onDone: (ids: string[]) => void;
}

export function CategoriesScreen({ title, initial, buttonLabel, onDone }: Props) {
  const t = useTheme();
  const tr = useT();
  const lang = useLanguage();
  const [selected, setSelected] = useState<string[]>(initial);

  const toggle = (id: string) =>
    setSelected((s) =>
      s.includes(id) ? s.filter((x) => x !== id) : [...s, id]
    );

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: t.bg }]}>
      <ScrollView contentContainerStyle={[styles.content, contentColumn]}>
        <Text style={[styles.title, { color: t.text }]}>{title}</Text>
        <Text style={[styles.subtitle, { color: t.textSecondary }]}>
          {tr('categories.subtitle')}
        </Text>
        <View
          style={[
            styles.card,
            cardShadow,
            { backgroundColor: t.surface, shadowColor: t.shadow },
          ]}
        >
          <View style={styles.cardInner}>
            {CATEGORIES.map((cat, i) => {
              const on = selected.includes(cat.id);
              return (
                <Pressable
                  key={cat.id}
                  onPress={() => toggle(cat.id)}
                  accessibilityRole="checkbox"
                  accessibilityState={{ checked: on }}
                  accessibilityLabel={categoryName(cat, lang)}
                  style={({ pressed }) => [
                    styles.row,
                    i < CATEGORIES.length - 1 && [
                      styles.rowBorder,
                      { borderBottomColor: t.hairline },
                    ],
                    pressed && { backgroundColor: t.surfaceAlt },
                  ]}
                >
                  <View
                    style={[styles.emojiChip, { backgroundColor: t.accentSoft }]}
                    accessibilityElementsHidden
                    importantForAccessibility="no-hide-descendants"
                  >
                    <Ionicons
                      name={CATEGORY_ICONS[cat.id] ?? 'grid'}
                      size={22}
                      color={t.accent}
                    />
                  </View>
                  <View style={styles.rowText}>
                    <Text style={[styles.name, { color: t.text }]}>
                      {categoryName(cat, lang)}
                    </Text>
                    <Text style={[styles.count, { color: t.textSecondary }]}>
                      {tr('categories.wordCount', {
                        n: cat.words.length,
                        word: plural(lang, cat.words.length, {
                          one: tr('categories.wordOne'),
                          few: tr('categories.wordFew'),
                          many: tr('categories.wordMany'),
                        }),
                      })}
                    </Text>
                  </View>
                  <View
                    style={[
                      styles.checkbox,
                      on
                        ? { backgroundColor: t.accent, borderColor: t.accent }
                        : { borderColor: t.hairline },
                    ]}
                  >
                    {on && (
                      <Ionicons name="checkmark" size={15} color={t.onAccent} />
                    )}
                  </View>
                </Pressable>
              );
            })}
          </View>
        </View>
      </ScrollView>
      <View style={[styles.footer, contentColumn, { backgroundColor: t.bg }]}>
        <Pressable
          disabled={selected.length === 0}
          onPress={() => onDone(selected)}
          accessibilityRole="button"
          accessibilityState={{ disabled: selected.length === 0 }}
          style={({ pressed }) => [
            styles.button,
            { backgroundColor: t.accent },
            selected.length === 0 && styles.buttonDisabled,
            pressed && styles.buttonPressed,
          ]}
        >
          <Text style={[styles.buttonText, { color: t.onAccent }]}>
            {buttonLabel}
          </Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, paddingTop: androidTop },
  content: { padding: 20, paddingTop: 40, paddingBottom: 12 },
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
    minHeight: 64,
    paddingVertical: 10,
    paddingHorizontal: 16,
  },
  rowBorder: {
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  emojiChip: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  rowText: { flex: 1 },
  name: { fontSize: 17, fontWeight: '600' },
  count: { fontSize: 13, marginTop: 2 },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  footer: { padding: 20, paddingTop: 12 },
  button: {
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: 'center',
  },
  buttonDisabled: { opacity: 0.4 },
  buttonPressed: { opacity: 0.8 },
  buttonText: { fontSize: 17, fontWeight: '700' },
});
