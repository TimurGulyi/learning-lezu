export interface Word {
  id: string; // "<categoryId>-<n>", e.g. "food-1"
  en: string; // English gloss
  ru: string; // Russian gloss
  hy: string; // Eastern Armenian, Armenian script
  translit: string; // Latin transliteration of the Armenian
}

export interface Category {
  id: string;
  name: string; // English name
  nameRu: string; // Russian name
  nameHy: string; // Armenian name
  emoji: string;
  words: Word[];
}

export type Rating = 'again' | 'hard' | 'good' | 'easy';

export interface WordProgress {
  wordId: string;
  reps: number; // successful reviews in a row (0 = new/relearning)
  ease: number; // SM-2 ease factor, starts at 2.5
  interval: number; // current interval in days
  due: string; // YYYY-MM-DD when next review is due
}

// Last-known subscription state, cached so cold offline launches honor the
// most recent App Store check. Refreshed on launch and after purchase/restore.
export interface Entitlement {
  active: boolean;
  checkedAt: string | null; // ISO timestamp of the last successful store check
}

export type Language = 'en' | 'ru';

export interface Settings {
  theme: 'system' | 'light' | 'dark';
  // null until chosen post-purchase; drives full UI + gloss localization.
  language: Language | null;
  autoPlay: boolean; // auto-play word audio when the Armenian side is revealed
  // Default OFF: the notification permission prompt only fires on explicit opt-in.
  reminder: { enabled: boolean; hour: number; minute: number };
}

export interface AppState {
  onboarded: boolean;
  nativeLang: string; // e.g. "en"
  settings: Settings;
  selectedCategories: string[]; // category ids
  progress: Record<string, WordProgress>; // by wordId
  introducedByDate: Record<string, string[]>; // YYYY-MM-DD -> wordIds first shown that day
  // graceUsedOn: date the weekly grace day was last consumed (a single missed
  // day is forgiven at most once every 7 days), null if never used.
  streak: { count: number; lastStudyDate: string | null; graceUsedOn: string | null };
  entitlement: Entitlement;
  // Legacy: gated the old "install the Armenian voice" notice, removed when
  // pronunciation moved to bundled clips. Kept so persisted state stays valid.
  ttsNoticeShown: boolean;
  tutorialSeen: boolean;
}
