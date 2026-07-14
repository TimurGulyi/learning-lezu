import { createContext, useContext } from 'react';
import { Category, Language, Word } from './types';
import { en } from './locales/en';
import { ru } from './locales/ru';

// en.ts is the source of truth for the key set; every locale must cover it.
export type StringKey = keyof typeof en;

const DICTS: Record<Language, Record<StringKey, string>> = { en, ru };

// Active UI language. App provides settings.language (falling back to 'en'
// while it is still null, e.g. pre-purchase onboarding and the picker).
export const LanguageContext = createContext<Language>('en');

export function useLanguage(): Language {
  return useContext(LanguageContext);
}

/**
 * Non-hook lookup for call sites without React context (e.g. scheduling the
 * reminder notification). Falls back to English for any missing value and
 * interpolates {placeholders} from vars.
 */
export function translate(
  lang: Language,
  key: StringKey,
  vars?: Record<string, string | number>
): string {
  const template = DICTS[lang]?.[key] ?? en[key];
  if (!vars) return template;
  return template.replace(/\{(\w+)\}/g, (match, name) =>
    name in vars ? String(vars[name]) : match
  );
}

/** Hook returning t(key, vars?) bound to the active language. */
export function useT() {
  const lang = useLanguage();
  return (key: StringKey, vars?: Record<string, string | number>) =>
    translate(lang, key, vars);
}

// Russian noun forms after a count: 1 -> one, 2-4 -> few, 0/5-20 -> many, with
// the 11-14 exception (11 слов, not 11 слово) carried by the %100 check.
function ruPluralForm(n: number): 'one' | 'few' | 'many' {
  const mod10 = n % 10;
  const mod100 = n % 100;
  if (mod10 === 1 && mod100 !== 11) return 'one';
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return 'few';
  return 'many';
}

/**
 * Picks the grammatically correct noun/adjective form for a count. English
 * only distinguishes one/many; Russian additionally needs "few" (2-4, 22-24,
 * etc.) per ruPluralForm.
 */
export function plural(
  lang: Language,
  n: number,
  forms: { one: string; few: string; many: string }
): string {
  if (lang === 'ru') return forms[ruPluralForm(n)];
  return n === 1 ? forms.one : forms.many;
}

/** Word gloss in the user's language, falling back to English. */
export function gloss(word: Word, lang: Language): string {
  return lang === 'ru' && word.ru ? word.ru : word.en;
}

/** Category name in the user's language, falling back to English. */
export function categoryName(cat: Category, lang: Language): string {
  return lang === 'ru' && cat.nameRu ? cat.nameRu : cat.name;
}

// Adding a locale later = add a dict in src/locales/ + one entry here.
export const LANGUAGES: {
  code: Language;
  name: string;
  nativeName: string;
  flag: string;
}[] = [
  { code: 'en', name: 'English', nativeName: 'English', flag: '🇬🇧' },
  { code: 'ru', name: 'Russian', nativeName: 'Русский', flag: '🇷🇺' },
];
