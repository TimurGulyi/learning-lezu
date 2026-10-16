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

## 2026-08-31 — 10 words (nature, clothes, body, time, animals)

Commit `c18af5b` on `content/wordbank-additions`.

Categories chosen: the five thinnest with real learner-visible gaps — nature 44,
clothes 44, body 46, time 46, animals 47. Two each. **numbers (35)** was skipped despite
being the smallest: it holds cardinals 0–1,000,000 plus "number", "half" and the ordinals
first/second, and has been the target of the last two runs — the remaining additions there
are diminishing. **colors (44)** skipped as effectively saturated for a beginner.

| Category | id | hy | translit | en | ru |
|---|---|---|---|---|---|
| nature | nature-45 | կարկուտ | karkut | hail | град |
| nature | nature-46 | ստվեր | stver | shadow | тень |
| clothes | clothes-45 | պիժամա | pizhama | pajamas | пижама |
| clothes | clothes-46 | ժիլետ | zhilet | vest | жилет |
| body | body-47 | բեղ | begh | mustache | усы |
| body | body-48 | երակ | yerak | vein | вена |
| time | time-47 | արձակուրդ | ardzakurd | vacation | отпуск |
| time | time-48 | տարեդարձ | taredardz | birthday / anniversary | день рождения / годовщина |
| animals | animals-48 | որդ | vord | worm | червь |
| animals | animals-49 | կետ | ket | whale | кит |

**Bank total after this run: 613 words.**

Verification: `npx tsc --noEmit` clean (exit 0); all 613 entries re-parsed, ids sequential
per category with no gaps or collisions, every `hy` string Armenian-Unicode-plus-space only
with no whitespace or uppercase anomalies, every `translit` mechanically re-derived from
`hy` under the documented scheme with **0 mismatches across the whole bank** (independent
deriver written and run by the orchestrator, not the generating agent). Duplicate `hy`
bank-wide = exactly the three known-legit cases (ձուկ, հավ, շաբաթ). Diff is exactly 10
added lines across 5 files, no existing entry touched.

Gaps filled:
- `nature-45` կարկուտ — nature had rain, snow, storm, fog, lightning and thunder but no hail.
- `nature-46` ստվեր — no light/shade concept existed anywhere in the bank.
- `clothes-45/46` — clothes covered outerwear, shoes and underwear but had no loungewear
  or layering piece. պիժամա is distinct from clothes-42 գիշերազգեստ "nightgown".
- `body-47` բեղ — the bank had մորուք "beard" (body-45) but not mustache. Stored in the
  singular to match how մորուք is stored, though everyday speech often uses plural բեղեր.
- `body-48` երակ — register matches the existing թոք/երիկամ/լյարդ/մկան anatomical entries.
- `animals-48/49` — animals had insects, sea creatures (dolphin, shark) and farm animals
  but neither worm nor whale.

Orchestrator amendments and judgment calls:
- **`time-48` տարեդարձ was re-glossed during review.** The generating agent proposed
  "anniversary / годовщина", which is dictionary-correct but misses the dominant everyday
  usage — in Eastern Armenian տարեդարձ overwhelmingly means *birthday*
  (շնորհավոր տարեդարձդ = "happy birthday"); a wedding anniversary is usually
  ամուսնության տարեդարձ. Changed to "birthday / anniversary" so a learner is not misled.
  Compound glosses follow existing bank precedent (հարս, փեսա, նա, քիչ).
- **`animals-49` կետ is polysemous** — also "point / dot / period". Unambiguous in the
  animals category in-app, and consistent with existing accepted flags (կոճ, կող).
- **`time-47` արձակուրդ** covers both school holidays and work leave; the Russian gloss
  отпуск names only the work-leave sense (каникулы is the school sense). Left as-is —
  the English "vacation" carries the general meaning a beginner needs.
- Rejected during generation as already present: ծիածան (colors-26), ծով (travel-27),
  պայուսակ (travel-12).

Process note: this run was done in a scratch clone at `/tmp/lezu` pushed back to the
branch, because Timur's working tree is checked out on `feat/free-mode` (the 1.0.1
free-mode work) and the word-bank state lives only on `content/wordbank-additions`.
His checkout and tracked files were left untouched.

- **No audio.** None of these 10 words has a pronunciation clip or an `src/audioMap.ts`
  entry — `scripts/gen-audio.sh` needs espeak-ng + macOS `afconvert` and must be run on the Mac.

## 2026-09-01 — audio backfill (no new words this entry)

Commit `5bca5d2` on `content/wordbank-additions`: generated the 30 pronunciation
clips missing since the Aug 27/30/31 word runs (all 30 words from those runs),
regenerated `src/audioMap.ts` (30 pure insertions), bank now 613/613 words with audio.

