# Words Added Log — Learning Lezu word bank

Running log of words added by the `lezu-daily-words` scheduled task.
Future runs MUST check this file (and the data files themselves) before adding, so no word is ever repeated.

Baseline before the first logged run: **583 words** across 13 categories
(animals 45, body 44, clothes 40, colors 42, essentials 50, family 46, food 48,
home 48, nature 40, numbers 30, time 46, travel 48, verbs 56) — see `WORDBANK_REVIEW.md`.

---

## 2026-08-27 — 10 words (numbers, nature, clothes, body, colors)

Categories chosen: the five thinnest in the bank.

| Category | id | hy | translit | en | ru |
|---|---|---|---|---|---|
| numbers | numbers-31 | միլիոն | milion | million | миллион |
| numbers | numbers-32 | թիվ | tiv | number | число |
| numbers | numbers-33 | կես | kes | half | половина |
| nature | nature-41 | աշխարհ | ashkharh | world | мир |
| nature | nature-42 | օդ | od | air | воздух |
| clothes | clothes-41 | գոգնոց | gognots | apron | фартук |
| clothes | clothes-42 | գիշերազգեստ | gisherazgest | nightgown | ночная рубашка |
| body | body-45 | մորուք | moruk | beard | борода |
| body | body-46 | գոտկատեղ | gotkategh | waist | талия |
| colors | colors-43 | մուգ դեղին | mug deghin | dark yellow | тёмно-жёлтый |

**Bank total after this run: 593 words.**

Verification: `npx tsc --noEmit` clean; all 593 entries re-parsed, ids sequential with no
gaps or collisions, every `hy` string Armenian-Unicode-only, every `translit` mechanically
re-derived from `hy` under the documented scheme with **0 mismatches** across the whole bank.

Notes:
- `nature-41` was generated as `en: 'world / earth'`; corrected to `'world'` — աշխարհ is
  "world," not the planet Earth (Երկիր), and "earth" would also collide with հող "soil"
  (nature-30).
- `colors-43` follows the existing `մուգ`/`բաց` + base-color pattern (colors-16/36/37/38/39).
- **No audio.** None of these 10 words has a pronunciation clip or an `src/audioMap.ts`
  entry — `scripts/gen-audio.sh` needs espeak-ng + macOS `afconvert` and must be run on the Mac.

---

## 2026-08-30 — 10 words (numbers, nature, clothes, colors, animals, family)

Categories chosen: the six thinnest in the bank (numbers 33, nature 42, clothes 42,
colors 43, animals 45, family 46).

| Category | id | hy | translit | en | ru |
|---|---|---|---|---|---|
| numbers | numbers-34 | առաջին | arajin | first | первый |
| numbers | numbers-35 | երկրորդ | yerkrord | second (ordinal) | второй |
| nature | nature-43 | սառույց | saruyts | ice | лёд |
| nature | nature-44 | անապատ | anapat | desert | пустыня |
| clothes | clothes-43 | լողազգեստ | loghazgest | swimsuit | купальник |
| clothes | clothes-44 | համազգեստ | hamazgest | uniform | униформа |
| colors | colors-44 | բաց մոխրագույն | bats mokhraguyn | light gray | светло-серый |
| animals | animals-46 | միջատ | mijat | insect | насекомое |
| animals | animals-47 | շնաձուկ | shnadzuk | shark | акула |
| family | family-47 | փեսացու | pesatsu | fiancé | жених (обручённый) |

**Bank total after this run: 603 words.**

Verification: `npx tsc --noEmit` clean (exit 0); all 603 entries re-parsed, ids sequential
per category with no gaps or collisions, every `hy` string Armenian-Unicode-plus-space only
with no whitespace anomalies, every `translit` mechanically re-derived from `hy` under the
documented scheme with **0 mismatches across the whole bank** (independent deriver, run by
the orchestrator, not the generating agent). Duplicate `hy` bank-wide = exactly the three
known-legit cases (ձուկ, հավ, շաբաթ).

Notes:
- `numbers-34/35` fill a total gap: the category had cardinals 0–1,000,000 plus "number"
  and "half" but **no ordinals at all**.
- `numbers-35` glossed "second (ordinal)" to disambiguate from time-23 վայրկյան "second"
  (time unit).
- `animals-46` միջատ "insect" adds the missing umbrella term for the individual bugs
  already in the category (bee, butterfly, ant, fly, spider, snail).
- `colors-44` follows the existing `մուգ`/`բաց` + base-color pattern (colors-16/36/37/38/39/43);
  every distinct basic hue was already present, so a shade was the remaining gap.
- `family-47` փեսացու "fiancé" is distinct from family-27 փեսա "groom / son-in-law";
  the Russian gloss is parenthetically disambiguated for the same reason.
- A candidate ուսապարկ "backpack" was dropped during generation — already travel-36.
- **No audio.** None of these 10 words has a pronunciation clip or an `src/audioMap.ts`
  entry — `scripts/gen-audio.sh` needs espeak-ng + macOS `afconvert` and must be run on the Mac.

---

## 2026-09-05 — 10 words (essentials, verbs)

Categories chosen because the bank had **zero basic adjectives** bank-wide and was
missing four top-frequency verbs (pay, meet, call, try).

| Category | id | hy | translit | en | ru |
|---|---|---|---|---|---|
| essentials | essentials-51 | մեծ | mets | big | большой |
| essentials | essentials-52 | փոքր | pokr | small | маленький |
| essentials | essentials-53 | լավ | lav | good | хороший |
| essentials | essentials-54 | վատ | vat | bad | плохой |
| essentials | essentials-55 | տաք | tak | hot / warm | горячий |
| essentials | essentials-56 | սառը | sarə | cold | холодный |
| verbs | verbs-57 | վճարել | vcharel | to pay | платить |
| verbs | verbs-58 | հանդիպել | handipel | to meet | встречать |
| verbs | verbs-59 | զանգահարել | zangaharel | to call (by phone) | звонить |
| verbs | verbs-60 | փորձել | pordzel | to try | пробовать |

**Bank total after this run: 653 words.**
