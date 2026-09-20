// Re-runnable logic harness: pure-function checks with no RN runtime, bundled
// with esbuild and run under node. Every fix should ADD a check here; every
// run requires all prior checks to stay green (see FABLE_PLAYBOOK.md).
import { en } from '../locales/en';
import { ru } from '../locales/ru';
import { categoryName, plural, StringKey, translate } from '../i18n';
import { schedule } from '../srs';
import { buildPracticeWords, buildSession, recordStudySession, shouldRateFromSwipe, swipeDirectionFromGesture } from '../session';
import { ALPHABET, CATEGORIES } from '../data';
import { AppState } from '../types';

let pass = 0;
let fail = 0;
// Current verified vocabulary release: the original 583-word bank plus
// Claude's daily, audio-backed additions through 19 September 2026.
const EXPECTED_WORD_COUNT = 773;

function check(name: string, cond: boolean) {
  if (cond) {
    pass++;
  } else {
    fail++;
    console.error(`FAIL: ${name}`);
  }
}

function eq(name: string, actual: unknown, expected: unknown) {
  check(`${name} (got ${JSON.stringify(actual)}, want ${JSON.stringify(expected)})`, actual === expected);
}

// ---------------------------------------------------------------------------
// i18n: locale key parity
// ---------------------------------------------------------------------------
{
  const enKeys = Object.keys(en);
  const ruKeys = Object.keys(ru);
  check('ru.ts defines every en.ts key', enKeys.every((k) => ruKeys.includes(k)));
  check('en.ts defines every ru.ts key', ruKeys.every((k) => enKeys.includes(k)));
  for (const key of enKeys) {
    check(`en['${key}'] is non-empty`, typeof (en as any)[key] === 'string' && (en as any)[key].length > 0);
    check(`ru['${key}'] is non-empty`, typeof (ru as any)[key] === 'string' && (ru as any)[key].length > 0);
  }
}

// ---------------------------------------------------------------------------
// Tutorial: every tutorial.* key exists (non-empty) in both locales
// ---------------------------------------------------------------------------
{
  const tutorialKeys: StringKey[] = [
    'tutorial.stepCounter',
    'tutorial.next',
    'tutorial.back',
    'tutorial.skip',
    'tutorial.finish',
    'tutorial.startLearning',
    'tutorial.finishBadge',
    'tutorial.step1Title',
    'tutorial.step1Body',
    'tutorial.step2Title',
    'tutorial.step2Body',
    'tutorial.step3Title',
    'tutorial.step3Body',
    'tutorial.step4Title',
    'tutorial.step4Body',
    'tutorial.step5Title',
    'tutorial.step5Body',
    'tutorial.step6Title',
    'tutorial.step6Body',
    'tutorial.mockGloss',
  ];
  for (const key of tutorialKeys) {
    check(`en tutorial key '${key}' exists`, typeof en[key] === 'string' && en[key].length > 0);
    check(`ru tutorial key '${key}' exists`, typeof ru[key] === 'string' && ru[key].length > 0);
  }
  // The tutorial is a 6-step tour: exactly steps 1-6 should be present (no
  // leftover step5-only tour, no accidental step7).
  check('no stray tutorial.step7* key in en', !Object.keys(en).some((k) => k.startsWith('tutorial.step7')));
  check('no stray tutorial.step7* key in ru', !Object.keys(ru).some((k) => k.startsWith('tutorial.step7')));
}

// ---------------------------------------------------------------------------
// RU plural helper: one/few/many per the standard Russian count rule
// ---------------------------------------------------------------------------
{
  const forms = { one: 'one', few: 'few', many: 'many' };
  const expected: Record<number, string> = {
    1: 'one',
    2: 'few',
    4: 'few',
    5: 'many',
    11: 'many',
    21: 'one',
    22: 'few',
    25: 'many',
  };
  for (const [n, want] of Object.entries(expected)) {
    eq(`plural('ru', ${n}, ...)`, plural('ru', Number(n), forms), want);
  }
}

// ---------------------------------------------------------------------------
// EN plural helper: singular only at exactly 1
// ---------------------------------------------------------------------------
{
  const forms = { one: 'one', few: 'many', many: 'many' };
  eq("plural('en', 1, ...)", plural('en', 1, forms), 'one');
  for (const n of [0, 2, 5, 11, 21]) {
    eq(`plural('en', ${n}, ...)`, plural('en', n, forms), 'many');
  }
}

