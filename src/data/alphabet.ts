// The Armenian alphabet as a reference screen. It deliberately stays separate
// from the vocabulary/SRS bank: each vocabulary word has a bundled clip, while
// a letter's name needs its own recorded pronunciation before it can promise
// audio playback. Keeping the two sets separate prevents silent cards from
// appearing in normal study sessions.
//
// Orthography: reformed Eastern Armenian (matches the rest of the bank). That
// is why standalone Ւ ւ is absent — reformed Eastern only uses it inside the
// ու digraph — and why ու and և are taught as the digraph/ligature a reader
// actually needs. 39 characters total: 37 letters + ու + և.
//
// Sound values use the app's transliteration scheme (see WORDBANK_REVIEW.md):
// aspirate/plain and voiced/voiceless pairs collapse to one Latin value
// (ծ/ց=ts, ճ/չ=ch, տ/թ=t, պ/փ=p, կ/ք=k, ր/ռ=r), exactly as the word bank does.

export interface Letter {
  id: string; // "alphabet-<n>", 1-based for stable rendering keys
  upper: string; // uppercase glyph, e.g. "Ա"
  lower: string; // lowercase glyph, e.g. "ա"
  name: string; // Armenian letter name, e.g. "այբ"
  nameTranslit: string; // Latin transliteration of the name, e.g. "ayb"
  nameRu: string; // Russian transliteration of the name, e.g. "айб"
  sound: string; // approximate sound value in the app's scheme, e.g. "a"
}

// prettier-ignore
const LETTERS: Omit<Letter, 'id'>[] = [
  { upper: 'Ա', lower: 'ա', name: 'այբ',   nameTranslit: 'ayb',   nameRu: 'айб',   sound: 'a' },
  { upper: 'Բ', lower: 'բ', name: 'բեն',   nameTranslit: 'ben',   nameRu: 'бен',   sound: 'b' },
  { upper: 'Գ', lower: 'գ', name: 'գիմ',   nameTranslit: 'gim',   nameRu: 'гим',   sound: 'g' },
  { upper: 'Դ', lower: 'դ', name: 'դա',    nameTranslit: 'da',    nameRu: 'да',    sound: 'd' },
  { upper: 'Ե', lower: 'ե', name: 'եչ',    nameTranslit: 'yech',  nameRu: 'еч',    sound: 'e / ye' },
  { upper: 'Զ', lower: 'զ', name: 'զա',    nameTranslit: 'za',    nameRu: 'за',    sound: 'z' },
  { upper: 'Է', lower: 'է', name: 'է',     nameTranslit: 'e',     nameRu: 'э',     sound: 'e' },
  { upper: 'Ը', lower: 'ը', name: 'ըթ',    nameTranslit: 'ət',    nameRu: 'ыт',    sound: 'ə' },
  { upper: 'Թ', lower: 'թ', name: 'թո',    nameTranslit: 'to',    nameRu: 'то',    sound: 't' },
  { upper: 'Ժ', lower: 'ժ', name: 'ժե',    nameTranslit: 'zhe',   nameRu: 'же',    sound: 'zh' },
  { upper: 'Ի', lower: 'ի', name: 'ինի',   nameTranslit: 'ini',   nameRu: 'ини',   sound: 'i' },
  { upper: 'Լ', lower: 'լ', name: 'լյուն', nameTranslit: 'lyun',  nameRu: 'люн',   sound: 'l' },
  { upper: 'Խ', lower: 'խ', name: 'խե',    nameTranslit: 'khe',   nameRu: 'хе',    sound: 'kh' },
  { upper: 'Ծ', lower: 'ծ', name: 'ծա',    nameTranslit: 'tsa',   nameRu: 'ца',    sound: 'ts' },
  { upper: 'Կ', lower: 'կ', name: 'կեն',   nameTranslit: 'ken',   nameRu: 'кен',   sound: 'k' },
  { upper: 'Հ', lower: 'հ', name: 'հո',    nameTranslit: 'ho',    nameRu: 'хо',    sound: 'h' },
  { upper: 'Ձ', lower: 'ձ', name: 'ձա',    nameTranslit: 'dza',   nameRu: 'дза',   sound: 'dz' },
  { upper: 'Ղ', lower: 'ղ', name: 'ղատ',   nameTranslit: 'ghat',  nameRu: 'гхат',  sound: 'gh' },
  { upper: 'Ճ', lower: 'ճ', name: 'ճե',    nameTranslit: 'che',   nameRu: 'че',    sound: 'ch' },
  { upper: 'Մ', lower: 'մ', name: 'մեն',   nameTranslit: 'men',   nameRu: 'мен',   sound: 'm' },
  { upper: 'Յ', lower: 'յ', name: 'յի',    nameTranslit: 'yi',    nameRu: 'йи',    sound: 'y' },
  { upper: 'Ն', lower: 'ն', name: 'նու',   nameTranslit: 'nu',    nameRu: 'ну',    sound: 'n' },
  { upper: 'Շ', lower: 'շ', name: 'շա',    nameTranslit: 'sha',   nameRu: 'ша',    sound: 'sh' },
  { upper: 'Ո', lower: 'ո', name: 'ո',     nameTranslit: 'vo',    nameRu: 'во',    sound: 'o / vo' },
  { upper: 'Չ', lower: 'չ', name: 'չա',    nameTranslit: 'cha',   nameRu: 'ча',    sound: 'ch' },
  { upper: 'Պ', lower: 'պ', name: 'պե',    nameTranslit: 'pe',    nameRu: 'пе',    sound: 'p' },
  { upper: 'Ջ', lower: 'ջ', name: 'ջե',    nameTranslit: 'je',    nameRu: 'дже',   sound: 'j' },
  { upper: 'Ռ', lower: 'ռ', name: 'ռա',    nameTranslit: 'ra',    nameRu: 'ра',    sound: 'r' },
  { upper: 'Ս', lower: 'ս', name: 'սե',    nameTranslit: 'se',    nameRu: 'се',    sound: 's' },
  { upper: 'Վ', lower: 'վ', name: 'վեվ',   nameTranslit: 'vev',   nameRu: 'вев',   sound: 'v' },
  { upper: 'Տ', lower: 'տ', name: 'տյուն', nameTranslit: 'tyun',  nameRu: 'тюн',   sound: 't' },
  { upper: 'Ր', lower: 'ր', name: 'րե',    nameTranslit: 're',    nameRu: 'ре',    sound: 'r' },
  { upper: 'Ց', lower: 'ց', name: 'ցո',    nameTranslit: 'tso',   nameRu: 'цо',    sound: 'ts' },
  { upper: 'Ու', lower: 'ու', name: 'ու',  nameTranslit: 'u',     nameRu: 'у',     sound: 'u' },
  { upper: 'Փ', lower: 'փ', name: 'փյուր', nameTranslit: 'pyur',  nameRu: 'пюр',   sound: 'p' },
  { upper: 'Ք', lower: 'ք', name: 'քե',    nameTranslit: 'ke',    nameRu: 'ке',    sound: 'k' },
  { upper: 'Օ', lower: 'օ', name: 'օ',     nameTranslit: 'o',     nameRu: 'о',     sound: 'o' },
  { upper: 'Ֆ', lower: 'ֆ', name: 'ֆե',    nameTranslit: 'fe',    nameRu: 'фе',    sound: 'f' },
  { upper: 'Եվ', lower: 'և', name: 'և',    nameTranslit: 'yev',   nameRu: 'ев',    sound: 'ev / yev' },
];

export const ALPHABET: Letter[] = LETTERS.map((l, i) => ({
  id: `alphabet-${i + 1}`,
  ...l,
}));