**Audio generation now works in the sandbox.** `scripts/gen-audio.sh` is
cross-platform (afconvert on macOS, `ffmpeg -nostdin` AAC on Linux, identical
AAC-LC mono 22.05 kHz .m4a format — waveform correlation vs the Mac-made clips
>0.99) and incremental (existing clips untouched byte-for-byte; only missing
words are synthesized; orphans of removed words are deleted; `--full` forces a
clean re-encode). New `scripts/setup-espeak-linux.sh` builds eSpeak-NG 1.52.0
(same version as Homebrew's) into /tmp/espeak, since apt needs root and
ports.ubuntu.com is off the sandbox allowlist. Future daily runs should run
both scripts after the word commit — see the updated task SKILL.md.

## 2026-09-02 — 10 words (numbers, clothes, nature, family, body)

Commits `9370201` (words) + `8defa36` (audio) on `content/wordbank-additions`.
Bank: 613 → **623 words**, all 623 with pronunciation clips.

| id | hy | translit | en | ru |
|---|---|---|---|---|
| numbers-36 | երրորդ | yerrord | third | третий |
| numbers-37 | քառորդ | karord | quarter | четверть |
| numbers-38 | հատ | hat | piece / item (counter word) | штука |
| clothes-47 | դրամապանակ | dramapanak | wallet | кошелёк |
| clothes-48 | կոստյում | kostyum | suit | костюм |
| nature-47 | մարգագետին | margagetin | meadow | луг |
| nature-48 | ջերմաստիճան | jermastichan | temperature | температура |
| family-48 | տղամարդ | tghamard | man (male adult) | мужчина |
| family-49 | մանուկ | manuk | infant / small child | младенец |
| body-49 | ձայն | dzayn | voice | голос |

Categories chosen as the five thinnest on the branch (numbers 35, colors 44,
clothes 46, nature 46, family 47). Colors was skipped despite being second-thinnest —
the category is near-saturated with real color terms and the remaining candidates
were compound shade names of little beginner value.

**Orchestrator amendments — three of the generating agent's entries were changed
before commit:**

- **`clothes-48` անձրևազգեստ "raincoat" → կոստյում "suit".** The subagent's own
  report said it had *coined* անձրևազգեստ by analogy with the file's existing
  `X + զգեստ` compounds (գիշերազգեստ, լողազգեստ, համազգեստ). Pattern-plausible is not
  attested, and the common Eastern Armenian word for a raincoat is անձրևանոց — which
  also means umbrella and would have collided semantically with `clothes-33` հովանոց.
  Replaced with կոստյում, an unambiguous everyday borrowing with no coinage risk.
  **Rule for future runs: if a subagent says it constructed a word rather than
  recalled one, reject it.**
- **`family-48` մարդ "man / person" → տղամարդ "man (male adult)".** մարդ is a
  top-frequency word, but in the *family* category, sitting three rows under
  `family-20` ամուսին "husband" and `family-21` կին "wife", it teaches the wrong thing:
  colloquial Eastern Armenian uses իմ մարդը for "my husband". տղամարդ is unambiguous
  and fills the actual gap (the bank had տղա/աղջիկ but no adult man/woman pair).
- **`family-49` մանուկ re-glossed "baby / infant" → "infant / small child".** մանուկ
  is standard but its range overlaps `family-10` երեխա "child"; the narrower English
  gloss oversold it. ru младենец left as-is. Follows the `time-48` տարեդարձ precedent.

Rejected during generation as already in the bank: ծով (travel-27), երկիր (nature),
ափ (already body-42 "palm").

Verification: independent re-derivation of all 623 translits from `hy` under the
documented scheme (0 mismatches), Armenian-only Unicode check, id sequence check,
whole-bank duplicate scan — 0 blocking problems. The 3 duplicate `hy` values reported
(ձուկ, հավ, շաբաթ) are pre-existing and intentional cross-category entries.
`npx tsc --noEmit` clean before both commits.

Audio: `setup-espeak-linux.sh` + `gen-audio.sh` in the scratch clone reported
`synthesized 10 new clips`; `src/audioMap.ts` diff is 10 pure insertions with zero
deletions, no existing `assets/audio/*.m4a` modified, and ffprobe on a new clip
confirms aac / LC / 22050 Hz / mono.

Process note: run done in a scratch clone at `/tmp/lezu` and pushed to the branch —
Timur's checkout stays on `feat/free-mode` and was left untouched.

## 2026-09-03 — 10 words (numbers, home, travel, clothes, nature, time)
Bank: 623 → 633 words. Commits `e0388d5` (words) + `3fc0225` (audio) on `content/wordbank-additions`.

| id | hy | translit | en | ru |
|---|---|---|---|---|
| numbers-39 | զույգ | zuyg | pair | пара |
| numbers-40 | մի քանի | mi kani | several | несколько |
| home-49 | ծորակ | tsorak | faucet / tap | кран |
| home-50 | ավել | avel | broom | метла |
| travel-49 | լուսացույց | lusatsuyts | traffic light | светофор |
| travel-50 | հրապարակ | hraparak | square / plaza | площадь |
| clothes-49 | գործվածք | gortsvatsk | fabric | ткань |
| clothes-50 | լվացք | lvatsk | laundry | стирка |
| nature-49 | մայրամուտ | mayramut | sunset | закат |
| time-49 | վերջերս | verjers | recently | недавно |

Categories chosen: `numbers` was the thinnest list (38) and lacked "pair"/"several";
`home`, `travel`, `clothes`, `nature` and `time` were all tied at 48 and each had an
obvious everyday gap. `colors` (44) was skipped despite being second-thinnest — it is
already saturated to the point where additions would be obscure shades.

Rejected during generation: **cap** (clothes) — same word as `clothes-19` գլխարկ "hat";
**ծիածան rainbow** (nature) — already in the bank as `colors-26`.

Note on the dispatch: the subagent was given next-ids one too low for five of the six
categories (the orchestrator derived them from entry counts, but the last existing id
already equals the count). It caught this by reading each file's tail before writing —
which is why the task tells it to verify ids rather than trust them.

Verification: all 10 translits independently re-derived from `hy` by the orchestrator
character-by-character under the documented scheme (10/10 match); Armenian-only Unicode
check passed; ids sequential with no gaps or collisions; each new `hy` occurs exactly
once bank-wide and no new `en` gloss duplicates an existing sense; `npx tsc --noEmit`
clean (exit 0).

Audio: `gen-audio.sh` reported `synthesized 10 new clips`; `src/audioMap.ts` diff is
10 insertions / 0 deletions; `git status` shows 10 new `assets/audio/*.m4a` and zero
modified existing clips; ffprobe on `travel-50` → aac / LC / 22050 Hz / mono.

Process: run done in a scratch clone at `/tmp/lezu` and pushed to the branch — Timur's
checkout stays on `feat/free-mode` with its uncommitted work untouched.

---

## 2026-09-04 — 10 words (food, numbers, animals, body, family, nature, time)

Bank: 633 → 643 words. Commits `6599819` (words) + `dc56a1d` (audio) on `content/wordbank-additions`.

| id | hy | translit | en | ru |
|---|---|---|---|---|
| food-49 | ալյուր | alyur | flour | мука |
| food-50 | ձեթ | dzet | oil (cooking) | растительное масло |
| food-51 | խորոված | khorovats | khorovats (barbecue) | шашлык |
| numbers-41 | չորրորդ | chorrord | fourth | четвёртый |
| numbers-42 | հինգերորդ | hingerord | fifth | пятый |
| animals-50 | ընձուղտ | əndzught | giraffe | жираф |
| body-50 | գանգ | gang | skull | череп |
| family-50 | հարսնացու | harsnatsu | fiancée | невеста (обручённая) |
| nature-50 | երկրաշարժ | yerkrasharzh | earthquake | землетрясение |
| time-50 | հանգստյան օրեր | hangstyan orer | weekend | выходные |

Categories chosen: `numbers` (40) and `food` (48) were the two thinnest lists that still
had obvious everyday gaps, so they took 5 of the 10 slots — `food` in particular had not
been extended since the original bank and was missing basic pantry items. `animals`,
`body`, `family`, `nature` and `time` were all tied at 49 and each took one.
**`colors` (44) was deliberately skipped for the second run running** — it is the
second-thinnest list but is saturated to the point where any addition would be an obscure
shade; the 2026-09-03 run reached the same conclusion. Recording it here so future runs
stop re-deriving it: treat `colors` as complete unless a genuinely common term is spotted.

Rejected during generation: **մարդ "person/man"** (family) — a prior run already changed
`family-48` away from մարդ to տղամարդ for teaching the wrong sense next to husband/wife;
**ափ "coast"** (nature) — already in the bank as `body-42` "palm", a bank-wide `hy`
duplicate; **"toe"** (body) — Eastern Armenian is the multi-word ոտքի մատ, which overlaps
`body-17` մատ "finger".

Judgment call worth flagging: **body-50 գանգ "skull"** is slightly clinical for a beginner
bank, but `body` is saturated (50 entries already covering every everyday external part
plus lung/kidney/liver/vein), so the remaining single-word gaps are all of this register.
`body` should probably be considered complete too.

Verification (orchestrator, independent of the subagent's own report): all 643 entries in
the bank re-parsed from source and **every one of the 643 translits mechanically
re-derived** from its `hy` under the documented scheme — 0 mismatches bank-wide, including
all 10 new ones. Armenian-only Unicode check passed on all 643; ids sequential per category
with no gaps or collisions; the only bank-wide `hy` duplicates are the three known-legit
cases (ձուկ, հավ, շաբաթ); no `en` duplicates within any category; `npx tsc --noEmit` exit 0.

Audio: `gen-audio.sh` reported `synthesized 10 new clips`; `src/audioMap.ts` diff is exactly
10 insertions / 0 deletions matching the 10 new ids; `git status` shows 10 new
`assets/audio/*.m4a` and **0 modified existing clips**; ffprobe on `nature-50` and `food-51`
→ aac / LC / 22050 Hz / mono.

Process note: parsing the bank needs a regex that accepts **double-quoted** `en`/`ru` values —
9 entries (essentials-12, family-16..19, family-41..44) use `"..."` because the gloss contains
an apostrophe. A single-quote-only regex silently drops them and undercounts the bank by 9.

Run done in a scratch clone at `/tmp/lezu` and pushed to the branch — Timur's checkout stays
on `feat/free-mode` with its uncommitted free-mode work untouched.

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

Verification (orchestrator, independent of the subagent): all **653** entries re-parsed from
source; every one of the 653 translits mechanically re-derived from its `hy` under the
documented scheme — **0 mismatches bank-wide**. Armenian-only Unicode check passed on all 653;
ids sequential per category with no gaps or collisions; the only bank-wide `hy` duplicates are
the three known-legit cases (ձուկ, հավ, շաբաթ); no `en` duplicates within any category;
`npx tsc --noEmit` exit 0.

Gap that drove today's selection: a bank-wide exact-match scan found the 643-word bank
contained **no basic adjectives at all** — մեծ, փոքր, լավ, վատ, տաք, սառը, նոր, հին, երկար,
կարճ were all absent (the only adjectives anywhere were the shade words in `colors`). Six of
the eight most basic go in today; նոր/հին/երկար/կարճ/բարձր/ցածր/հեշտ/դժվար remain free for
the next runs. `verbs` was chosen despite being the largest category because վճարել, հանդիպել,
զանգահարել and փորձել are top-frequency everyday verbs and were all missing.

Audio: `gen-audio.sh` printed `Map covers 653 words; synthesized 10 new clips`; `src/audioMap.ts`
diff is exactly 10 insertions / 0 deletions matching the 10 new ids; the audio commit adds 10
`assets/audio/*.m4a` with **0 modified existing clips**; ffprobe on `essentials-56` and
`verbs-60` → aac / LC / 22050 Hz / mono.

Process note: **the branch copy of this log had drifted.** `WORDS-ADDED-LOG.md` is *untracked*
in Timur's working tree, so the Aug 31 – Sep 4 runs appended their sections to the file on disk
but those five entries were never committed to `content/wordbank-additions` — the branch copy
stopped at Aug 30. Reconciled this run: the branch copy is now the full file. Future runs should
read the on-disk file (the superset) and commit it.

## 2026-09-06 — 10 words (essentials, numbers)

The bank's documented gap is basic adjectives — the Sep 5 run added
մեծ/փոքր/լավ/վատ/տաք/սառը and explicitly left նոր/հին/երկար/կարճ/բարձր/ցածր/հեշտ/դժվար
free for a future run; today closes that set. `numbers` was the thinnest category (42
entries) and անգամ/տոկոս are everyday words absent bank-wide.

| Category | id | hy | translit | en | ru |
|---|---|---|---|---|---|
| essentials | essentials-57 | նոր | nor | new | новый |
| essentials | essentials-58 | հին | hin | old | старый |
| essentials | essentials-59 | երկար | yerkar | long | длинный |
| essentials | essentials-60 | կարճ | karch | short | короткий |
| essentials | essentials-61 | հեշտ | hesht | easy | лёгкий |
| essentials | essentials-62 | դժվար | dzhvar | difficult | трудный |
| essentials | essentials-63 | բարձր | bardzr | high / tall | высокий |
| essentials | essentials-64 | ցածր | tsatsr | low | низкий |
| numbers | numbers-43 | անգամ | angam | time (instance) | раз |
| numbers | numbers-44 | տոկոս | tokos | percent | процент |

**Bank total after this run: 663 words.**

Verification: dedupe check against every `hy:` field in `src/data/*.ts` plus this log found
all 10 words absent before editing (the only pre-existing hits were the substring/prose cases
հինգերորդ, նորից, and the Sep 5 log's own mention of the remaining adjective set — none an
exact-field match). Entries appended to the end of each `words` array in the existing
`{ id, en, ru, hy, translit }` shape with no renumbering or reordering of prior entries.
`npx tsc --noEmit` exit 0.

Audio: `gen-audio.sh` printed `Map covers 663 words; synthesized 10 new clips`; `src/audioMap.ts`
diff is exactly 10 insertions / 0 deletions matching the 10 new ids; the audio commit adds 10
`assets/audio/*.m4a` files with **0 modified existing clips**; ffprobe on `essentials-64` and
`numbers-44` → aac / LC / 22050 Hz / mono.

## 2026-09-07 — 10 words (time, home, animals)

Categories chosen: the two nominal thinnest (colors 44, numbers 44) were checked first and are
saturated — colors has every basic hue plus shade modifiers, numbers has cardinals 0–1M,
ordinals 1st–5th, half/quarter/pair/several/percent. family (50) also proved saturated
(family-16–19 already cover paternal *and* maternal aunt/uncle plus in-laws both sides). Moved
to the 50-tier and found real beginner-visible gaps: `time` had no everyday temporal function
words (already / still / immediately); `home` had a faucet (home-49) but no sink, and no
elevator or candle; `animals` covered farm, sea and exotic animals but not parrot, mosquito,
octopus or peacock.

| Category | id | hy | translit | en | ru |
|---|---|---|---|---|---|
| time | time-51 | արդեն | arden | already | уже |
| time | time-52 | դեռ | der | still / yet | ещё |
| time | time-53 | անմիջապես | anmijapes | immediately | немедленно |
| home | home-51 | լվացարան | lvatsaran | sink | раковина |
| home | home-52 | վերելակ | verelak | elevator | лифт |
| home | home-53 | մոմ | mom | candle | свеча |
| animals | animals-51 | թութակ | tutak | parrot | попугай |
| animals | animals-52 | մոծակ | motsak | mosquito | комар |
| animals | animals-53 | ութոտնուկ | utotnuk | octopus | осьминог |
| animals | animals-54 | սիրամարգ | siramarg | peacock | павлин |

**Bank total after this run: 673 words.**

Orchestrator correction: the subagent first proposed **մժեղ** ("mzhegh") for *mosquito*. That
form means gnat/midge in Eastern Armenian; the everyday word is **մոծակ**. Swapped before the
audio pass and the word commit was amended. Worth remembering for future runs — near-synonyms
that a dictionary lists under the same English gloss are the main way an off-register word
gets into this bank.

Verification: each of the 10 `hy` strings occurs exactly once across all of `src/data/*.ts`
(673 `hy:` fields total) and zero times in this log prior to today; no duplicate `id:` values
bank-wide; all 10 `hy` strings are pure Armenian Unicode (U+0531–U+058F) plus spaces with no
leading/trailing/double whitespace; every translit independently re-derived from its `hy` by
the documented scheme. `npx tsc --noEmit` exit 0.

Audio: `gen-audio.sh` printed `Map covers 673 words; synthesized 10 new clips`; the
`src/audioMap.ts` diff is exactly 10 insertions / 0 deletions matching the 10 new ids;
`git status` shows 0 modified existing `assets/audio/*.m4a`; ffprobe on `animals-52` and
`time-53` → aac / LC / 22050 Hz / mono.

## 2026-09-08 — 10 words (nature, body, travel, clothes)

Categories chosen: colors (44) and numbers (44) skipped per the standing note (2026-09-07,
2026-09-04) — both saturated, additions would be obscure. family (50) also skipped — checked
this run and remains saturated (in-laws both sides, twins, godparents, orphan, widow, wedding
vocab already covered). Moved to the remaining 50-tier categories (clothes, travel, nature,
body) and found real beginner-visible gaps: `nature` had sunset but no sunrise, and no word for
mud; `body` had no eyelid, sweat, spine/backbone, or shin (toe was considered again but
rejected for the same reason the 2026-09-04 run gave — ոտքի մատ overlaps body-17 մատ
"finger" and risks confusing a beginner into thinking մատ alone means toe); `travel` had no
queue/line, reservation, or delay (everyday airport/service vocabulary); `clothes` was missing
a basic underwear item (bra) — the category otherwise covers only outerwear/footwear/general
underwear.

| Category | id | hy | translit | en | ru |
|---|---|---|---|---|---|
| nature | nature-51 | արևածագ | arevatsag | sunrise | восход |
| nature | nature-52 | ցեխ | tsekh | mud | грязь |
| body | body-51 | կոպ | kop | eyelid | веко |
| body | body-52 | քրտինք | krtink | sweat | пот |
| body | body-53 | ողնաշար | voghnashar | spine / backbone | позвоночник |
| body | body-54 | սրունք | srunk | shin | голень |
| travel | travel-51 | հերթ | hert | queue / line | очередь |
| travel | travel-52 | ամրագրում | amragrum | reservation | бронирование |
| travel | travel-53 | ուշացում | ushatsum | delay | задержка |
| clothes | clothes-51 | կրծկալ | krtskal | bra | бюстгальтер |

**Bank total after this run: 683 words.**

Verification: all 10 candidate `hy` strings grepped against every `hy:` field in
`src/data/*.ts` and against this log before editing — zero hits (the only near-hit was this
log's own prior mention of ոտքի մատ as a rejected candidate from 2026-09-04, not a live entry).
Each of the 10 words independently checked against an external source before being added
(sunrise, toe-rejection precedent, eyelid, queue, reservation, delay, bra, sweat, mud, spine,
shin). Entries appended to the end of each `words` array in the existing
`{ id, en, ru, hy, translit }` shape; `git diff` on all four touched files is pure insertions
(10 lines added, 0 removed, 0 existing entries touched). All 10 `hy` strings verified against
`/^[Ա-֏]+( [Ա-֏]+)*$/` — pure Armenian Unicode plus single internal spaces, no exceptions. Every
translit independently re-derived character-by-character from its `hy` in a fresh script (not
by re-reading the authored value) — 10/10 matches, including the ածագ→"tsag" (ա-ծ-ա-գ),
word-initial ո→"vo" in ողնաշար/ոտքի, and ծ→"ts" (not ձ→"dz") in կրծկալ, which the initial
manual pass got wrong on the first attempt (wrote "krdzkal" from an unrelated web transliteration
before the mechanical scheme was reapplied — caught before commit). `npx tsc --noEmit` exit 0
(after `npm ci`, ~1 min install, 497 packages).

Audio: generated in the sandbox by the orchestrator after the word commit. `gen-audio.sh`
printed `Map covers 683 words; synthesized 10 new clips`; `src/audioMap.ts` diff is exactly
10 insertions / 0 deletions matching the 10 new ids; `git status` shows 0 modified existing
`assets/audio/*.m4a`; ffprobe on `body-53` and `travel-52` → aac / LC / 22050 Hz / mono.

Process: run done in the scratch clone at `/tmp/lezu-run` on `content/wordbank-additions`;
Timur's live checkout at `~/learning-lezu` was not touched.

## 2026-09-09 — 10 words (food, family, clothes)

Chose the three thinnest categories in the bank (food 51, family 50, clothes 51 before this
run). `food` had most fruits and vegetables but no beans, no plum, no muskmelon distinct from
the existing ձմերուկ, and no word for "salad" at all. `family` covered uncles/aunts/cousins and
in-laws by side but had no step-parent pair and no nephew/niece term anywhere. `clothes` had
generic shoe and sneaker but no boots, no hood, and a scarf but no shawl.

| Category | id | hy | translit | en | ru |
|---|---|---|---|---|---|
| food | food-52 | լոբի | lobi | bean | фасоль |
| food | food-53 | սալոր | salor | plum | слива |
| food | food-54 | սեխ | sekh | melon | дыня |
| food | food-55 | աղցան | aghtsan | salad | салат |
| family | family-51 | խորթ մայր | khort mayr | stepmother | мачеха |
| family | family-52 | խորթ հայր | khort hayr | stepfather | отчим |
| family | family-53 | եղբորորդի | yeghborordi | nephew (brother's son) | племянник (сын брата) |
| clothes | clothes-52 | երկարաճիտ կոշիկ | yerkarachit koshik | boots | сапоги |
| clothes | clothes-53 | կապուշոն | kapushon | hood | капюшон |
| clothes | clothes-54 | շալ | shal | shawl | шаль |

**Bank total after this run: 693 words.**

Verification: dedupe check dumped every `hy:` field across `src/data/*.ts` plus this log — all
10 absent before editing. (անձրևանոց "raincoat" was considered for clothes and rejected again,
per the earlier note, because it collides in sense with clothes-33 հովանոց "umbrella"; շալ was
substituted.) Diff is 10 pure insertions across 3 files, 0 existing lines touched; ids
sequential per category with no gaps or collisions (food 1..55, family 1..53, clothes 1..54).
Every `hy` string is Armenian Unicode U+0531–U+058F plus single spaces only. All 10 translits
were independently re-derived character-by-character from `hy` by the orchestrator, not read
back from the subagent's output, and all matched. `npx tsc --noEmit` exit 0.

Audio: `gen-audio.sh` printed `Map covers 693 words; synthesized 10 new clips`; the
`src/audioMap.ts` diff is exactly 10 insertions / 0 deletions matching the 10 new ids;
`git status` shows 0 modified existing `assets/audio/*.m4a`; ffprobe on `food-55` and
`family-53` → aac / LC / 22050 Hz / mono.

## 2026-09-10 — 10 words (colors, numbers, nature)

Thinnest categories by live count before this run: colors 44, numbers 44, nature 52. The
2026-09-07 note called colors and numbers "saturated" and skipped them; re-checked today and
that is true of *base* vocabulary but not of the shade-compound pattern the category already
established at colors-36–44 (light/dark green, blue, red, yellow, gray). Filled the remaining
symmetric gaps — dark/light brown, dark purple, dark gray — which completes that set.
**Future runs should now treat `colors` as genuinely exhausted**; every basic hue, modifier and
light/dark compound is present, and further additions would be obscure. `numbers` had ordinals
only through fifth, and no verb "to count" or ordinal "last". `nature` is thorough on
weather/terrain/plants but had no peak/summit, dew, or puddle.

| Category | id | hy | translit | en | ru |
|---|---|---|---|---|---|
| colors | colors-45 | մուգ շագանակագույն | mug shaganakaguyn | dark brown | тёмно-коричневый |
| colors | colors-46 | բաց շագանակագույն | bats shaganakaguyn | light brown | светло-коричневый |
| colors | colors-47 | մուգ մանուշակագույն | mug manushakaguyn | dark purple | тёмно-фиолетовый |
| colors | colors-48 | մուգ մոխրագույն | mug mokhraguyn | dark gray | тёмно-серый |
| numbers | numbers-45 | վեցերորդ | vetserord | sixth | шестой |
| numbers | numbers-46 | հաշվել | hashvel | to count | считать |
| numbers | numbers-47 | վերջին | verjin | last (in order) | последний |
| nature | nature-53 | գագաթ | gagat | peak / summit | вершина |
| nature | nature-54 | ցող | tsogh | dew | роса |
| nature | nature-55 | ջրափոս | jrapos | puddle | лужа |

**Bank total after this run: 703 words.**

Rejected as near-duplicates before adding: ծով "sea" (travel-27), the four seasons (already in
time.ts), and ափ "shore" (body-42 already carries ափ "palm" — a legitimate homograph, but a
second sense would confuse a beginner).

Verification: bank-wide dedupe against every `hy:` field in `src/data/*.ts` plus this log — all
10 absent before editing. Ids sequential per category with no gaps or collisions across all 13
files. All 10 `hy` strings verified against `/^[Ա-֏]+( [Ա-֏]+)*$/` — pure Armenian Unicode plus
single internal spaces. Every translit independently re-derived character-by-character from its
`hy` by the orchestrator (not read back from the subagent's output) — 10/10 matches, including
վեցերորդ → "vetserord" (ց=ts, non-initial ե=e) and ջրափոս → "jrapos" (ջ=j, փ=p). Bank-wide `hy`
duplicate scan shows only the three known-legit homographs (ձուկ, հավ, շաբաթ). `npx tsc --noEmit`
exit 0.

Audio: `gen-audio.sh` printed `Map covers 703 words; synthesized 10 new clips`; the
`src/audioMap.ts` diff is exactly 10 insertions / 0 deletions matching the 10 new ids; the audio
commit adds 10 `assets/audio/*.m4a` with 0 modified existing clips; ffprobe on `nature-53` and
`numbers-47` → aac / LC / 22050 Hz / mono.

Process note: the drift flagged in the 2026-09-06 entry has REVERSED — the branch copy of this
log is now the superset (it carries 09-07 through 09-10) and the untracked on-disk copy in
Timur's working tree had stopped at 09-06. Resynced this run: the on-disk file was overwritten
from the branch copy. Read the branch copy first in future runs.

## 2026-09-12 — 10 words (family, home, time, travel)

Chose the four thinnest categories that the last two runs did not touch (`colors`, `numbers` and
`nature` were hit on 09-10 and are close to exhausted for beginner-useful vocabulary). All four
sat at 53 entries. `family` had no word for "adult" and no sister-side niece to match the existing
brother-side nephew; `home` had no corridor, basement or washing machine; `time` had morning /
noon / evening but no "afternoon" and no "deadline"; `travel` covered vehicles and tickets but not
a boarding pass, an escalator or a seat.

| Category | id | hy | translit | en | ru |
|---|---|---|---|---|---|
| family | family-54 | քրոջ աղջիկ | kroj aghjik | niece (sister's daughter) | племянница (дочь сестры) |
| family | family-55 | մեծահասակ | metsahasak | adult | взрослый |
| home | home-54 | միջանցք | mijantsk | hallway / corridor | коридор |
| home | home-55 | նկուղ | nkugh | basement | подвал |
| home | home-56 | լվացքի մեքենա | lvatski mekena | washing machine | стиральная машина |
| time | time-54 | կեսօրից հետո | kesorits heto | afternoon | вторая половина дня |
| time | time-55 | ժամկետ | zhamket | deadline | срок |
| travel | travel-54 | նստեցման տոմս | nstetsman toms | boarding pass | посадочный талон |
| travel | travel-55 | շարժասանդուղք | sharzhasandughk | escalator | эскалатор |
| travel | travel-56 | նստատեղ | nstategh | seat | место (сиденье) |

**Bank total after this run: 713 words.**

Verification: bank-wide dedupe ran over all 713 parsed entries plus this log — all 10 `hy` strings
absent before editing, and each new English gloss occurs exactly once in the bank (checked
separately, so a synonym of an existing entry would have surfaced). Ids verified as a contiguous
1..N per category across all 13 files, no gaps or collisions. All `hy` strings bank-wide match
`/^[Ա-֏]+( [Ա-֏]+)*$/`. Every translit independently re-derived by the orchestrator with its own
implementation of the scheme (not read back from the subagent's output) — 10/10 matched, including
քրոջ → "kroj" (non-initial ո=o), միջանցք → "mijantsk" (ջ=j, ց=ts, ք=k) and շարժասանդուղք →
"sharzhasandughk" (շ=sh, ժ=zh, ու=u, ղ=gh). Bank-wide `hy` duplicate scan still shows only the
three known-legit homographs (ձուկ, հավ, շաբաթ). `npx tsc --noEmit` exit 0 before and after audio.

Audio: `gen-audio.sh` printed `Map covers 713 words; synthesized 10 new clips`; the
`src/audioMap.ts` diff is exactly 10 insertions / 0 deletions matching the 10 new ids; the audio
commit adds 10 `assets/audio/*.m4a` with 0 modified existing clips; ffprobe on `home-56` and
`travel-55` → aac / LC / 22050 Hz / mono.

Process notes for future runs:
- **Timur's working tree is on `feat/free-mode` with uncommitted work**, and its `src/data/` is
  materially older than this branch (e.g. `nature` had 40 entries on disk vs 55 here). Work in a
  scratch clone off `content/wordbank-additions` and never read category state from his checkout.
- `/tmp` persists between scheduled runs and old scratch clones are owned by a different uid —
  `rm -rf /tmp/lezu` fails with "Permission denied". Clone to a timestamped path instead.
- `/tmp/espeak` also survives, so `setup-espeak-linux.sh` short-circuits ("already built") and the
  audio step costs seconds rather than minutes.
- The subagent ran `npm install` to make `tsc` real; that rewrote `package-lock.json` (12 deletions).
  Reverted before committing — check `git status` for lockfile churn after any subagent npm work.

---

## 2026-09-13 — 10 words (animals, body, clothes)

Categories chosen: the three thinnest categories that still have room for genuinely everyday
vocabulary (animals 54, body 54, clothes 54 before this run). `numbers` (47) and `colors` (48)
are numerically thinner but are naturally bounded sets — pushing them further would mean
obscure or compound terms, which the quality bar rules out.

| Category | id | hy | translit | en | ru |
|---|---|---|---|---|---|
| animals | animals-55 | պինգվին | pingvin | penguin | пингвин |
| animals | animals-56 | խեցգետին | khetsgetin | crab | краб |
| animals | animals-57 | համստեր | hamster | hamster | хомяк |
| animals | animals-58 | ցուլ | tsul | bull | бык |
| body | body-55 | ծնոտ | tsnot | jaw | челюсть |
| body | body-56 | արցունք | artsunk | tear (teardrop) | слеза |
| body | body-57 | պորտ | port | navel / belly button | пупок |
| clothes | clothes-55 | բլուզ | bluz | blouse | блузка |
| clothes | clothes-56 | կոշիկի քուղ | koshiki kugh | shoelace | шнурок |
| clothes | clothes-57 | թիկնոց | tiknots | cloak / cape | накидка, плащ |

**Bank total after this run: 723 words.**

Verification: bank-wide parse of all 13 data files → 723 entries; ids contiguous 1..N in every
category, no gaps, no id collisions. All `hy` strings match `/^[Ա-֏]+( [Ա-֏]+)*$/`. Every
translit in the bank independently re-derived by the orchestrator with its own implementation of
the scheme (not read back from the subagent's report) — 0 mismatches bank-wide, and 10/10 of the
new entries matched, including խեցգետին → "khetsgetin" (խ=kh, ց=ts, non-initial ե=e),
կոշիկի քուղ → "koshiki kugh" (ու=u, ղ=gh, non-initial ո=o) and թիկնոց → "tiknots" (թ=t, ց=ts).
`hy` duplicate scan still shows only the three known-legit homographs (ձուկ, հավ, շաբաթ).
`npx tsc --noEmit` exit 0 before and after audio.

**Orchestrator rejected one subagent entry.** The subagent proposed `clothes-56` = ժակետ glossed
"cardigan" / «кардиган». ժակետ is a borrowing of жакет/jaquette meaning a women's *jacket*, and
the bank already carries 'jacket' (clothes-9) and 'sweater' (clothes-8) — so the gloss overreached
and the card would have taught an imprecise mapping. Replaced with կոշիկի քուղ "shoelace", which
is unambiguous, everyday, and absent from the bank. Also changed clothes-57's ru from
«плащ (накидка)» to «накидка, плащ» so the unambiguous sense leads (bare «плащ» reads as
*raincoat* in modern Russian, which թիկնոց is not).

Rejections inherited from earlier runs and honoured again: "toe" (multi-word ոտքի մատ collides
with body-17 մատ "finger") and "raincoat" (անձրևանոց is ambiguous with umbrella, clothes-33).

Audio: `gen-audio.sh` printed `Map covers 723 words; synthesized 10 new clips`; the
`src/audioMap.ts` diff is exactly 10 insertions / 0 deletions matching the 10 new ids; the audio
commit adds 10 `assets/audio/*.m4a` with 0 modified existing clips; ffprobe on `animals-56` and
`clothes-56` → aac / LC / 22050 Hz / mono.

Process notes for future runs:
- `/tmp/espeak` survived again, so `setup-espeak-linux.sh` short-circuited ("already built") and
  the whole audio step took seconds.
- Timur's working tree is still on `feat/free-mode` with uncommitted work and a materially older
  `src/data/` — read category state only from a scratch clone of `content/wordbank-additions`.
- A `git status` field-order gotcha when auditing: a naive
  `id, en, ru, hy, translit`-ordered regex silently skips the 11 entries whose `en` gloss contains
  an apostrophe (family-16..19, family-41..44, family-53/54, essentials-12), which makes id
  contiguity look "BROKEN". Parse per-field, not by fixed order.

## 2026-09-14 — 10 words (numbers, colors, time, family, nature, food)

| Category | id | hy | translit | en | ru |
|---|---|---|---|---|---|
| numbers | numbers-48 | յոթերորդ | yoterord | seventh | седьмой |
| numbers | numbers-49 | ութերորդ | uterord | eighth | восьмой |
| numbers | numbers-50 | իններորդ | innerord | ninth | девятый |
| colors | colors-49 | բաց վարդագույն | bats vardaguyn | light pink | светло-розовый |
| colors | colors-50 | մուգ վարդագույն | mug vardaguyn | dark pink | тёмно-розовый |
| time | time-56 | հաջորդ | hajord | next | следующий |
| time | time-57 | ժամանակին | zhamanakin | on time | вовремя |
| family | family-56 | նշանադրություն | nshanadrutyun | engagement (betrothal) | помолвка |
| nature | nature-56 | երաշտ | yerasht | drought | засуха |
| food | food-56 | քացախ | katsakh | vinegar | уксус |

**Bank total after this run: 733 words.**

Categories chosen as the six thinnest: numbers (47) and colors (48) were the two shortest lists
in the bank, then the 55-word tier (time, family, nature, food). numbers 1st–6th ordinals existed
but stopped at "sixth", so 7th–9th were the obvious continuation; colors already applied the
`բաց`/`մուգ` + hue pattern to brown, green, blue, red, gray, purple and yellow, so pink was the
one primary hue missing that pairing.

Verification: bank-wide parse of all 13 data files → 733 entries; ids contiguous 1..N in every
category, no gaps, no id collisions, no global id duplicates. All `hy` strings match
`/^[Ա-֏]+( [Ա-֏]+)*$/`. Every translit in the bank re-derived by the orchestrator with its own
fresh implementation of the scheme (not read back from the subagent's report) — **0 mismatches
bank-wide**, 10/10 on the new entries, including յոթերորդ → "yoterord" (յ=y, non-initial ո=o,
թ=t, non-initial ե=e), ութերորդ → "uterord" (ու=u digraph), նշանադրություն → "nshanadrutyun"
(two ու digraphs inside -ություն), and քացախ → "katsakh" (ք=k, ց=ts, խ=kh). `hy` duplicate scan
still shows only the three known-legit homographs (ձուկ, հավ, շաբաթ). `npx tsc --noEmit` exit 0
both before and after the audio step.

**Orchestrator rejected one subagent entry.** The subagent proposed `time-56` = նախերեկ glossed
"day before yesterday" / «позавчера». The transliteration derived correctly and the compound is
morphologically transparent (նախ- + երեկ), but նախերեկ is a dictionary/purist coinage rather
than what Eastern Armenian speakers actually say — the everyday expression is «երեկ չէ առաջին
օրը». It would have taught a form a learner will never hear and could not be understood using,
which fails the "everyday, useful vocabulary" bar even though nothing about it is mechanically
wrong. Replaced with հաջորդ "next" / «следующий», which is high-frequency, unambiguous, and was
genuinely absent — a bank-wide grep for հաջորդ/նախորդ/'next'/'previous' returned nothing, despite
the bank carrying "last (in order)" in numbers.

Note the subagent had itself rejected «վաղը չէ մյուս օրը» for "day after tomorrow" on the same
kind of ground, so this whole day-offset region of the vocabulary is a trap: the natural forms
are multi-word idioms that don't fit the card model well. Future runs should probably leave it
alone rather than reach for a single-word substitute.

Other rejections inherited from earlier runs and honoured again: "toe" (multi-word ոտքի մատ
collides with body-17 մատ "finger"), "raincoat" (անձրևանոց ambiguous with umbrella, clothes-33),
"cardigan" (ժակետ overreaches against existing jacket/sweater), "grandson" (would reuse թոռ,
already glossed "grandchild").

Audio: `gen-audio.sh` printed `Map covers 733 words; synthesized 10 new clips`; the
`src/audioMap.ts` diff is exactly 10 insertions / 0 deletions matching the 10 new ids; the audio
commit adds 10 `assets/audio/*.m4a` with 0 modified existing clips; ffprobe on `time-56` →
aac / LC / 22050 Hz / mono.

**Gap flagged for a future run: the bank has no month names at all.** All 12 are missing — `time`
carries the seven weekdays and the four seasons but nothing between "week" and "year". That is a
conspicuous hole for a beginner app, and it wants a dedicated run (10 + 2, or one 12-word run)
rather than being dribbled in as filler. Today's run deliberately left it alone.

Process notes for future runs:
- `/tmp/espeak` survived again, so `setup-espeak-linux.sh` short-circuited ("already built").
- `/tmp/lezu` from an earlier run is **undeletable** in this sandbox (every path returns
  "Permission denied" to `rm -rf`, including as owner). Clone to a dated path — this run used
  `/tmp/lezu-0914` — rather than trying to reuse or clear the old one.
- Timur's working tree is still on `feat/free-mode` with uncommitted work and a materially older
  `src/data/`, so category state was read only from the scratch clone.

## 2026-09-15 — 10 words (family, food, home)

| Category | id | hy | translit | en | ru |
|---|---|---|---|---|---|
| family | family-57 | դեռահաս | derahas | teenager | подросток |
| family | family-58 | ամուսնություն | amusnutyun | marriage | брак |
| family | family-59 | ամուսնալուծություն | amusnalutsutyun | divorce | развод |
| food | food-57 | սմբուկ | smbuk | eggplant | баклажан |
| food | food-58 | թան | tan | tan (yogurt drink) | тан (кисломолочный напиток) |
| food | food-59 | սպանախ | spanakh | spinach | шпинат |
| home | home-57 | զուգարան | zugaran | toilet | туалет |
| home | home-58 | ցնցուղ | tsntsugh | shower | душ |
| home | home-59 | աղբ | aghb | trash / garbage | мусор |
| home | home-60 | կահույք | kahuyk | furniture | мебель |

**Bank total after this run: 743 words.**

Category choice: family/food/home were three of the five thinnest categories (56 each).
nature and travel were checked and passed over — their remaining gaps are obscure
(volcano, glacier, currency exchange) rather than everyday. Gaps actually filled: family
had the age ladder child->adult but no "teenager", and the wedding lifecycle (engagement,
wedding) but not "marriage"/"divorce" as states; food had a dozen fruits/vegetables but no
leafy green, no eggplant, and no tan; home covered every room and most furnishings
individually but had no umbrella term "furniture" and — a real practical gap — no "toilet"
or "shower" despite having bathroom, sink and washing machine.

Verification (orchestrator, independent of the subagent's report):
- Bank-wide reparse -> 743 entries; ids contiguous 1..N in all 13 categories, no gaps, no
  collisions. All `hy` match /^[\u0531-\u058F]+( [\u0531-\u058F]+)*$/.
- Every translit in the bank re-derived by the orchestrator's own implementation of the
  scheme (written fresh, not read back from the subagent): 10/10 new entries match, and the
  only two bank-wide mismatches are the documented exceptions — essentials-11 (auxiliary
  em, not yem) and essentials-18 ov, not vov.
- Duplicate `hy` scan -> still only the three known-legit homographs.
- Semantic collision check on the new home entries: home-5 logaran "bathroom" and home-51
  lvatsaran "sink" already existed; zugaran (toilet/WC) and tsntsugh (shower) are genuinely
  distinct lexemes, not near-synonyms. food-35 matsun "yogurt" vs food-58 tan (the drink)
  likewise distinct.
- `npx tsc --noEmit` exit 0.

Audio: gen-audio.sh printed "Map covers 743 words; synthesized 10 new clips"; the
src/audioMap.ts diff is exactly 10 insertions / 0 deletions matching the 10 new ids; 0
existing assets/audio/*.m4a modified; ffprobe on home-60, family-59, food-58 -> aac / LC /
22050 Hz / mono.

Process note for future runs: the `en`-gloss regex trap from 2026-09-14 bit again — 11
entries use double-quoted `en` because the gloss contains an apostrophe (family-16..19,
family-41..44, family-53/54, essentials-12), and a single-quote-first field regex silently
yields an empty `en` for them. Verify against the source lines before believing an "empty
gloss" or "duplicate gloss" finding.

---

## 2026-09-16 — 10 words (travel, nature, time)

| category | id | hy | translit | en | ru |
|---|---|---|---|---|---|
| travel | travel-57 | հյուսիս | hyusis | north | север |
| travel | travel-58 | հարավ | harav | south | юг |
| travel | travel-59 | արևելք | arevelk | east | восток |
| travel | travel-60 | արևմուտք | arevmutk | west | запад |
| nature | nature-57 | մոլորակ | molorak | planet | планета |
| nature | nature-58 | ջրհեղեղ | jrheghegh | flood | наводнение |
| nature | nature-59 | կլիմա | klima | climate | климат |
| time | time-58 | նախորդ | nakhord | previous | предыдущий |
| time | time-59 | տևողություն | tevoghutyun | duration | продолжительность |
| time | time-60 | հազարամյակ | hazaramyak | millennium | тысячелетие |

Bank total: **743 → 753**. Commits `7b0854c` (words) and `2def0f4` (audio) on
`content/wordbank-additions`.

**Category choice.** travel and nature were joint-thinnest at 56; time tied next at 57.
`colors` (50) and `numbers` (50) are numerically smaller but were deliberately skipped —
both are saturated, colors having descended into compound shade names ("bright grey",
"pale pink") and numbers into ordinals, so further additions there would violate the
"everyday, useful" bar. The four compass points were genuinely absent from the whole bank
and are the highest-value add of the set.

**Orchestrator rejected one subagent entry.** The subagent proposed `time-58` = գրաֆիկ
glossed "schedule" / «график». Two problems: it is a Russian loanword where the native
ժամանակացույց is standard, and the `ru` gloss is the *identical* word, so the card teaches
a Russian speaker nothing — worse, «график» in modern Russian reads first as *graph/chart*,
making the mapping ambiguous. Replaced with նախորդ "previous" / «предыдущий», which is
everyday, unambiguous, and pairs with the existing time-56 հաջորդ "next".

**Verification.** `npx tsc --noEmit` exit 0 both before and after the audio step. Every new
`translit` was re-derived independently by the orchestrator from its `hy` using a fresh
implementation of the documented scheme; all 10 matched. The same script was calibrated
against the whole bank first — exactly 2 pre-existing entries deviate (the documented
ով/ովքեր exceptions), confirming the derivation is faithful rather than vacuously passing.
Notable derivations: արևելք → "arevelk" and արևմուտք → "arevmutk" (և after the consonant ր
= "ev", not "yev"); տևողություն → "tevoghutyun" (և after տ = "ev", ու=u twice);
ջրհեղեղ → "jrheghegh" (ջ=j, ղ=gh twice, non-initial ե=e).
Unicode check passed on all 753 entries. `hy` duplicate scan still shows only the three
known-legit homographs (ձուկ, հավ, շաբաթ). Ids sequential with no gaps in all 13 categories.

**Audio.** `gen-audio.sh` printed `Map covers 753 words; synthesized 10 new clips`; the
`src/audioMap.ts` diff is exactly 10 insertions / 0 deletions matching the 10 new ids;
`git status` showed 0 modified existing `assets/audio/*.m4a`; ffprobe on `travel-59` and
`time-58` → aac / LC / 22050 Hz / mono.

**Process notes.**
- `/tmp/espeak` did NOT survive this time — `setup-espeak-linux.sh` rebuilt eSpeak-NG
  1.52.0 from source (~2 min). Expect a cold build on any run after a sandbox recycle.
- The scratch clone arrives with **no `node_modules`** (Timur's are gitignored/not cloned),
  so `npx tsc` fails until `npm install` runs in the clone. That install is Linux-native,
  which is actually the desired state — it sidesteps the darwin-arm64 esbuild problem the
  notes warn about when the Mac's `node_modules` are present.
- Timur's working tree is still on `feat/free-mode` with uncommitted work and a materially
  older `src/data/` — read category state only from a scratch clone of the content branch.

## 2026-09-18

| category | id | hy | translit | en | ru |
|---|---|---|---|---|---|
| animals | animals-59 | հնդկահավ | hndkahav | turkey | индейка |
| animals | animals-60 | ճնճղուկ | chnchghuk | sparrow | воробей |
| animals | animals-61 | ուտիճ | utich | cockroach | таракан |
| body | body-58 | լինդ | lind | gum (mouth) | десна |
| clothes | clothes-58 | հագուստի կախիչ | hagusti kakhich | hanger (clothes) | вешалка |
| clothes | clothes-59 | ժանյակ | zhanyak | lace (fabric) | кружево |
| food | food-60 | եգիպտացորեն | yegiptatsoren | corn | кукуруза |
| food | food-61 | կեռաս | keras | sweet cherry | черешня |
| food | food-62 | շոկոլադ | shokolad | chocolate | шоколад |
| food | food-63 | մանդարին | mandarin | mandarin (tangerine) | мандарин |

Bank: 753 → **763**. Categories chosen were the three thinnest (body 57, clothes 57,
animals 58) plus four food entries where genuine everyday gaps existed. colors (50) and
numbers (50) were deliberately skipped — smallest by count but naturally bounded and
saturated; forcing entries there would mean obscure terms.

**Orchestrator corrected one gloss.** The subagent wrote `body-58` ru as «дёсна», which is a
nonstandard hybrid of десна (sg) / дёсны (pl). Since լինդ is singular the card must read
«десна»; fixed before the commit. Everything else in the subagent's batch was accepted.

Judgment calls worth recording:
- `ժանյակ` "lace (fabric)" was kept rather than swapped despite reading slightly advanced,
  because clothes already carries a materials cluster (բամբակ cotton, բուրդ wool, կաշի leather,
  մետաքս silk, գործվածք fabric) and lace is the obvious remaining member. Note it does NOT
  collide with clothes-56 կոշիկի քուղ "shoelace" — different sense, different word.
- `կեռաս` "sweet cherry" is glossed narrowly on purpose: the bank already has բալ "sour cherry",
  and in Armenian (as in Russian черешня/вишня) these are two distinct fruits, not synonyms.
- `մանդարին` is glossed "mandarin (tangerine)" to keep it distinct from food's existing
  նարինջ "orange" and colors' "orange (color)".

Rejections inherited from earlier runs and honoured again: "toe" (ոտքի մատ collides with
body-17 մատ "finger"), "raincoat" (անձրևանոց ambiguous with umbrella clothes-33), "cap"
(duplicate of clothes-19 գլխարկ "hat").

Verification: independent whole-bank re-derivation of translit from `hy` (scheme reimplemented
from the spec, not read off the entries) → 763/763 match except the two documented exceptions
`essentials-11 խնդրում եմ → khndrum em` and `essentials-18 ով → ov`. All 13 categories id-
contiguous from 1 with no gaps or collisions; `hy` duplicate scan shows only the three known-
legit homographs (ձուկ, հավ, շաբաթ); Unicode/whitespace check clean across the whole bank.
`npx tsc --noEmit` exit 0 before and after audio.

Audio: `gen-audio.sh` printed `Map covers 763 words; synthesized 10 new clips`; `src/audioMap.ts`
diff is exactly 10 insertions / 0 deletions matching the 10 new ids; 10 new `assets/audio/*.m4a`
with 0 modified existing clips; ffprobe on `body-58` and `food-63` → aac / LC / 22050 Hz / mono.

Process notes for future runs:
- `/tmp/espeak` did NOT survive this time — `setup-espeak-linux.sh` rebuilt from source (~2 min).
  Budget for the cold path; it is idempotent either way.
- The scratch clone has no `node_modules`, so the subagent ran `npm install` to get `tsc`
  (~1 min) and then had to revert the `package-lock.json` churn it caused.
- A whole-bank parsing regex MUST accept both quote styles: 11 entries write `en` with double
  quotes because the gloss contains an apostrophe (`en: "you're welcome"`). A single-quote-only
  regex silently drops them and makes id contiguity look broken — this bit the audit here and
  has bitten prior runs too.
- Timur's working tree is still on `feat/free-mode` with uncommitted work and an older
  `src/data/`; read category state only from a scratch clone of `content/wordbank-additions`.

---

## 2026-09-19 — 10 words (body, home, nature, numbers, verbs)

Bank before: **763** words. Bank after: **773**.

Categories chosen: **colors was skipped despite being tied-thinnest (50)** — it is semantically
saturated (every basic hue plus light/dark variants, plus paint/draw/brush/transparent), so
additions there would have been padding. Went instead to the thinnest categories with genuine
everyday gaps: body (58), home (60), nature (59), numbers (50, ordinals stopped at "ninth"),
verbs (60). Two words each.

| Category | id | hy | translit | en | ru |
|---|---|---|---|---|---|
| body | body-59 | անութ | anut | armpit | подмышка |
| body | body-60 | բիբ | bib | pupil (eye) | зрачок |
| home | home-61 | փոշեկուլ | poshekul | vacuum cleaner | пылесос |
| home | home-62 | ներքնակ | nerknak | mattress | матрас |
| nature | nature-60 | հորիզոն | horizon | horizon | горизонт |
| nature | nature-61 | եղյամ | yeghyam | frost (hoarfrost) | иней |
| numbers | numbers-51 | տասներորդ | tasnerord | tenth | десятый |
| numbers | numbers-52 | կրկնակի | krknaki | double | двойной |
| verbs | verbs-61 | մաքրել | makrel | to clean | чистить |
| verbs | verbs-62 | կտրել | ktrel | to cut | резать |

### Verification (orchestrator, independent of the generating subagent)

Parsed all 773 entries **per-field** (never by fixed field order — the documented gotcha where an
`id, en, ru, hy, translit`-ordered regex silently skips entries whose `en` contains an apostrophe).
Re-implemented the transliteration scheme from the spec and re-derived every `translit` in the
whole bank: **771/773 match**, the only two misses being the two exceptions `WORDBANK_REVIEW.md`
documents (essentials-11 խնդրում եմ → "khndrum em", auxiliary եմ; essentials-18 ով → "ov").
That the engine reproduces the 763 pre-existing entries is what licenses trusting it on the 10 new
ones — all 10 derive exactly. All 10 `hy` fields are pure U+0531–U+058F, no spaces needed, no
homoglyphs, no stray case, no whitespace issues. Ids contiguous in all 5 touched categories, no id
collisions bank-wide. `hy` duplicate scan across the bank still shows only the three known-legit
homographs (ձուկ, հավ, շաբաթ); no `en` duplicates within any touched category.

**`npx tsc --noEmit` exit 0.** Worth recording for future runs: the subagent reported tsc as
*failing*, but that was purely the absence of `node_modules` in the scratch clone (missing `--jsx`,
missing `expo/tsconfig.base`, missing async-storage types — all present on an unmodified checkout
too). Symlinking the Mac's `node_modules` into the scratch clone makes tsc run correctly
(TypeScript is platform-independent JS), and the symlink must then be **removed before
`gen-audio.sh`**, because that script's `npx` would otherwise pick up the darwin-arm64 esbuild.
Do not conclude a change broke tsc from a run with no `node_modules`.

### Notes on the choices

- **բիբ "pupil (eye)"** sits at the same register as body's existing tail (eyelid, gum, navel,
  shin, jaw) rather than being an outlier. Not confusable with "pupil = schoolchild" — that sense
  is absent from the bank.
- **եղյամ** is glossed "frost (hoarfrost)" rather than bare "frost" so it maps cleanly onto иней
  and cannot be read as generic cold; it parallels the existing hail/dew/drought register.
- **մաքրել "to clean"** is distinct from the already-present լվանալ "to wash" (verbs-40).
- **կրկնակի "double"** is an adjective, sitting alongside the existing half / quarter / pair /
  percent multiplier group; ru gloss is masculine singular per the bank's convention.
- Subagent self-caught two duplicate false starts before they landed: **rainbow** (already
  `colors-26`) and **nephew** (already in family). It also initially wrote `ներքնակ` as "nerqnak"
  and corrected to "nerknak" — ք maps to **k**, not q, under this scheme.

### Audio

`gen-audio.sh` printed `Map covers 773 words; synthesized 10 new clips`. `src/audioMap.ts` diff is
exactly **10 insertions / 0 deletions** matching the 10 new ids; 10 new `assets/audio/*.m4a` added
with **0 modified existing clips**; ffprobe on `body-59` and `numbers-52` → aac / LC / 22050 Hz /
mono. `/tmp/espeak` survived from a prior run so `setup-espeak-linux.sh` short-circuited
("already built") and the step took seconds.

Timur's working tree remains untouched on `feat/free-mode`; all work was done in a scratch clone
and pushed to `content/wordbank-additions`.

## 2026-09-20 — 10 words (colors, numbers, clothes, family, travel, time)

Bank before: **773** words. Bank after: **783**.

| Date | Category | id | hy | en |
|---|---|---|---|---|
| 2026-09-20 | colors | colors-51 | մարջանագույն | coral (color) |
| 2026-09-20 | colors | colors-52 | սաթագույն | amber (color) |
| 2026-09-20 | numbers | numbers-53 | կենտ | odd (number) |
| 2026-09-20 | numbers | numbers-54 | գումար | sum / total |
| 2026-09-20 | clothes | clothes-60 | կոմբինեզոն | jumpsuit / overalls |
| 2026-09-20 | clothes | clothes-61 | արևային ակնոց | sunglasses |
| 2026-09-20 | family | family-60 | նախատատ | great-grandmother |
| 2026-09-20 | family | family-61 | ամուրի | single (unmarried) |
| 2026-09-20 | travel | travel-61 | երթուղի | route |
| 2026-09-20 | time | time-61 | ամենօրյա | daily |

Categories chosen per the run's target spread (colors 2, numbers 2, clothes 2, family 2,
travel 1, time 1) rather than a strict thinnest-first rule, since colors/numbers/clothes/
family/travel/time were all clustered at 50-60 and were explicitly assigned this run.

**Duplicate false-starts caught before finalizing:**
- **`raincoat` (clothes) rejected outright** — the obvious candidate word, "անձրևազգեստ",
  was flagged in the 2026-09-?? log entry as a *coined* word (subagent-invented by analogy
  with գիշերազգեստ/լողազգեստ/համազգեստ, not attested), and the attested alternative
  "անձրևանոց" collides with clothes-33 "umbrella" (հովանոց-adjacent ambiguity). Replaced
  with **jumpsuit / overalls** (կոմբինեզոն, a standard borrowed everyday word) instead.
- **`schedule` (time) initially planned as ժամանակացույց / «расписание»**, but travel-42
  "timetable" already uses ru «расписание» (hy չվացուցակ). Same English-register near-
  duplicate risk (schedule ≈ timetable) plus an identical Russian gloss on two different
  Armenian words. Replaced with **daily** (ամենօրյա / «ежедневный»), a genuinely absent
  everyday adjective, no collision.
- `single (unmarried)` (ամուրի) and `great-grandmother` (նախատատ) checked clean against
  the existing family list, which already covers in-laws, twins, engagement, marriage,
  divorce, teenager, adult — these two fill real remaining gaps (marital status; extended
  generational kin) without touching the plural/cross-category `pair`/`couple` word
  (numbers-39 զույգ) that a "couple" entry would have collided with.
- `sum / total` (գումար) checked against travel-34 "money" (փող, different word) — no
  collision despite գումար's colloquial secondary sense of "amount of money".

### Translit engine

Re-implemented the transliteration scheme from `WORDBANK_REVIEW.md` independently (not
copied from any prior run's code) and ran it over the full pre-existing 773-word bank
before touching anything: **771/773 match**, with the only two misses being the two
documented exceptions (essentials-11 խնդրում եմ → "khndrum em", auxiliary եմ; essentials-18
ով → "ov"). That calibration is what licenses trusting the same engine on the 10 new
entries — all 10 derive exactly, and re-running the engine over the full 783-word bank
after the edits reproduces **781/783** (same two exceptions, nothing new broken).

### Verification

- Per-field regex parse of all 783 entries (double- and single-quoted `en` both handled).
- All 13 categories id-contiguous from 1 with no gaps; zero id collisions bank-wide.
- `hy` duplicate scan: only the three known-legit homographs (ձուկ, հավ, շաբաթ) — no new
  duplicates introduced.
- All 10 new `hy` fields pass `^[Ա-֏]+( [Ա-֏]+)*$` (pure Armenian Unicode + single spaces).
- No `en` duplicates within any touched category.
- `npx tsc --noEmit` — **exit 0** (symlinked the Mac's `node_modules` into the scratch
  clone for this check only; removed the symlink before running `gen-audio.sh`).

### Audio

`gen-audio.sh` printed `Map covers 783 words; synthesized 10 new clips`. `src/audioMap.ts`
diff is exactly **10 insertions / 0 deletions** matching the 10 new ids exactly (verified
by reading the diff, not just `--stat`). 10 new `assets/audio/*.m4a` files added, 0
modified existing clips (`git status --porcelain | grep '^ M assets/audio'` empty).
ffprobe on `colors-51` and `family-61` → aac / LC / 22050 Hz / mono for both.
`/tmp/espeak` survived from a prior run (owned by `nobody`, still executable) so
`setup-espeak-linux.sh` short-circuited with "already built".

Timur's working tree remains untouched on `feat/free-mode`; all work was done in a
fresh scratch clone (`/tmp/lezu-run-20260920`) and pushed to `content/wordbank-additions`.

## 2026-09-21 — 10 words (colors, numbers, body, time, travel, animals, verbs)

Bank before: **783** words. Bank after: **793**.

| Date | Category | id | hy | en |
|---|---|---|---|---|
| 2026-09-21 | colors | colors-53 | ավազագույն | sand (color) |
| 2026-09-21 | colors | colors-54 | դեղձագույն | peach (color) |
| 2026-09-21 | numbers | numbers-55 | ավելի | more (quantity) |
| 2026-09-21 | numbers | numbers-56 | պակաս | less (quantity) |
| 2026-09-21 | body | body-61 | բռունցք | fist |
| 2026-09-21 | body | body-62 | քունք | temple (head) |
| 2026-09-21 | time | time-62 | շաբաթական | weekly |
| 2026-09-21 | travel | travel-62 | խցանում | traffic jam |
| 2026-09-21 | animals | animals-62 | կարապ | swan |
| 2026-09-21 | verbs | verbs-63 | բացատրել | to explain |

Categories chosen per the run's assigned spread (colors 2, numbers 2, body 2, time 1,
travel 1, animals 1, verbs 1), continuing sequential ids in each touched category.

**Duplicate false-starts caught before finalizing:** `even (number)` was considered as a
complement to numbers-53 "odd (number)", but the natural Armenian word for "even" in this
sense (զույգ) is already numbers-39 "pair" — same word, different meaning, so it was
dropped as a risky homograph and replaced with **more/less (quantity)** (ավելի/պակաս)
instead. For body, `foot` and `toe` were considered but rejected: Armenian generically
reuses ոտք (leg/foot) and մատ (finger/toe already at body-17), so **fist** and
**temple (head)** were picked instead — clean, unambiguous, no collision. For colors,
`burgundy`/`maroon` were considered but Armenian equivalents collided semantically with
the already-present "dark red" (մուգ կարմիր); replaced with **sand**/**peach** color
compounds (ավազագույն/դեղձագույն), following the bank's existing pattern of a base-word
(ավազ "sand" in nature, դեղձ "peach" in food) plus a distinct `-գույն` color compound —
same pattern already used for orange/olive/lilac/cream/turquoise colors, not a duplicate.

### Translit engine

Re-implemented the transliteration scheme from `WORDBANK_REVIEW.md` in a Python script
(`verify.py`, scratch-only, not committed) and ran it over all 10 new entries: **10/10
match** the stored `translit` values exactly, no mismatches.

### Verification

- Regex parse of all 793 entries, handling both single- and double-quoted `en`/`ru`
  fields (9+ pre-existing entries in essentials/family use double quotes because their
  gloss contains an apostrophe — the naive single-quote-only regex undercounts by 11
  entries if this isn't handled; confirmed against this log's own prior note on the
  same issue).
- All 13 categories id-contiguous from 1 with no gaps; zero id collisions bank-wide.
- All 793 `hy` fields pass `^[Ա-֏]+( [Ա-֏]+)*$` (pure Armenian Unicode + single spaces).
- `hy` duplicate scan: only the three known-legit homographs (ձուկ, հավ, շաբաթ) — no new
  duplicates introduced.
- `npx tsc --noEmit` — **exit 0** (symlinked the Mac's `node_modules` into the scratch
  clone for this check only; removed the symlink immediately after, before `gen-audio.sh`).

### Audio

`gen-audio.sh` printed `Map covers 793 words; synthesized 10 new clips`. `src/audioMap.ts`
diff is exactly **10 insertions / 0 deletions** matching the 10 new ids exactly (verified
by reading the full diff, not just `--stat`). 10 new `assets/audio/*.m4a` files added
(all untracked `??` before `git add`), 0 modified existing clips. ffprobe on
`animals-62.m4a` → aac / LC / 22050 Hz / mono. `/tmp/espeak` survived from a prior run so
`setup-espeak-linux.sh` short-circuited ("already built").

Timur's working tree remains untouched on `feat/free-mode`; all work was done in a
scratch clone (`/tmp/lezu`) and pushed to `content/wordbank-additions`.

## 2026-09-22 — 10 words (numbers, clothes, family, body, time)

Bank before: **793** words. Bank after: **803**.

| Date | Category | id | hy | translit | en | ru |
|---|---|---|---|---|---|---|
| 2026-09-22 | numbers | numbers-57 | տասնմեկերորդ | tasnmekerord | eleventh | одиннадцатый |
| 2026-09-22 | numbers | numbers-58 | տասներկուերորդ | tasnerkuerord | twelfth | двенадцатый |
| 2026-09-22 | numbers | numbers-59 | տասներեքերորդ | tasnerekerord | thirteenth | тринадцатый |
| 2026-09-22 | clothes | clothes-62 | կոլգոտկա | kolgotka | tights / pantyhose | колготки |
| 2026-09-22 | clothes | clothes-63 | բերետ | beret | beret | берет |
| 2026-09-22 | family | family-62 | նախապապ | nakhapap | great-grandfather | прадедушка |
| 2026-09-22 | family | family-63 | նախնի | nakhni | ancestor | предок |
| 2026-09-22 | body | body-63 | անրակ | anrak | collarbone | ключица |
| 2026-09-22 | time | time-63 | տարեկան | tarekan | yearly | ежегодный |
| 2026-09-22 | time | time-64 | ամսական | amsakan | monthly | ежемесячный |

Categories chosen: the six thinnest categories were colors (54), numbers (56), clothes
(61), family (61), body (62), time (62). **Colors was skipped** — every prior run since
2026-09-10 has independently reached the same conclusion (saturated: every basic hue,
light/dark compound, and the shade-name pattern already present), and this run's own
candidate (`burgundy`/`maroon`) was rejected for exactly the reason the 2026-09-21 run
gave last time it was tried (collides semantically with the existing `colors-39` "dark
red" մուգ կարմիր). Numbers absorbed the freed slot instead (3 words), continuing the
ordinal sequence that stopped at "tenth" (numbers-51).

**Rejections carried forward from the log and honoured again, without re-litigating:**
- **`toe`** (body) — multi-word ոտքի մատ collides with body-17 մատ "finger" (rejected
  2026-09-04, 08, 18, 21). Also considered and dropped: `thumb` (բութ մատ), same
  collision risk since it reuses մատ.
- **`raincoat`** (clothes) — անձրևանոց is ambiguous with clothes-33 հովանոց "umbrella"
  (rejected repeatedly since 2026-09-13/18/20).
- **`schedule`** (time) — ժամանակացույց duplicates the ru gloss «расписание» already
  used by travel-42 "timetable" (rejected 2026-09-16, re-confirmed 2026-09-20).
- **`day before yesterday`** (time) — նախերեկ is a dictionary/purist coinage, not what
  Eastern Armenian speakers actually say; the everyday form is a multi-word idiom that
  doesn't fit the card model (rejected 2026-09-14). Not attempted again this run.
- **`backpack`** (clothes) — already `travel-36` ուսապարկ (rejected 2026-09-02).
- **`grandson`** — would reuse թոռ, already glossed "grandchild" (rejected 2026-09-14).

**New words chosen and why:**
- `numbers-57/58/59` continue the ordinal series mechanically (cardinal + երորդ
  suffix, same pattern as the existing 1st–10th): տասնմեկ+երորդ, տասներկու+երորդ,
  տասներեք+երորդ. 14th onward left for a future run.
- `clothes-62` կոլգոտկա "tights/pantyhose" is the standard everyday Eastern Armenian
  word (Russian loanword, same register as already-accepted ջինս "jeans", սվիտեր
  "sweater"); distinct garment from clothes-51 կրծկալ "bra" and clothes-11 "sock", no
  overlap with any existing item.
- `clothes-63` բերետ "beret" — common borrowed headwear term, distinct from clothes-19
  գլխարկ "hat" and clothes-53 կապուշոն "hood".
- `family-62` նախապապ "great-grandfather" mirrors the existing family-60 նախատատ
  "great-grandmother" pattern exactly (նախ- + colloquial parent term); the category had
  the grandmother-side great-grandparent but not the grandfather-side.
- `family-63` նախնի "ancestor" — genuinely absent generic-kinship word, no collision
  with any existing lineage term.
- `body-63` անրակ "collarbone" — standard anatomical term at the same register as the
  already-accepted body-53 ողնաշար "spine", body-61 բռունցք "fist"; no overlap with
  body-44 ազդր "thigh" or any other existing part.
- `time-63/64` տարեկան "yearly" / ամսական "monthly" complete the daily/weekly/monthly/
  yearly recurrence-adjective set alongside time-61 ամենօրյա "daily" and time-62
  շաբաթական "weekly" — same derivational pattern (noun + -ական/-յա adjective suffix),
  genuinely the two missing members of that set.

### Translit engine

Independently reimplemented the full transliteration scheme from `WORDBANK_REVIEW.md`
in a fresh Python script (not copied from any prior run), including the full base
Armenian-alphabet letter mapping (ա/բ/գ/դ/զ/ի/լ/հ/մ/ն/ս/վ = a/b/g/d/z/i/l/h/m/n/s/v)
alongside the documented special rules. Ran over the **793 pre-existing entries first**
as calibration: **793/793 match** (including the two documented exceptions, essentials-11
"եմ"→"em" and essentials-18 "ով"→"ov", handled as literal per-word overrides in the
engine rather than skipped) — this is what licenses trusting the engine on the new
words. Then ran over the full **803-word bank after the edit: 803/803 match**, all 10
new entries included, 0 mismatches.

### Verification

- Per-field regex parse of all 803 entries, both single- and double-quoted `en`/`ru`
  handled (the known double-quote-for-apostrophe-glosses gotcha from prior runs).
- All 13 categories id-contiguous from 1 with no gaps; zero id collisions bank-wide.
- All 803 `hy` fields pass `^[Ա-֏]+( [Ա-֏]+)*$` (pure Armenian Unicode + single spaces),
  no homoglyphs, no stray case, no leading/trailing/double whitespace.
- `hy` duplicate scan: only the three known-legit homographs (ձուկ, հավ, շաբաթ) — no new
  duplicates introduced by this run's 10 words.
- No `en` duplicates within any touched category (numbers/clothes/family/body/time).
- `git diff --stat` on the word commit is exactly **10 insertions / 0 deletions** across
  5 files, no existing entry touched.
- `npx tsc --noEmit` — **exit 0** (symlinked the Mac's `node_modules` into the scratch
  clone for this check only, per the documented workaround; removed the symlink
  immediately after, before running `gen-audio.sh`).

Process: run done in a scratch clone at `/tmp/lezu-work` on `content/wordbank-additions`;
Timur's checkout at `~/learning-lezu` stays on `feat/free-mode` with its uncommitted
free-mode work untouched.

## 2026-09-23 — 10 words (colors, nature, home, travel, animals)

Bank: 803 → **813**. Categories chosen as the five thinnest lists on the branch
(colors 54, nature 61, home 62, travel 62, animals 62).

| category | id | hy | translit | en | ru |
|---|---|---|---|---|---|
| colors | colors-55 | փայլուն | paylun | shiny | блестящий |
| colors | colors-56 | աղոտ | aghot | dull (dim) | тусклый |
| nature | nature-62 | հրաբուխ | hrabukh | volcano | вулкан |
| nature | nature-63 | ծովափ | tsovap | coast / seashore | побережье |
| home | home-63 | անջատիչ | anjatich | light switch | выключатель |
| home | home-64 | վարդակ | vardak | electrical outlet | розетка |
| travel | travel-63 | հեռավորություն | heravorutyun | distance | расстояние |
| travel | travel-64 | ցուցանակ | tsutsanak | sign (signboard) | вывеска |
| animals | animals-63 | գառ | gar | lamb | ягнёнок |
| animals | animals-64 | ձագ | dzag | cub / baby animal | детёныш |

Verification: `tsc --noEmit` clean (node_modules symlinked from the Mac's checkout, then removed
before gen-audio). All 10 transliterations independently re-derived from `hy` by the orchestrator
and matched. Bank-wide grep for each `hy` string returns exactly 1 hit; no en/ru near-duplicates.
Diff is exactly 10 insertions / 0 deletions across 5 files.

### Notes on the choices

- **ծովափ "coast/seashore"** was chosen after the subagent caught that its first candidate ափ
  collides with body-42 "palm (of hand)". ծովափ is also distinct from travel-28 լողափ "beach".
- **անջատիչ / վարդակ** pair as the two everyday electrical fixtures the home category lacked,
  matching the register of the existing refrigerator/iron/vacuum entries.
- **գառ "lamb"** vs **ձագ "cub / baby animal"** are adjacent but distinct: one species-specific,
  one the generic umbrella term. Neither was in the bank.
- Substring false positives noted and dismissed: կանգառ "bus stop" (travel-6) contains գառ;
  դեղձագույն "peach" (colors-54) contains ձագ.

### Audio

`gen-audio.sh` printed `Map covers 813 words; synthesized 10 new clips`. `src/audioMap.ts` diff is
exactly 10 insertions / 0 deletions matching the new ids; 10 new `assets/audio/*.m4a`, 0 modified
existing clips; ffprobe on `travel-63` → aac / LC / 22050 Hz / mono.

Timur's working tree remains untouched on `feat/free-mode`; work done in a scratch clone and
pushed to `content/wordbank-additions`.

## 2026-09-24 — 10 words (verbs, numbers, body, family)

Bank before: **813** words. Bank after: **823**.

Categories chosen: colors (56, thinnest) was skipped — five consecutive prior runs
(09-10, 09-12, 09-18, 09-20, 09-22) had already independently concluded it's exhausted
of non-obscure beginner hues, and no new gap was found this run either. Instead went to
categories with clear, concrete gaps rather than mechanically topping up the smallest
counts: verbs (63, five very common everyday verbs were simply missing — arrive, enter,
fall, smile, feel), numbers (59, added quantity/amount and equal rather than padding the
ordinal series past 13th, since Armenian dates normally use cardinals), body (63, filled
the one remaining clean gap — sole of foot, completing the palm/sole parallel), family
(63, filled the two missing reciprocal nephew/niece terms — sister's-son and
brother's-daughter — completing a pattern the bank had already started).

| Category | id | hy | translit | en | ru |
|---|---|---|---|---|---|
| verbs | verbs-64 | հասնել | hasnel | to arrive | прибывать |
| verbs | verbs-65 | մտնել | mtnel | to enter | входить |
| verbs | verbs-66 | ընկնել | ənknel | to fall | падать |
| verbs | verbs-67 | ժպտալ | zhptal | to smile | улыбаться |
| verbs | verbs-68 | զգալ | zgal | to feel | чувствовать |
| numbers | numbers-60 | քանակ | kanak | quantity / amount | количество |
| numbers | numbers-61 | հավասար | havasar | equal | равный |
| body | body-64 | ներբան | nerban | sole (of foot) | подошва |
| family | family-64 | քրոջ որդի | kroj vordi | nephew (sister's son) | племянник (сын сестры) |
| family | family-65 | եղբոր աղջիկ | yeghbor aghjik | niece (brother's daughter) | племянница (дочь брата) |

### Verification (orchestrator, independent of the generating subagent)

Re-implemented the transliteration scheme from scratch in a standalone script (not read
off the entries) and derived all 10 new translits independently — all 10 match exactly,
including the tricky word-initial ո/ե handling in the two multi-word family entries
(`քրոջ որդի` → "kroj vordi": ո is non-initial in word 1 so "o", initial in word 2 so
"vo"; `եղբոր աղջիկ` → "yeghbor aghjik": ե initial → "ye") and the ը-always-ə rule in
`ընկնել` → "ənknel". All 823 `hy` fields (813 existing + 10 new) checked against
`^[Ա-֏]+( [Ա-֏]+)*$` — 0 failures. Bank-wide `hy` duplicate scan: still only the three
known-legit homographs (ձուկ, հավ, շաբաթ) — no new duplicates introduced. Word commit
diff is exactly 10 insertions / 0 deletions across 4 files (body.ts, family.ts,
numbers.ts, verbs.ts), no existing entry touched. `npx tsc --noEmit` — exit 0 (Mac's
`node_modules` symlinked in for the check only, removed immediately after, before audio
generation ran).

`family-64`/`family-65` reuse `որդի` ("son", family-8) and `աղջիկ` ("girl/daughter",
family-23) as substrings — intentional, mirroring the bank's own existing compositional
pattern already used by family-54 (`քրոջ աղջիկ`, "niece via sister"), not a collision.

### Audio

`gen-audio.sh` printed `Map covers 823 words; synthesized 10 new clips` — exact match to
the 10 new words. `src/audioMap.ts` diff is exactly 10 insertions / 0 deletions matching
the 10 new ids; 10 new `assets/audio/*.m4a` files added, 0 modified existing clips.
ffprobe on all 10 new clips (not just a sample) confirmed aac / LC / 22050 Hz / mono for
every one. `/tmp/espeak` survived from an earlier run today so `setup-espeak-linux.sh`
short-circuited instantly.

Commits: `00536dd` (words), `60a1955` (audio). Timur's working tree remains untouched on
`feat/free-mode`; all work was done in a scratch clone (`$HOME/wordbank-scratch`) on
`content/wordbank-additions`.

## 2026-09-26 — 10 words (colors, numbers, clothes, nature, food)

Bank before: **823** words. Bank after: **833**.

Categories chosen: the five thinnest on the branch (colors 56, numbers 61, clothes 63,
nature 63, food 63), 3/2/2/2/1 distribution thinnest-first.

| Category | id | hy | translit | en | ru |
|---|---|---|---|---|---|
| colors | colors-57 | մատիտ | matit | pencil | карандаш |
| colors | colors-58 | ջնջելու ռետին | jnjelu retin | eraser | ластик |
| colors | colors-59 | ֆլոմաստեր | flomaster | marker (felt-tip pen) | фломастер |
| numbers | numbers-62 | գումարած | gumarats | plus (math) | плюс |
| numbers | numbers-63 | հանած | hanats | minus (math) | минус |
| clothes | clothes-64 | լեգինս | legins | leggings | леггинсы |
| clothes | clothes-65 | փողկապ թիթեռնիկ | poghkap titernik | bow tie | галстук-бабочка |
| nature | nature-64 | խոնավություն | khonavutyun | humidity | влажность |
| nature | nature-65 | փոշի | poshi | dust | пыль |
| food | food-64 | մակարոն | makaron | pasta / macaroni | макароны |

### Notes on the choices

- **Colors** is repeatedly flagged in this log as saturated on basic hues, so rather than
  add another shade-name compound this run went sideways into the category's existing
  art/drawing-supplies subgroup (paint, to paint, to draw, drawing, brush) with **pencil**
  and **eraser** — both plain, unambiguous, top-frequency nouns, not compounds. For the
  eraser, used the fuller **ջնջելու ռետին** ("erasing rubber") rather than bare "ռետին"
  alone, since hy.wikipedia.org titles the general-rubber-material article "Ռետին" but
  the school-eraser article specifically "Ջնջելու ռետին" — the bare word risks reading
  as "(rubber) material" rather than the school object. **ֆլոմաստեր** (marker/felt-tip
  pen, a standard Russian-pattern loanword, confirmed as a real retail product category
  at a school-supplies store) fills the third slot as another drawing-supply noun rather
  than a fourth risky shade compound.
- **A `burgundy`/`maroon` candidate (colors) was considered and dropped** — this exact
  word was already tried and rejected twice before (2026-09-21, re-confirmed 2026-09-22)
  for colliding semantically with `colors-39` "dark red" (մուգ կարմիր); no reason to
  re-litigate it.
- **`clothes-64/65` avoid the standing `raincoat` trap.** անձրևազգեստ was tried, then
  rejected outright, in at least two prior runs (documented in this log under 2026-09-13-
  ish and again 2026-09-20/21) because a prior subagent admitted it had *coined* the word
  by analogy with գիշերազգեստ/լողազգեստ/համազգեստ rather than recalling an attested one,
  and the real word (անձրևանոց) collides with clothes-33 "umbrella" (հովանոց). This run
  did not attempt raincoat again. Instead: **լեգինս** (leggings) is a plain, unambiguous
  Russian-pattern loanword (its own Armenian Wikipedia article is titled "Լեգինս") and
  distinct from clothes-62 "tights/pantyhose" (կոլգոտկա — thin hosiery vs. leggings worn
  as pants). **bow tie** uses the full attested compound **փողկապ թիթեռնիկ** — hy.wikipedia.org's
  article on the garment is titled "Փողկապ-թիթեռնիկ" (a barshop.am product listing confirms
  the same phrase in commercial use) — rather than bare "թիթեռնիկ" alone, to avoid the
  same kind of self-coined-compound risk as the raincoat precedent. It reuses `clothes-23`
  "tie" (փողկապ, translit "poghkap") as its first word, which is the attested compound's
  own first word, not a bank-internal analogy.
- **nature-64/65**: **humidity** (խոնավություն) and **dust** (փոշի) are everyday,
  non-obscure weather/environment nouns absent from the category (which already has
  storm, fog, drought, climate, temperature but no humidity; and sand/soil/mud but no
  dust). Checked against travel-27 "sea" (ծով) and travel-57..60 (compass directions),
  both already present in travel, not re-added.
- **food-64**: **pasta / macaroni** (մակարոն) — a top-frequency everyday staple food
  with no existing entry; standard borrowed word, unambiguous.
- **numbers-62/63**: **plus** (գումարած) / **minus** (հանած) are the standard Armenian
  school arithmetic-operator terms ("5 գումարած 3 հավասար է 8"), pairing naturally with
  the already-present `numbers-61` "equal" (հավասար) to complete basic arithmetic
  vocabulary, rather than continuing the ordinal series past 13th (a pattern this log's
  2026-09-24 entry already noted should stop, since Armenian dates use cardinals).

### Verification

Independently reimplemented the transliteration scheme in a fresh Python script and ran
it over the full **833-entry bank after the edit: 833/833 match** (0 mismatches, both
documented exceptions — ով/ովքեր → "ov"/"ovker" and auxiliary եմ → "em" — still the only
overrides in play), including all 10 new entries and the two new multi-word entries
(colors-58 "ջնջելու ռետին", clothes-65 "փողկապ թիթեռնիկ").

- All 833 `hy` fields checked against `^[Ա-֏]+( [Ա-֏]+)*$` — 0 failures.
- Bank-wide `hy` duplicate scan: still only the three known-legit homographs (ձուկ, հավ,
  շաբաթ) — no new duplicates introduced by this run's 10 words.
- No `en` duplicates introduced within any touched category.
- Each of the 10 new `hy` strings and each new `en` gloss greped bank-wide (13 data files
  + this log): exactly one hit each (its own new entry).
- `git diff --stat` on the word commit is exactly **10 insertions / 0 deletions** across
  5 files, no existing entry touched.
- `npx tsc --noEmit` — exit 0 (Mac's `node_modules` symlinked into the scratch clone for
  this check only, removed immediately after, before `gen-audio.sh` ran).
- Three uncertain Armenian words (bow-tie compound, eraser register, leggings, marker)
  were checked against live web sources (Armenian Wikipedia article titles and a retail
  product listing) rather than accepted on pattern-plausibility alone, per this log's own
  standing rule from the raincoat incident ("if a subagent says it constructed a word
  rather than recalled one, reject it").

Process: run done in a scratch clone (`~/scratch-lezu`) on `content/wordbank-additions`;
Timur's checkout at `~/mnt/learning-lezu` stays on `feat/free-mode`, untouched.

## 2026-09-29 — 10 words (colors, numbers, animals, body, essentials, home, time, travel)

Bank before: **833** words. Bank after: **843**.

Categories chosen: the thinnest on the branch (colors 60, numbers 64, then animals, body,
essentials, home, time, travel at 65 each), 2/2/1/1/1/1/1/1 distribution thinnest-first.

| Category | id | hy | translit | en | ru |
|---|---|---|---|---|---|
| colors | colors-60 | նկարիչ | nkarich | artist | художник |
| colors | colors-61 | կավիճ | kavich | chalk | мел |
| numbers | numbers-64 | միլիարդ | miliard | billion | миллиард |
| numbers | numbers-65 | բաժանել | bazhanel | to divide | делить |
| animals | animals-65 | կոկորդիլոս | kokordilos | crocodile | крокодил |
| body | body-65 | շունչ | shunch | breath | дыхание |
| essentials | essentials-65 | գուցե | gutse | maybe | может быть |
| home | home-65 | ջեռոց | jerots | oven | духовка |
| time | time-65 | շուտով | shutov | soon | скоро |
| travel | travel-65 | թունել | tunel | tunnel | туннель |

### Notes on the choices
- `thumb` (բութ մատ) was again avoided per the standing rejection (collides with body
  մատ "finger"); `breath` (շունչ) used for body instead.
- `burgundy`/`raincoat`/`toe` etc. not attempted (standing rejections).
- All ten are common standard Eastern Armenian words; none coined by pattern.

### Verification
- Bank-wide `hy` duplicate scan: only the three known homographs (ձուկ, հավ, շաբաթ).
- All `hy` fields match `^[Ա-֏]+( [Ա-֏]+)*$`; translits of the 10 new entries re-derived
  mechanically and matched 10/10.
- Each new `hy` and `en` grepped across src/data and this log beforehand: no prior hits.
- `npx tsc --noEmit` — exit 0 (Mac node_modules symlinked for the check only, removed
  before gen-audio.sh).

---

## 2026-09-29 (second run) — 10 words (food, animals, body, clothes, home, essentials, nature, time, travel)

Bank before: **843** words. Bank after: **853**.

Categories chosen: food (64, thinnest non-saturated category; 2 words) then eight categories
at 65 (1 each). colors (61) skipped as saturated and numbers/family skipped: family already
has all aunt/uncle/nephew/niece terms (a first-choice pair, մորաքույր/քեռի, was dropped on
discovery that family-16/18 already hold them).

| Category | id | hy | translit | en | ru |
|---|---|---|---|---|---|
| food | food-65 | նուշ | nush | almond | миндаль |
| food | food-66 | ձիթապտուղ | dzitaptugh | olive | оливка |
| animals | animals-66 | պոչ | poch | tail | хвост |
| body | body-66 | նյարդ | nyard | nerve | нерв |
| clothes | clothes-66 | ասեղ | asegh | needle | игла |
| home | home-66 | մկրատ | mkrat | scissors | ножницы |
| essentials | essentials-66 | որովհետև | vorovhetev | because | потому что |
| nature | nature-66 | ծուխ | tsukh | smoke | дым |
| time | time-66 | տարիք | tarik | age | возраст |
| travel | travel-66 | մուտք | mutk | entrance | вход |

### Verification
- Independent Python validator over the full **853-entry bank: 0 problems** (id sequences
  per category, `hy` matches `^[Ա-֏]+( [Ա-֏]+)*$`, no uppercase/whitespace anomalies, both
  glosses non-empty, translit re-derived from `hy` and diffed: 853/853 match with only the
  documented exceptions). Bank-wide duplicate `hy`: only the three known homographs
  (ձուկ, հավ, շաբաթ).
- Each new `hy` and `en` checked against every entry of all 13 data files (including
  double-quoted entries) and this log beforehand: no prior hits (`olive` appears only as
  colors-34 "olive (color)", a different word).
- `npx tsc --noEmit` — exit 0 (Mac node_modules symlinked for the check only, removed before
  gen-audio.sh).
- All ten are standard everyday Eastern Armenian words recalled, not constructed; none is a
  standing rejection (toe, thumb, burgundy, raincoat, etc. not attempted).
- Note: որովհետև is written in reformed orthography (-և); translit "vorovhetev" (և after
  consonant → "ev").

---

## 2026-09-30 — 10 words (numbers, family, clothes, food, body, time, travel, animals)

Bank before: **853** words. Bank after: **863**.

Categories chosen: the thinnest by count were colors (61, skipped again as saturated per the
standing note), then numbers and family (65 each, 2 words each), then clothes, food, body,
time, travel and animals at 66 (1 each). nature, home and essentials were skipped (hit on
2026-09-29); verbs (68) is the largest and was not touched.

| Category | id | hy | translit | en | ru |
|---|---|---|---|---|---|
| numbers | numbers-66 | բոլոր | bolor | all | все |
| numbers | numbers-67 | ամբողջ | amboghj | whole | весь; целый |
| family | family-66 | պարոն | paron | Mr. / sir | господин |
| family | family-67 | տիկին | tikin | Mrs. / madam | госпожа |
| clothes | clothes-67 | գլխաշոր | glkhashor | headscarf | головной платок |
| food | food-67 | նախաճաշ | nakhachash | breakfast | завтрак |
| body | body-67 | ցավ | tsav | pain | боль |
| time | time-67 | հաճախ | hachakh | often | часто |
| travel | travel-67 | նավակ | navak | boat | лодка |
| animals | animals-67 | բույն | buyn | nest | гнездо |

### Notes on the choices
- All ten are common standard Eastern Armenian words in reformed orthography, recalled, not
  constructed. Standing rejections (toe, thumb, burgundy, raincoat, backpack, etc.) not attempted.
- բոլոր/ամբողջ are quantity words placed in numbers next to ավելի/պակաս/քանակ.
- `travel` boat: նավակ is distinct from travel-26 նավ "ship" (the substring also occurs only
  inside օդանավակայան).
- Sir/Mr. and madam/Mrs. are the everyday address forms; ordinary glosses kept as slash pairs
  like other bank entries (e.g. "he / she").
- ընթրիք "dinner" was considered to pair with նախաճաշ but skipped to keep food at one entry.

### Verification
- Independent Python validator over the full **863-entry bank: 0 problems** (ids sequential
  per category, `hy` matches `^[Ա-֏]+( [Ա-֏]+)*$`, glosses non-empty, translit re-derived from
  `hy` and diffed: 863/863 match with only the two documented exceptions, essentials-11 and
  essentials-18). Bank-wide duplicate `hy`: only the three known homographs (ձուկ, հավ, շաբաթ);
  no `en` duplicates within any category.
- Each new `hy` and `en` grepped across src/data and this log beforehand: no prior hits.
- `npx tsc --noEmit` — exit 0 (node_modules symlinked for the check only, removed before
  gen-audio.sh).

### Audio
`gen-audio.sh` (run on Timur's device VM, Linux aarch64, espeak-ng 1.52.0 already at /tmp/espeak)
printed `Map covers 863 words; synthesized 10 new clips`. `src/audioMap.ts` diff is exactly 10
insertions / 0 deletions for the 10 new ids; 10 new `assets/audio/*.m4a`, 0 modified existing
clips. ffprobe on all 10 new clips: aac / LC / 22050 Hz / mono.

---

## 2026-10-01 — 10 words (colors, essentials, home, nature, animals, body)

Bank before: **863** words. Bank after: **873**.

| Category | id | hy | translit | en | ru |
|---|---|---|---|---|---|
| colors | colors-62 | գրիչ | grich | pen | ручка |
| colors | colors-63 | թանաք | tanak | ink | чернила |
| essentials | essentials-67 | դանդաղ | dandagh | slow | медленный |
| essentials | essentials-68 | ուրիշ | urish | other / another | другой |
| home | home-67 | կողպեք | koghpek | lock | замок |
| home | home-68 | սանր | sanr | comb | расчёска |
| nature | nature-67 | ճահիճ | chahich | swamp | болото |
| nature | nature-68 | ձոր | dzor | gorge / ravine | ущелье |
| animals | animals-68 | կենգուրու | kenguru | kangaroo | кенгуру |
| body | body-68 | թուք | tuk | saliva | слюна |

### Notes on the choices
- All ten are common standard Eastern Armenian words in reformed orthography, each grepped across src/data and this log beforehand with no prior hits (by hy and by English meaning). Chosen for the thinnest categories: colors x2, essentials x2, home x2, nature x2, animals x1, body x1.
- colors gets drawing/writing supplies (pen, ink) alongside pencil/marker/chalk; ձոր is the everyday word for a gorge/ravine (cf. Vayots Dzor); ուրիշ covers both "other" and "another".

---

## 2026-10-03 — 10 words (essentials, numbers, colors, food, verbs, travel, animals)

| Category | id | hy | en |
|---|---|---|---|
| essentials | essentials-69 | ճիշտ | correct / right |
| essentials | essentials-70 | մաքուր | clean |
| numbers | numbers-68 | մեկուկես | one and a half |
| numbers | numbers-69 | ընդամենը | in total / altogether |
| colors | colors-64 | թուղթ | paper |
| food | food-68 | ձվածեղ | omelette |
| food | food-69 | կաթնաշոռ | cottage cheese |
| verbs | verbs-69 | գողանալ | to steal |
| travel | travel-68 | արժույթ | currency |
| animals | animals-69 | թաթ | paw |

---

## 2026-10-04 — 10 words (colors, clothes, time, family, travel, nature, home)

Bank before: **883** words. Bank after: **893**.

| Category | id | hy | translit | en | ru |
|---|---|---|---|---|---|
| colors | colors-65 | քանոն | kanon | ruler | линейка |
| clothes | clothes-68 | թել | tel | thread | нитка |
| clothes | clothes-69 | ժապավեն | zhapaven | ribbon | лента |
| time | time-68 | վաղուց | vaghuts | long ago | давно |
| time | time-69 | հանկարծ | hankarts | suddenly | вдруг |
| family | family-68 | նվեր | nver | gift | подарок |
| travel | travel-69 | ամրոց | amrots | fortress / castle | крепость |
| nature | nature-69 | կայծ | kayts | spark | искра |
| home | home-69 | շիշ | shish | bottle | бутылка |
| home | home-70 | մուրճ | murch | hammer | молоток |

### Notes on the choices
- All ten are common standard Eastern Armenian words in reformed orthography, each grepped across src/data and this log beforehand (by hy and by English meaning) with no prior hits. Spread over the thinnest categories (counts before: colors 64, clothes 67, time 67, family 67, travel 68, nature 68, home 68); at most two per category.
- Several first-pass candidates were dropped because they were already in the bank (e.g. ծունկ, հոնք, վերմակ, լողափ, ծով, քարտեզ), so each pick was re-checked against the whole bank.
- քանոն joins the school/drawing supplies already in colors (pencil, pen, eraser, chalk); վաղուց is "long ago / for a long time"; ամրոց covers both "fortress" and "castle".

---

## 2026-10-05 — 10 words (colors, body, family, animals, nature)

Bank before: **893** words. Bank after: **903**.

| Category | id | hy | translit | en | ru |
|---|---|---|---|---|---|
| colors | colors-66 | տետր | tetr | notebook | тетрадь |
| colors | colors-67 | սոսինձ | sosindz | glue | клей |
| body | body-69 | վերք | verk | wound | рана |
| body | body-70 | սպի | spi | scar | шрам |
| family | family-69 | նորածին | noratsin | newborn | новорождённый |
| family | family-70 | երիտասարդ | yeritasard | young person / youth | молодой человек |
| animals | animals-70 | փետուր | petur | feather | перо |
| animals | animals-71 | կտուց | ktuts | beak | клюв |
| nature | nature-70 | մամուռ | mamur | moss | мох |
| nature | nature-71 | թուփ | tup | bush | куст |

### Notes on the choices
- Each hy string and its English meaning/synonyms was grepped across src/data and this log beforehand with no prior hits (except the unrelated substring in սպիտակ for սպի). Max two per category.
- Dropped as already present or previously rejected: քեռի/մորաքույր/հորաքույր/հորեղբայր (family-16..19), nephew/niece terms, thumb (standing rejection), toe/foot (reuse մատ/ոտք).
- տետր/սոսինձ extend the school/art supplies already in colors; family is thin on life-stage words (newborn, youth); nature and animals get a plant and a body-part word each.
- Not verified: no tsc run, no audio built, nothing committed.

## 2026-10-06 — 10 words (colors, numbers, clothes, food, time, travel, verbs)

Bank before: **903** words. Bank after: **913**.

| Category | id | hy | translit | en | ru |
|---|---|---|---|---|---|
| colors | colors-68 | գիրք | girk | book | книга |
| numbers | numbers-70 | կոտորակ | kotorak | fraction | дробь |
| numbers | numbers-71 | յուրաքանչյուր | yurakanchyur | each / every one | каждый |
| clothes | clothes-70 | դերձակ | derdzak | tailor | портной |
| food | food-70 | ընթրիք | əntrik | dinner | ужин |
| food | food-71 | դդում | ddum | pumpkin | тыква |
| time | time-70 | սովորաբար | sovorabar | usually | обычно |
| travel | travel-70 | հասցե | hastse | address | адрес |
| verbs | verbs-70 | մնալ | mnal | to stay / remain | оставаться |
| verbs | verbs-71 | հագնել | hagnel | to put on (clothes) | надевать |

### Notes on the choices
- Thinnest categories before the run: colors 67, then numbers/clothes/food/time/travel/verbs at 69 each; max two per category. Each hy and its English synonyms were grepped across src/data and this log beforehand with no prior hits; the only log hit was ընթրիք "dinner", which the 2026-09-30 run had deliberately skipped (not rejected as wrong) to keep food at one entry.
- գիրք extends the school/stationery group already in colors (notebook, pen, paper); ընթրիք completes the meal set with նախաճաշ; հագնել pairs with the clothes category (imperfective надевать per convention; also covers "to wear").
- Translit derived mechanically by script from hy and diffed against the hand version; the full bank re-derives with only the two documented exceptions (խնդրում եմ, ով).
- Not verified here: nothing beyond tsc and the scripted checks listed in the run report.

## 2026-10-07 — 10 words (colors, body, essentials, home, time, travel)

Bank before: **913** words. Bank after: **923**.

| Category | id | hy | translit | en | ru |
|---|---|---|---|---|---|
| colors | colors-69 | դպրոց | dprots | school | школа |
| colors | colors-70 | դաս | das | lesson | урок |
| body | body-71 | առողջություն | aroghjutyun | health | здоровье |
| essentials | essentials-71 | նույն | nuyn | same | одинаковый / тот же |
| essentials | essentials-72 | միասին | miasin | together | вместе |
| home | home-71 | մեխ | mekh | nail (hardware) | гвоздь |
| home | home-72 | ապակի | apaki | glass (material) | стекло |
| time | time-71 | սկիզբ | skizb | beginning / start | начало |
| time | time-72 | վերջ | verj | end | конец |
| travel | travel-71 | ելք | yelk | exit | выход |

### Notes on the choices
- Counts before: colors 68, then body/clothes/essentials/family/home/time/travel at 70; max two per category. clothes and family were skipped because no candidate was both certain and not already covered (mask, cap, backpack, raincoat and the kinship terms are rejected or present).
- Each hy and its English/Russian meaning was grepped across src/data and this log beforehand; the only hits were substrings of unrelated words (դաս in դաստակ, վերջ in վերջին/վերջերս, ելք in արևելք, զույգ = numbers-39 pair, unrelated) — none are the same word. Standing rejections (toe, thumb, burgundy, raincoat, backpack) not attempted.
- դպրոց/դաս extend the school/stationery group already in colors. "nail (hardware)" and "glass (material)" are glossed to disambiguate from body-18 nail and the drinking-glass/cup senses. վերջ complements the existing verbs-41 "to begin" and numbers-47 վերջին "last".
- Translit derived by script from hy; independent re-derivation over the whole bank matches except the two known exceptions (ով, and pre-existing family-64 քրոջ որդի, whose mid-phrase ո is "vo" in the stored value).
- tsc --noEmit clean; hy Unicode check clean; only the three known homograph duplicates (ձուկ, հավ, շաբաթ) remain.

## 2026-10-08 — 10 words (animals, nature, verbs, clothes, food, essentials)

Bank before: **923** words. Bank after: **933**.

| Category | id | hy | translit | en | ru |
|---|---|---|---|---|---|
| animals | animals-72 | կատվիկ | katvik | kitten | котёнок |
| animals | animals-73 | կարիճ | karich | scorpion | скорпион |
| nature | nature-72 | վարդ | vard | rose | роза |
| nature | nature-73 | կաղնի | kaghni | oak | дуб |
| verbs | verbs-72 | պառկել | parkel | to lie down | лежать / ложиться |
| verbs | verbs-73 | վերադառնալ | veradarnal | to return | возвращаться |
| clothes | clothes-71 | վերնազգեստ | vernazgest | outerwear | верхняя одежда |
| food | food-72 | ճաշ | chash | lunch / meal | обед |
| food | food-73 | կոնֆետ | konfet | candy | конфета |
| essentials | essentials-73 | ծանր | tsanr | heavy | тяжёлый |

### Notes on the choices
- Counts before: clothes/colors/family 71, then the rest at 72-73; categories used on 2026-10-07 avoided (animals and nature not used since 10-05; verbs, clothes and food last used 10-06). Max two per category.
- Each hy and English gloss was grepped across src/data and this log beforehand. Dropped as already present: all four aunt/uncle terms and the in-law terms (family is saturated), ծով (travel-27), ժամացույց, պայուսակ, ճակատ, սրբիչ. վարդ appears only as a substring of վարդագույն/վարդակ (different words).
- ճաշ is glossed "lunch / meal" (completes the meal set with նախաճաշ and ընթրիք); ծանր is glossed "heavy" (also "difficult" in some uses).
- Translit derived by script from hy; whole-bank re-derivation matches except the two documented exceptions (խնդրում եմ, ով).

## 2026-10-09 — 10 words (colors, numbers, travel, time, essentials, body, home)

Bank before: **933** words. Bank after: **943**.

| Category | id | hy | translit | en | ru |
|---|---|---|---|---|---|
| colors | colors-71 | գծավոր | gtsavor | striped | полосатый |
| numbers | numbers-72 | գումարել | gumarel | to add (math) | складывать |
| numbers | numbers-73 | բազմապատկել | bazmapatkel | to multiply | умножать |
| travel | travel-72 | մայթ | mayt | sidewalk | тротуар |
| travel | travel-73 | մայրուղի | mayrughi | highway | шоссе |
| time | time-73 | հունվար | hunvar | January | январь |
| time | time-74 | փետրվար | petrvar | February | февраль |
| essentials | essentials-74 | լայն | layn | wide | широкий |
| body | body-72 | քթանցք | ktantsk | nostril | ноздря |
| home | home-73 | սփռոց | sprots | tablecloth | скатерть |

### Notes on the choices
- family was skipped (saturated: uncle/aunt/in-law terms and thumb/toe already present).

---

## 2026-10-10 — 10 words (family, colors, clothes, body, animals, home)

Categories chosen: the thinnest by count (family 71, colors/clothes 72, body 73, then animals, home).

| Category | id | hy | translit | en | ru |
|---|---|---|---|---|---|
| family | family-71 | խորթ որդի | khort vordi | stepson | пасынок |
| family | family-72 | խորթ դուստր | khort dustr | stepdaughter | падчерица |
| colors | colors-72 | բաց դեղին | bats deghin | light yellow | светло-жёлтый |
| colors | colors-73 | սև ու սպիտակ | sev u spitak | black and white | чёрно-белый |
| clothes | clothes-72 | կարել | karel | to sew | шить |
| clothes | clothes-73 | հարսանեկան զգեստ | harsanekan zgest | wedding dress | свадебное платье |
| body | body-73 | հոդ | hod | joint | сустав |
| body | body-74 | աղիք | aghik | intestine | кишечник |
| animals | animals-74 | արագիլ | aragil | stork | аист |
| home | home-74 | հյուրասենյակ | hyurasenyak | living room | гостиная |

**Bank total after this run: 953 words.** tsc clean; all translits re-derived by orchestrator (only the 2 documented exceptions differ); ids sequential; no new duplicate `hy`.

## 2026-10-11

| Category | id | hy | translit | en | ru |
|---|---|---|---|---|---|
| essentials | essentials-75 | ուժեղ | uzhegh | strong | сильный |
| essentials | essentials-76 | թույլ | tuyl | weak | слабый |
| food | food-74 | խմոր | khmor | dough | тесто |
| home | home-75 | ծխնելույզ | tskhneluyz | chimney | дымоход |
| time | time-75 | մարտ | mart | March | март |
| time | time-76 | ապրիլ | april | April | апрель |
| travel | travel-74 | ձախ | dzakh | left (direction) | левый / налево |
| travel | travel-75 | աջ | aj | right (direction) | правый / направо |
| verbs | verbs-74 | հրել | hrel | to push | толкать |
| verbs | verbs-75 | քաշել | kashel | to pull | тянуть |

- Family: nothing added — every standard family term tried was already in the bank. `time-75/76` continue the months series (January/February already present). `travel-75` glossed "right (direction)" to avoid clashing with essentials-69 "correct / right".

## 2026-10-12

| Category | id | hy | translit | en | ru |
|---|---|---|---|---|---|
| nature | nature-74 | սոճի | sochi | pine | сосна |
| nature | nature-75 | արևածաղիկ | arevatsaghik | sunflower | подсолнух |
| numbers | numbers-74 | տասնչորսերորդ | tasnchorserord | fourteenth | четырнадцатый |
| numbers | numbers-75 | քսաներորդ | ksanerord | twentieth | двадцатый |
| clothes | clothes-74 | մուշտակ | mushtak | fur coat | шуба |
| clothes | clothes-75 | հանել | hanel | to take off (clothes) | снимать (одежду) |
| colors | colors-74 | ուսուցիչ | usutsich | teacher | учитель |
| colors | colors-75 | աշակերտ | ashakert | pupil (school) | ученик |
| body | body-75 | հազ | haz | cough | кашель |
| body | body-76 | գլխացավ | glkhatsav | headache | головная боль |

- Categories: nature, numbers, clothes, colors, body (thinnest lists, 2 each; family skipped as saturated, and մարդ deliberately not re-added per family-48 note). numbers continue the ordinals series; colors takes school vocabulary (teacher/pupil) alongside existing lesson/school entries.

**Bank total after this run: 973 words.**

## 2026-10-13

| Category | id | hy | translit | en | ru |
|---|---|---|---|---|---|
| animals | animals-75 | ջայլամ | jaylam | ostrich | страус |
| animals | animals-76 | ճուտ | chut | chick | цыплёнок |
| food | food-75 | թուզ | tuz | fig | инжир |
| food | food-76 | կարկանդակ | karkandak | pie | пирог |
| home | home-76 | գզրոց | gzrots | drawer | ящик |
| home | home-77 | դարպաս | darpas | gate | ворота |
| verbs | verbs-76 | կոտրել | kotrel | to break | ломать |
| verbs | verbs-77 | ընտրել | əntrel | to choose | выбирать |
| travel | travel-76 | հուշանվեր | hushanver | souvenir | сувенир |
| essentials | essentials-77 | թեթև | tetev | light (not heavy) | лёгкий |

- Categories: animals, food, home, verbs, travel, essentials (thinnest; family skipped as saturated). `թեթև` glossed "light (not heavy)" to avoid clashing with light-colour entries and home-23 լույս.
- Verified: tsc clean (Mac node_modules symlinked, removed before audio); translits re-derived (only the 2 documented exceptions differ); ids contiguous; no new duplicate `hy`.

**Bank total after this run: 983 words.**

## 2026-10-14 — 10 words (family, clothes, colors, nature, numbers)

| Category | id | hy | translit | en | ru |
|---|---|---|---|---|---|
| family | family-73 | ընտանիքի անդամ | əntaniki andam | family member | член семьи |
| family | family-74 | ամուսիններ | amusinner | spouses (married couple) | супруги |
| clothes | clothes-76 | կոճկել | kochkel | to button up | застёгивать (пуговицы) |
| clothes | clothes-77 | նորաձևություն | noradzevutyun | fashion | мода |
| colors | colors-76 | գրատախտակ | gratakhtak | blackboard | классная доска |
| colors | colors-77 | ուսանող | usanogh | student (university) | студент |
| nature | nature-76 | լճակ | lchak | pond | пруд |
| nature | nature-77 | փուշ | push | thorn | шип |
| numbers | numbers-76 | տասնհինգերորդ | tasnhingerord | fifteenth | пятнадцатый |
| numbers | numbers-77 | երկու հարյուր | yerku haryur | two hundred | двести |

- Categories: family (72, shortest), then clothes, colors, nature, numbers (75 each) — two each. Family took two compound/plural forms (ընտանիքի անդամ, ամուսիններ) since every single-word kinship term is already present.
- `ուսանող` glossed "student (university)" to stay distinct from colors-75 աշակերտ "pupil (school)"; `ամուսիններ` is the plural of ամուսին (family-20), glossed as a couple to teach the plural use. `գրատախտակ` continues the school vocabulary in colors. `երկու հարյուր` is a two-word entry reusing numbers-29 հարյուր (not a duplicate hy). `տասնհինգերորդ` continues the ordinals series (14th, 20th already present).
- Verified: tsc clean (npm ci in scratch clone, node_modules removed afterwards); translits re-derived from hy (only the 2 documented exceptions differ); ids contiguous; no new duplicate `hy`; every hy and gloss grepped across src/data and this log beforehand with no hits.

**Bank total after this run: 993 words.**

## 2026-10-15 — 10 words (family, animals, body, food, time, travel)

| Category | id | hy | translit | en | ru |
|---|---|---|---|---|---|
| family | family-75 | մանկություն | mankutyun | childhood | детство |
| animals | animals-77 | հորթ | hort | calf | телёнок |
| animals | animals-78 | առնետ | arnet | rat | крыса |
| body | body-77 | տեսողություն | tesoghutyun | eyesight | зрение |
| body | body-78 | կմախք | kmakhk | skeleton | скелет |
| food | food-77 | գարեջուր | garejur | beer | пиво |
| food | food-78 | թթվասեր | ttvaser | sour cream | сметана |
| time | time-77 | մայիս | mayis | May | май |
| time | time-78 | հունիս | hunis | June | июнь |
| travel | travel-77 | կայանատեղի | kayanateghi | parking (place) | парковка |

- Categories: the shortest lists (family 74, then animals/body/food/time/travel at 76). Months continue the series (stops at April before this run).
- Verified: tsc clean (Mac node_modules symlinked, removed before audio); translits independently re-derived (only the 2 documented exceptions differ); every hy pure U+0531–U+058F; ids contiguous; no new duplicate `hy`.

**Bank total after this run: 1003 words.**