// ---------------------------------------------------------------------------
// Rendered RU count strings actually agree grammatically (the reported bug)
// ---------------------------------------------------------------------------
{
  const wordFor = (n: number) =>
    translate('ru', 'categories.wordCount', {
      n,
      word: plural('ru', n, {
        one: ru['categories.wordOne'],
        few: ru['categories.wordFew'],
        many: ru['categories.wordMany'],
      }),
    });
  eq('ru categories.wordCount(1)', wordFor(1), '1 слово');
  eq('ru categories.wordCount(2)', wordFor(2), '2 слова');
  eq('ru categories.wordCount(5)', wordFor(5), '5 слов');
  eq('ru categories.wordCount(21)', wordFor(21), '21 слово');
  eq('ru categories.wordCount(22)', wordFor(22), '22 слова');

  const summaryFor = (n: number, m: number) =>
    translate('ru', 'home.todaySummary', {
      n,
      m,
      newWord: plural('ru', n, {
        one: ru['home.newWordOne'],
        few: ru['home.newWordFew'],
        many: ru['home.newWordMany'],
      }),
      reviewWord: plural('ru', m, {
        one: ru['home.reviewOne'],
        few: ru['home.reviewFew'],
        many: ru['home.reviewMany'],
      }),
    });
  eq('ru home.todaySummary(1,1)', summaryFor(1, 1), '1 новое слово · 1 повторение');
  eq('ru home.todaySummary(2,4)', summaryFor(2, 4), '2 новых слова · 4 повторения');
  eq('ru home.todaySummary(5,11)', summaryFor(5, 11), '5 новых слов · 11 повторений');

  // English stays correct at the singular boundary too.
  const enWordFor = (n: number) =>
    translate('en', 'categories.wordCount', {
      n,
      word: plural('en', n, {
        one: en['categories.wordOne'],
        few: en['categories.wordFew'],
        many: en['categories.wordMany'],
      }),
    });
  eq('en categories.wordCount(1)', enWordFor(1), '1 word');
  eq('en categories.wordCount(2)', enWordFor(2), '2 words');
}

// ---------------------------------------------------------------------------
// Category names localize in RU (categoriesScreen showed English names under
// a Russian UI language; every category needs a non-empty nameRu, and
// categoryName() must actually pick it)
// ---------------------------------------------------------------------------
{
  for (const cat of CATEGORIES) {
    check(`category '${cat.id}' has a non-empty nameRu`, typeof cat.nameRu === 'string' && cat.nameRu.length > 0);
    check(`category '${cat.id}' nameRu differs from name`, cat.nameRu !== cat.name);
  }
  const food = CATEGORIES.find((c) => c.id === 'food')!;
  eq("categoryName(food, 'ru')", categoryName(food, 'ru'), 'Еда');
  eq("categoryName(food, 'en')", categoryName(food, 'en'), 'Food');
}

// ---------------------------------------------------------------------------
// Alphabet reference: it is intentionally outside the SRS word bank, but the
// 39 displayed Armenian characters still need complete, stable metadata.
// ---------------------------------------------------------------------------
{
  eq('alphabet has 39 displayed characters', ALPHABET.length, 39);
  const ids = ALPHABET.map((letter) => letter.id);
  check('alphabet letter ids are unique', new Set(ids).size === ids.length);
  for (const letter of ALPHABET) {
    check(`alphabet '${letter.id}' has an upper glyph`, letter.upper.length > 0);
    check(`alphabet '${letter.id}' has a lower glyph`, letter.lower.length > 0);
    check(`alphabet '${letter.id}' has an Armenian name`, letter.name.length > 0);
    check(`alphabet '${letter.id}' has an English name`, letter.nameTranslit.length > 0);
    check(`alphabet '${letter.id}' has a Russian name`, letter.nameRu.length > 0);
    check(`alphabet '${letter.id}' has a sound hint`, letter.sound.length > 0);
  }
  const studyWordIds = new Set(CATEGORIES.flatMap((category) => category.words.map((word) => word.id)));
  check(
    'alphabet reference ids do not enter the SRS word bank without letter audio',
    ids.every((id) => !studyWordIds.has(id))
  );
}

