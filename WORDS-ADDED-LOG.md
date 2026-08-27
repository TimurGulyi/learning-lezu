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
