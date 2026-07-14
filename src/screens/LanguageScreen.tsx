import {
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useT } from '../i18n';
import { androidTop, cardShadow, useTheme } from '../theme';

export interface LangOption {
  code: string;
  flag: string;
  name: string;
  disabled?: boolean;
}

interface Props {
  title: string;
  brand?: string;
  options: LangOption[];
  onSelect: (code: string) => void;
}

export function LanguageScreen({ title, brand, options, onSelect }: Props) {
  const t = useTheme();
  const tr = useT();

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: t.bg }]}>
      <ScrollView contentContainerStyle={styles.content}>
        {brand && (
          <Text style={[styles.brand, { color: t.accent }]}>{brand}</Text>
        )}
        <Text style={[styles.title, { color: t.text }]}>{title}</Text>
        <View
          style={[
            styles.card,
            cardShadow,
            { backgroundColor: t.surface, shadowColor: t.shadow },
          ]}
        >
          <View style={styles.cardInner}>
          {options.map((opt, i) => (
            <Pressable
              key={opt.code}
              disabled={opt.disabled}
              onPress={() => onSelect(opt.code)}
              style={({ pressed }) => [
                styles.row,
                i < options.length - 1 && [
                  styles.rowBorder,
                  { borderBottomColor: t.hairline },
                ],
                pressed && { backgroundColor: t.surfaceAlt },
              ]}
            >
              <Text style={styles.flag}>{opt.flag}</Text>
              <Text
                style={[
                  styles.name,
                  { color: opt.disabled ? t.textSecondary : t.text },
                ]}
              >
                {opt.name}
              </Text>
              {opt.disabled && (
                <View style={[styles.soonTag, { backgroundColor: t.accentSoft }]}>
                  <Text style={[styles.soonText, { color: t.accent }]}>
                    {tr('onboarding.soon')}
                  </Text>
                </View>
              )}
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
  brand: {
    fontSize: 15,
    fontWeight: '700',
    letterSpacing: 1,
    textTransform: 'uppercase',
    marginBottom: 10,
  },
  title: {
    fontSize: 30,
    fontWeight: '700',
    marginBottom: 28,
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
    minHeight: 60,
    paddingHorizontal: 18,
  },
  rowBorder: {
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  flag: { fontSize: 26, marginRight: 14 },
  name: { fontSize: 17, flex: 1 },
  soonTag: {
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  soonText: { fontSize: 12, fontWeight: '600' },
});