// ---------------------------------------------------------------------------
// SRS scheduling sanity (pre-existing logic; guards against regressions)
// ---------------------------------------------------------------------------
{
  const today = '2026-07-03';
  const again = schedule(undefined, 'w1', 'again', today);
  eq('again resets interval to 0', again.interval, 0);
  eq('again resets reps to 0', again.reps, 0);

  const good1 = schedule(undefined, 'w1', 'good', today);
  eq('first good -> interval 1', good1.interval, 1);
  const good2 = schedule(good1, 'w1', 'good', today);
  eq('second good -> interval 2', good2.interval, 2);
  const good3 = schedule(good2, 'w1', 'good', today);
  eq('third good -> interval 7', good3.interval, 7);

  const easy1 = schedule(undefined, 'w2', 'easy', today);
  check('easy grows interval faster than good', easy1.interval >= good1.interval);

  const hard1 = schedule(undefined, 'w3', 'hard', today);
  check('hard still advances due date', hard1.due > today);
}

// ---------------------------------------------------------------------------
// SRS edge cases: mature-card lapse, interval cap, same-day re-review
// ---------------------------------------------------------------------------
{
  const today = '2026-07-03';
  // A mature card: several good reviews built up reps/interval/ease.
  let mature = schedule(undefined, 'm1', 'good', today);
  mature = schedule(mature, 'm1', 'good', today);
  mature = schedule(mature, 'm1', 'good', today);
  mature = schedule(mature, 'm1', 'good', today);
  check('mature card built up interval > 7', mature.interval > 7);
  check('mature card built up reps > 3', mature.reps > 3);

  const lapsed = schedule(mature, 'm1', 'again', today);
  eq('again on a mature card resets interval to 0', lapsed.interval, 0);
  eq('again on a mature card resets reps to 0', lapsed.reps, 0);
  eq('again on a mature card re-queues for today', lapsed.due, today);
  check(
    'again on a mature card lowers ease but floors at 1.3',
    lapsed.ease < mature.ease && lapsed.ease >= 1.3
  );

  // Ease floor: repeated 'again' cannot push ease below 1.3.
  let floored: ReturnType<typeof schedule> | undefined = undefined;
  for (let i = 0; i < 20; i++) floored = schedule(floored, 'm2', 'again', today);
  check('ease never drops below the 1.3 floor', floored!.ease >= 1.3);

  // Interval cap: repeated 'easy' ratings must not exceed MAX_INTERVAL (365).
  let capped: ReturnType<typeof schedule> | undefined = undefined;
  for (let i = 0; i < 15; i++) capped = schedule(capped, 'm3', 'easy', today);
  check('interval never exceeds the 365-day cap', capped!.interval <= 365);
  eq('interval saturates exactly at the cap', capped!.interval, 365);

  // Ease ceiling: repeated 'easy' ratings clamp ease at 3.0.
  check('ease never exceeds the 3.0 ceiling', capped!.ease <= 3.0);

  // Same-day re-review: an 'again' card is due `today` and must resurface
  // in the same day's session rather than waiting until tomorrow.
  const again1 = schedule(undefined, 'm4', 'again', today);
  check('again-rated card is due the same day', again1.due <= today);
}

