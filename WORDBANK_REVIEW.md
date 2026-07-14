# Word Bank Review — Eastern Armenian

**Date:** 2026-07-02
**Scope:** Independent verification of the fully regenerated word bank in `src/data/` —
13 categories, 583 words. The reviewer was not involved in generating the bank.

## Methodology

1. **Structure (script):** parsed every entry from all 13 data files; checked for duplicate
   ids across the whole bank and that ids are sequential per category with the correct
   category prefix (`food-1` … `food-48`, etc.).
2. **Armenian hygiene (script):** every `hy` string checked against the Armenian Unicode
   block (U+0531–U+058F) plus space only; scanned for Latin/Cyrillic homoglyphs, unexpected
   uppercase, and leading/trailing/double whitespace.
3. **Transliteration (script):** every `translit` mechanically re-derived from the `hy`
   field under the app's scheme (խ=kh, ղ=gh, ց/ծ=ts, ձ=dz, ճ/չ=ch, ջ=j, շ=sh, ժ=zh, ը=ə,
   ու=u, օ/ո=o with word-initial ո=vo, word-initial ե=ye else e, է=e, ռ/ր=r,
   և: initial/after-vowel=yev, after-consonant=ev, ֆ=f, յ=y, ք/կ=k, թ/տ=t, փ/պ=p) and
   diffed against the stored value. Documented exceptions honored: ով/ովքեր = "ov/ovker";
   auxiliary եմ = "em" in multi-word entries.
4. **Semantics (eyes):** letter-by-letter read of every entry in essentials, clothes, and
   nature (all fresh), plus the appended tails (family-35+, time-37+, travel-35+, verbs-41+,
   food-39+, animals-36+, colors-33+, body-34+, home-41+), checking Eastern spelling
   (reformed orthography), gloss accuracy, and absence of Western Armenian forms;
   plus 30 spot-checks across older entries in all categories.
5. **Duplicates (script):** `hy` duplicates across the whole bank; `en` duplicates within
   each category.
6. **Legal non-reuse (script):** (en,hy) pair overlap computed against the removed
   third-party AnkiWeb import (`extraction.json`, 331 entries / 310 unique pairs).
7. **Gate:** `npx tsc --noEmit` — clean.

## Counts

| Category | Words | | Category | Words |
|---|---|---|---|---|
| animals | 45 | | home | 48 |
| body | 44 | | nature | 40 |
| clothes | 40 | | numbers | 30 |
| colors | 42 | | time | 46 |
| essentials | 50 | | travel | 48 |
| family | 46 | | verbs | 56 |
| food | 48 | | **Total** | **583** |

Ids are sequential in every category with no gaps and no duplicates anywhere.

## Fixes made

**None.** Zero structural errors, zero non-Armenian characters or homoglyphs, zero
transliteration mismatches (583/583 derive exactly, with only the two documented exceptions
in play: essentials-11 խնդրում եմ → "khndrum em", essentials-18 ով → "ov"), zero
misspellings, zero Western Armenian forms found.

## Flagged judgment calls (left unchanged)

Carried over from the generators, confirmed as defensible during this review:

1. **food-48 բալ = "sour cherry"** — correct (sweet cherry is կեռաս), gloss is the
   deliberate precise one.
2. **colors-34 ձիթապտղագույն = "olive (color)"** — dictionary-correct compound
   (ձիթապտուղ "olive" + -գույն); long and bookish, everyday speech often just says "օլիվ".
3. **body-36 կոճ = "ankle"** — correct, but կոճ is polysemous (also log/stump; կոճակ is
   button). Unambiguous alternative: կոճոսկր.
4. **verbs-49 լաց լինել = "to cry"** — the natural everyday form; single-verb լալ exists
   but is literary/less common in Eastern colloquial speech.
5. **verbs-47 հաղթել = "to win"** — հաղթել is "to win/defeat (a contest, opponent)";
   շահել is "to win (a prize, money)". Choice of հաղթել as the primary gloss is sound.
6. **travel-41 կառամատույց = "platform"** — the standard official term (signage says this);
   colloquially many say "պերոն". Correct as written.
7. **travel-35 մաքսատուն = "customs"** — literally "customs house"; the institution/process
   is մաքսակետ/մաքսային ծառայություն at borders. Fine for a traveler's word.
8. **clothes-40 կայծակաճարմանդ = "zipper"** — the dictionary word; colloquial speech often
   uses "շղթա"/"զամոկ". Correct as written.
9. **Translit note — khndrum em:** auxiliary եմ transliterated "em" (not mechanical "yem")
   per the documented exception; verified it appears only in essentials-11.
10. **Translit note — nayev:** essentials-33 նաև = "nayev" via the vowel+և=yev rule
    (ա is a vowel), not "naev". Consistent with the scheme; verified mechanically.