// ---------------------------------------------------------------------------
// Multi-day streak rollover (pure date logic — see harness header: this
// substitutes for live simulator clock manipulation, which would require
// mutating the host Mac's real system clock, a shared-infra side effect
// out of proportion to what a deterministic date-parameterized check
// already covers just as rigorously)
// ---------------------------------------------------------------------------
{
  const day1 = '2026-08-01';
  const day2 = '2026-08-02';
  const day3 = '2026-08-03';
  const day5 = '2026-08-05'; // day4 skipped

  let state: AppState = {
    onboarded: true,
    nativeLang: 'en',
    settings: {
      theme: 'system',
      language: 'en',
      autoPlay: false,
      reminder: { enabled: false, hour: 8, minute: 0 },
    },
    selectedCategories: [],
    progress: {},
    introducedByDate: {},
    streak: { count: 0, lastStudyDate: null, graceUsedOn: null },
    entitlement: { active: true, checkedAt: null },
    ttsNoticeShown: false,
    tutorialSeen: false,
  };

  state = recordStudySession(state, day1);
  eq('first day studied -> streak 1', state.streak.count, 1);
  eq('first day -> grace untouched', state.streak.graceUsedOn, null);

  state = recordStudySession(state, day1);
  eq('same day again -> streak still 1 (no double-count)', state.streak.count, 1);

  state = recordStudySession(state, day2);
  eq('consecutive day -> streak 2', state.streak.count, 2);

  state = recordStudySession(state, day3);
  eq('third consecutive day -> streak 3', state.streak.count, 3);
  eq('consecutive days never consume grace', state.streak.graceUsedOn, null);

  // One missed day (day4): the weekly grace day forgives it.
  state = recordStudySession(state, day5);
  eq('one missed day + grace available -> streak continues to 4', state.streak.count, 4);
  eq('grace consumption is stamped with the study day', state.streak.graceUsedOn, day5);
  eq('lastStudyDate advances to the new study day', state.streak.lastStudyDate, day5);

  state = recordStudySession(state, '2026-08-06');
  eq('consecutive day after grace -> streak 5', state.streak.count, 5);
  eq('consecutive day preserves graceUsedOn', state.streak.graceUsedOn, day5);

  // Second one-day gap while grace is still cooling down (< 7 days) resets.
  state = recordStudySession(state, '2026-08-08'); // day7 missed, grace used day5
  eq('one missed day but grace on cooldown -> streak resets to 1', state.streak.count, 1);
  eq('failed grace attempt does not re-stamp graceUsedOn', state.streak.graceUsedOn, day5);

  // Grace re-arms once 7 days have passed since it was last consumed.
  let rearmed: AppState = {
    ...state,
    streak: { count: 10, lastStudyDate: '2026-08-19', graceUsedOn: '2026-08-12' },
  };
  rearmed = recordStudySession(rearmed, '2026-08-21'); // day 20 missed; 12+7=19 <= 21
  eq('grace re-armed after 7 days -> streak continues to 11', rearmed.streak.count, 11);
  eq('re-armed grace is stamped anew', rearmed.streak.graceUsedOn, '2026-08-21');

  let cooling: AppState = {
    ...state,
    streak: { count: 10, lastStudyDate: '2026-08-19', graceUsedOn: '2026-08-15' },
  };
  cooling = recordStudySession(cooling, '2026-08-21'); // 15+7=22 > 21: unavailable
  eq('grace still cooling (6 days) -> streak resets to 1', cooling.streak.count, 1);

  // Two or more missed days are never forgiven, even with grace available.
  let twoGap: AppState = {
    ...state,
    streak: { count: 7, lastStudyDate: day1, graceUsedOn: null },
  };
  twoGap = recordStudySession(twoGap, '2026-08-04'); // day2+day3 missed
  eq('two missed days -> streak resets even with grace available', twoGap.streak.count, 1);
  eq('two-day gap does not consume grace', twoGap.streak.graceUsedOn, null);
}

// ---------------------------------------------------------------------------
// Practice mode: buildPracticeWords returns exactly the learned words (those
// with an SRS record), resolves ids to real Word objects, and mutates nothing.
// ---------------------------------------------------------------------------
{
  const base: AppState = {
    onboarded: true,
    nativeLang: 'en',
    settings: {
      theme: 'system',
      language: 'en',
      autoPlay: false,
      reminder: { enabled: false, hour: 8, minute: 0 },
    },
    selectedCategories: ['food'],
    progress: {},
    introducedByDate: {},
    streak: { count: 0, lastStudyDate: null, graceUsedOn: null },
    entitlement: { active: true, checkedAt: null },
    ttsNoticeShown: false,
    tutorialSeen: false,
  };

  eq('no progress -> practice set is empty', buildPracticeWords(base).length, 0);

  const prog = (wordId: string) => ({ wordId, reps: 1, ease: 2.5, interval: 1, due: '2026-08-02' });
  const learned: AppState = {
    ...base,
    progress: {
      'food-1': prog('food-1'),
      'animals-3': prog('animals-3'),
      'bogus-99': prog('bogus-99'), // unknown id must be dropped, not crash
    },
  };
  const words = buildPracticeWords(learned);
  eq('practice set has one entry per real learned word', words.length, 2);
  check(
    'practice set contains exactly the learned ids',
    words.map((w) => w.id).sort().join(',') === 'animals-3,food-1'
  );
  check(
    'practice words span categories (not limited to selectedCategories)',
    words.some((w) => w.id === 'animals-3')
  );
  eq('buildPracticeWords does not mutate progress', Object.keys(learned.progress).length, 3);
}