Additional judgment calls noted this pass (not errors):

11. **clothes-2 շապիկ = "T-shirt"** — շապիկ is also "shirt" generically (bank disambiguates
    with clothes-3 վերնաշապիկ "shirt (button-up)"); T-shirt is colloquially also "մայկա".
12. **travel-42 չվացուցակ = "timetable"** — strictly a flight/departure schedule (չվերթ);
    a generic timetable is (չվա)ցուցակ / ժամանակացույց. Fine in the travel context.
13. **body-37 կող = "rib"** — կող also means "side"; the unambiguous anatomical term is
    կողոսկր. Everyday usage supports կող.
14. Still-standing flags from the pre-regeneration review that remain in the bank:
    animals-35 եղնիկ "deer" (strictly doe/hind; generic is եղջերու), home-26 վառարան
    "stove" (leans heating stove/oven; kitchen stove is գազօջախ), home-33 բաժակ "cup"
    (generic glass/cup; handled mug is գավաթ), verbs-10 իմանալ "to know" (often "to find
    out"; stative is գիտենալ), time-31 շուտ "early" (leans "soon/quickly"; temporal early
    is վաղ). All defensible for a beginner bank.

## Legitimate duplicates

`hy` duplicates across the bank — exactly the three known-legit cases, nothing else:

- շաբաթ ×2 within time (time-6 "Saturday", time-18 "week") — genuine homograph.
- ձուկ in animals-5 ("fish") and food-8 ("fish") — cross-category by design.
- հավ in animals-11 ("hen") and food-9 ("chicken") — cross-category by design.

No `en` duplicates within any category.

## Overlap with removed AnkiWeb import (legal non-reuse)

- Extraction: 331 entries (310 unique (en,hy) pairs) from the two removed decks.
- Exact (en,hy) pair overlap with the bank: **139 of 583** (hy-only overlap: 175).
- Calibration: the previous bank pre-import overlapped ~122 naturally; this bank is larger
  (583 vs 352), so 139 is proportionally in line.
- **Verdict: no wholesale reproduction.** Every overlapping pair is core beginner
  vocabulary (colors, kinship terms, food staples, basic verbs, days/numbers) that any
  Armenian word list would contain. The extraction's distinctive fingerprint is entirely
  absent from the bank: its colloquial/slang register (սաղ, ոնց, խի, հեսա, բա, սենց, էլի,
  ջոկել, ախպեր, հավես, պրծնել), its source typos (անպ, աղշիկ, եպել, ժանացույց, վարագուր,
  ոճառ, լողարան), and its grammar-course terms (բաղաձայն, ձայնավոր, ամենա-) all do not
  appear. 131 of 331 extraction entries have no `hy` match in the bank at all.

## Gate

`npx tsc --noEmit` — clean (no fixes were needed, run as confirmation).

# Russian localization review (2026-07-03)

Independent verification pass over ALL Russian text in the app, done by a separate
agent that did not write any of it. Scope: `src/locales/ru.ts` (UI) and every `ru:`
gloss in `src/data/*.ts`.

## Methodology

- Read every entry: 98 UI strings in ru.ts compared line-by-line against en.ts
  (meaning, placeholder parity, formal «вы» register, ё usage, natural app-Russian);
  all 583 `ru:` glosses read against both the Armenian headword (hy) and the English
  gloss (en) that fixes its sense.
- Mechanical script checks: en/ru key-set parity (98 = 98), `{placeholder}` parity
  per key, no Latin/Armenian characters inside any ru gloss, no accidental ru
  duplicates within a category beyond what the en glosses share.
- Convention checks: nouns in nominative singular (plurale tantum allowed: волосы,
  очки, сумерки, часы, деньги, джинсы, шорты, кроссовки, близнецы, родители —
  each mirrors an inherently plural en/hy item); all 56 verbs imperfective
  infinitives; all color adjectives masculine singular; en parenthetical
  disambiguators mirrored in ru where they disambiguate the Russian too.
- Prior agents' open flags re-verified one by one (positions below).
- Gates after edits: `npx tsc --noEmit` clean; QA harness rebuilt and re-run —
  52/52 passing (includes ru-gloss integrity tests 11a–11e).

## Counts

- UI strings verified: **98** (ru.ts, all keys present, all placeholders intact).
- Word-bank glosses verified: **583** across 13 category files (44+40+42+45+48+46+48+50+30+40+46+56+48).

## Fixes made (before → after)

1. `ru.ts` `study.ttsNoticeBody` — «Настройки ▸ Специальные возможности ▸ Озвученный
   контент…» → «Настройки ▸ **Универсальный доступ** ▸ **Устный контент** ▸ Голоса ▸
   Армянский». Apple's actual Russian iOS labels are «Универсальный доступ»
   (Accessibility) and «Устный контент» (Spoken Content); «Специальные возможности»
   is the Android/Windows term and would send users hunting for a menu that does not
   exist. (En string matches English iOS labels, so ru must match Russian iOS labels.)
2. `time.ts` time-10 ցերեկ 'daytime' — «день» → «день (светлое время суток)».
   Removes the only within-category ru duplicate (time-17 օր 'day' = «день») and
   teaches the ցերեկ/օր distinction. Implements the prior agent's recommendation.
3. `food.ts` food-11 կարագ 'butter' — «масло» → «сливочное масло». Bare «масло»
   is ambiguous (butter/oil); կարագ is specifically butter. Standard dictionary gloss.
4. `essentials.ts` essentials-44 դա 'that (near you)' — «тот (рядом)» →
   «тот (у собеседника)». «(рядом)» reads as "nearby (the speaker)" and loses the
   deictic point of դա (near the listener), which is exactly what the card teaches
   next to սա «это» and այն «тот (там)».

No other errors found: no wrong word choices, no aspect/gender/number violations,
no calques, no Latin/Armenian characters, no placeholder or key mismatches.

## RU spot-check list for Timur

Verified positions on all prior flags, plus this pass's own judgment calls. None of
these were changed (except #1, implemented as fix 2 above).

1. **ցերեկ vs օր (time-10/17)** — prior flag, AGREED and implemented: ցերեկ now
   «день (светлое время суток)», օր stays «день».
2. **ասել 'to say' = «говорить» (verbs-6)** — kept. Strictly, сказать is the natural
   pf match for ասել, but the bank's convention is imperfective infinitives, and the
   speak/say pair stays distinct because խոսել 'to speak' (verbs-5) = «разговаривать».
   Positions: correct as is; switch to «сказать» only if you prefer aspect fidelity
   over the impf convention.
3. **ինչքան 'how much' = «сколько (количество)» (essentials-24)** — kept. Together
   with քանի 'how many' = «сколько» (essentials-23) both are «сколько» in Russian;
   the parenthetical keeps the cards distinguishable. Alternative if you want both
   marked: քանի «сколько (при счёте)» / ինչքան «сколько (о количестве)».
4. **խնդրեմ "you're welcome" = «пожалуйста (в ответ на благодарность)»
   (essentials-12)** — verified in place, correct; without the parenthetical it would
   collide with խնդրում եմ 'please' = «пожалуйста» (essentials-11). Endorse.
5. **թոռ grandchild = «внук/внучка» (family-14)** — verified in place, correct;
   Russian has no gender-neutral singular, and թոռնուհի 'granddaughter' = «внучка»
   (family-15) stays distinct. Endorse.
6. **Badge «ЭКОНОМИЯ 40%» (paywall.badgeSave)** — kept over «СКИДКА 40%». The yearly
   plan is not discounted from a list price; you *save* 40% vs paying monthly, so
   «СКИДКА» would technically overpromise (a discount implies a slashed price) —
   a distinction App Review and picky users do notice. «ЭКОНОМИЯ 40%» (or «ВЫГОДА
   40%») is what RU subscription apps use for this exact vs-monthly comparison.
7. **Streak «🔥 Серия: {n} дн.» (home.streak)** — kept. The «дн.» abbreviation is
   the standard RU-app dodge for день/дня/дней agreement with a numeric placeholder;
   correct for every n. Spelled-out alternatives require plural-rule support in i18n.
8. **Plural compromises «{n} слов» / «{n} новых слов · {m} повторений»
   (categories.wordCount, home.todaySummary)** — kept, but note these ARE wrong for
   some n («21 слов», «1 новых слов»). Word counts here are typically 30–56 and the
   daily cap is 10, so bad n values (1–4, 21–24…) do occur for {m} reviews and after
   partial category selection. If it bothers you, either add a tiny plural helper
   (слово/слова/слов) or reformat as «Слов: {n}» / «Новых: {n} · Повторений: {m}»,
   which is correct for all n without plural logic.
9. **մեջ 'in (inside)' = «внутри» (essentials-37)** — new minor flag from this pass:
   «в (внутри)» would mirror the en format and capture the plain «в» sense of the
   postposition; «внутри» alone is defensible, left unchanged.
10. **«Серии дней подряд» for "Streaks" (paywall.benefitStreaks)** — new minor flag:
    slightly explanatory but clear; RU apps have no settled noun for "streak"
    (Duolingo uses «ударный режим»). Fine as is.

## Gate

- `npx tsc --noEmit` — clean after all four fixes.
- QA harness (rebuilt with esbuild after edits) — **52/52 passed**, including
  11a–11e ru-gloss/locale integrity tests.