// ---------------------------------------------------------------------------
// Due-review surfacing across days: a word scheduled `due` on day X must not
// appear as a review before day X, must appear on day X and after.
// ---------------------------------------------------------------------------
{
  const today = '2026-08-10';
  const tomorrow = '2026-08-11';
  const dayAfter = '2026-08-12';

  const baseState: AppState = {
    onboarded: true,
    nativeLang: 'en',
    settings: {
      theme: 'system',
      language: 'en',
      autoPlay: false,
      reminder: { enabled: false, hour: 8, minute: 0 },
    },
    selectedCategories: ['food'],
    progress: {
      'food-1': schedule(undefined, 'food-1', 'good', today), // due tomorrow (interval 1)
    },
    introducedByDate: { [today]: ['food-1'] },
    streak: { count: 0, lastStudyDate: null, graceUsedOn: null },
    entitlement: { active: true, checkedAt: null },
    ttsNoticeShown: false,
    tutorialSeen: false,
  };
  eq('scheduled review is due the next day', baseState.progress['food-1'].due, tomorrow);

  const todaySession = buildSession(baseState, today).session;
  check(
    'review not yet due does not surface today',
    !todaySession.reviews.some((w) => w.id === 'food-1')
  );

  const dueSession = buildSession(baseState, tomorrow).session;
  check(
    'review surfaces exactly on its due date',
    dueSession.reviews.some((w) => w.id === 'food-1')
  );

  const overdueSession = buildSession(baseState, dayAfter).session;
  check(
    'review still surfaces if overdue (not silently dropped)',
    overdueSession.reviews.some((w) => w.id === 'food-1')
  );
}

// ---------------------------------------------------------------------------
// Empty due-queue day: no selected categories (or nothing left to introduce
// and nothing due) must yield an empty, crash-free session.
// ---------------------------------------------------------------------------
{
  const today = '2026-08-15';
  const emptyState: AppState = {
    onboarded: true,
    nativeLang: 'en',
    settings: {
      theme: 'system',
      language: 'en',
      autoPlay: false,
      reminder: { enabled: false, hour: 8, minute: 0 },
    },
    selectedCategories: [],
    progress: {},
    introducedByDate: {},
    streak: { count: 0, lastStudyDate: null, graceUsedOn: null },
    entitlement: { active: true, checkedAt: null },
    ttsNoticeShown: false,
    tutorialSeen: false,
  };
  const { session } = buildSession(emptyState, today);
  eq('no categories selected -> zero new words', session.newWords.length, 0);
  eq('no categories selected -> zero reviews', session.reviews.length, 0);

  // Showing up to an empty day still preserves the streak (App.tsx's
  // "nothing due today" path), same guard as the double-count check above.
  const recorded = recordStudySession(emptyState, today);
  eq('showing up on an empty day still counts toward the streak', recorded.streak.count, 1);
}

// ---------------------------------------------------------------------------
// Reveal gate: a swipe must not count as a rating on an un-revealed card
// ---------------------------------------------------------------------------
{
  const threshold = 120;
  const flickVelocity = 800;
  check(
    'un-revealed card: far drag does not rate',
    shouldRateFromSwipe(false, 200, 0, threshold, flickVelocity) === false
  );
  check(
    'un-revealed card: fast flick does not rate',
    shouldRateFromSwipe(false, 10, 1000, threshold, flickVelocity) === false
  );
  check(
    'revealed card: drag past threshold rates',
    shouldRateFromSwipe(true, 200, 0, threshold, flickVelocity) === true
  );
  check(
    'revealed card: fast flick rates',
    shouldRateFromSwipe(true, 10, 1000, threshold, flickVelocity) === true
  );
  check(
    'revealed card: short slow drag does not rate',
    shouldRateFromSwipe(true, 20, 0, threshold, flickVelocity) === false
  );
  eq(
    'long drag direction wins over an opposite late flick',
    swipeDirectionFromGesture(true, 200, -1000, threshold, flickVelocity),
    1
  );
  eq(
    'short flick uses its velocity direction',
    swipeDirectionFromGesture(true, 20, -1000, threshold, flickVelocity),
    -1
  );
}

// ---------------------------------------------------------------------------
// Session building: respects the daily new-word budget
// ---------------------------------------------------------------------------
{
  const baseState: AppState = {
    onboarded: true,
    nativeLang: 'en',
    settings: {
      theme: 'system',
      language: 'en',
      autoPlay: false,
      reminder: { enabled: false, hour: 8, minute: 0 },
    },
    selectedCategories: CATEGORIES.map((c) => c.id),
    progress: {},
    introducedByDate: {},
    streak: { count: 0, lastStudyDate: null, graceUsedOn: null },
    entitlement: { active: true, checkedAt: null },
    ttsNoticeShown: false,
    tutorialSeen: false,
  };
  const { session } = buildSession(baseState, '2026-07-03');
  check('fresh day introduces at most 10 new words', session.newWords.length <= 10);
  check('fresh day has no reviews yet', session.reviews.length === 0);

  const recorded = recordStudySession(baseState, '2026-07-03');
  eq('first study of the day sets streak to 1', recorded.streak.count, 1);
  const again = recordStudySession(recorded, '2026-07-03');
  eq('studying again same day does not double-count streak', again.streak.count, 1);
}

// ---------------------------------------------------------------------------
// Armenian-script coverage: word.hy is what gets shown on the card and what
// scripts/gen-audio.sh feeds to eSpeak-NG to synthesize the bundled clip. Every
// word must carry a non-empty, clean, Armenian-script hy — an empty or
// non-Armenian hy would show wrong and generate a bad/empty pronunciation.
// ---------------------------------------------------------------------------
{
  // Armenian block (U+0531–U+058F) letters, including the և ligature (U+0587).
  const ARMENIAN_LETTER = /[Ա-Ֆա-և]/;
  // Any Latin or Cyrillic letter has no business inside a spoken Armenian word.
  const LATIN_OR_CYRILLIC = /[A-Za-zЀ-ӿ]/;

  let wordCount = 0;
  for (const cat of CATEGORIES) {
    for (const w of cat.words) {
      wordCount++;
      const hy = w.hy;
      const speakable =
        typeof hy === 'string' &&
        hy.length > 0 &&
        hy === hy.trim() &&
        !/\s{2,}/.test(hy) &&
        ARMENIAN_LETTER.test(hy) &&
        !LATIN_OR_CYRILLIC.test(hy);
      check(`word '${w.id}' has a speakable Armenian hy`, speakable);
      // The transliteration shown under the Armenian must also be present.
      check(
        `word '${w.id}' has a non-empty translit`,
        typeof w.translit === 'string' && w.translit.trim().length > 0
      );
    }
  }
  // Guards against a category being dropped from the registry (regression the
  // playbook calls out) or a word going missing from the bank.
  check('word bank still has 13 categories', CATEGORIES.length === 13);
  check(
    `word bank still has ${EXPECTED_WORD_COUNT} words (got ${wordCount})`,
    wordCount === EXPECTED_WORD_COUNT
  );
}

// ---------------------------------------------------------------------------
// Bundled pronunciation audio: the speaker button plays AUDIO[word.id] (a
// require()'d clip from scripts/gen-audio.sh). Every word therefore needs both
// a clip file on disk and an entry in the generated src/audioMap.ts, or its
// button would have nothing to play. (Run from repo root by `npm run qa`.)
// ---------------------------------------------------------------------------
{
  // Ambient node require (typed NodeJS.Require) — the harness runs under node
  // via esbuild, so this reads the filesystem without an fs import.
  const fs = require('fs');
  const mapSrc = fs.existsSync('src/audioMap.ts')
    ? fs.readFileSync('src/audioMap.ts', 'utf8')
    : '';
  const mapKeys = new Set(
    [...mapSrc.matchAll(/'([^']+)':\s*require\(/g)].map((m) => m[1])
  );
  let clipCount = 0;
  for (const cat of CATEGORIES) {
    for (const w of cat.words) {
      const file = `assets/audio/${w.id}.m4a`;
      const onDisk = fs.existsSync(file);
      check(`word '${w.id}' has a bundled audio clip`, onDisk);
      check(`word '${w.id}' is in the AUDIO map`, mapKeys.has(w.id));
      if (onDisk) clipCount++;
    }
  }
  check(
    `bundled a clip for all ${EXPECTED_WORD_COUNT} words (got ${clipCount})`,
    clipCount === EXPECTED_WORD_COUNT
  );
  check(
    `AUDIO map has exactly ${EXPECTED_WORD_COUNT} entries, no orphans (got ${mapKeys.size})`,
    mapKeys.size === EXPECTED_WORD_COUNT
  );
}

console.log(`\n${pass} passed, ${fail} failed`);
if (fail > 0) process.exit(1);
