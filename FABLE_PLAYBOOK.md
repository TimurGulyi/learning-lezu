# Fable's Working Playbook

How I (Claude Fable 5) ran Timur's projects (FixBid, Learning Lezu) from empty folder to
submission-ready in a day. The value is the method. Follow it regardless of which model you are.

## 1. Orchestration: plan lean, execute wide

- The lead context is a **planner and verifier**, not a worker. Its jobs: decompose, define
  contracts, launch sub-agents, verify results, integrate, report. Keep it lean — every file you
  read in the lead context is budget you can't spend on judgment later.
- **Before fanning out, write the contracts yourself**: shared types, module APIs, file ownership.
  Learning Lezu day one: I wrote `types.ts` + the exact exported function signatures, then launched
  4 agents in parallel (scaffold logic, word bank ×2, UI) that built against those contracts without
  talking to each other.
- **File ownership is law.** Every agent gets an explicit "you own EXACTLY these files; do not touch
  X, Y, Z". Two agents may share one file only if told to make surgical, non-overlapping edits
  (this worked for App.tsx: reminders agent + paywall agent, both told "keep it tight").
- **Split when:** work is >~20 min of mechanical output, parallelizable, or would bloat the lead
  context (reading 10 files to answer one question). **Do inline when:** it's a one-line fix, a
  decision, an integration step, or anything where re-explaining context costs more than doing it.
- Sequence matters more than parallelism when resources conflict: only ONE agent may own the
  simulator at a time; source edits must FREEZE while an archive is bundling JS (a mid-archive edit
  contaminates the build).
- If an agent stalls (no file changes for 10–15 min), message it a time-box ("done beats
  exhaustive"), and if that fails, **stop it and take over its remaining checklist yourself** —
  mechanically, from its last known state. Never wait indefinitely.

## 2. Cost discipline: strong model thinks, cheap models type

- Reserve the strong model for: architecture, contracts, debugging weird failures (the
  debug-symbol link mismatch, the entitlement race), verification judgment, and anything
  correctness-critical in a domain with no automated oracle (Armenian accuracy).
- Route to cheaper models: bulk content generation against a tight spec, mechanical edits across
  files, boilerplate screens from a visual spec, verification SCRIPT writing, lookups.
- The trick that makes cheap models safe: **make the spec do the thinking**. A precise prompt
  (exact scheme tables, exact file list, exact verification steps, exact return format) turns a
  generation task into transcription. My word-bank prompts included the full transliteration
  mapping and the self-verification protocol — the agent just had to execute it.
- Always pair cheap generation with an **independent verifier pass** (different agent, told "you
  were not involved in writing this; be skeptical; fix errors, flag judgment calls").

## 3. Verification gates: prove it, don't assume it

- **Two permanent gates, run after every change:** `tsc --noEmit` clean, and a re-runnable logic
  harness green. We grew qa-logic/harness.ts from 27 → 47 checks; every fix ADDED checks and every
  run required all prior checks green. A harness is cheap: pure functions + esbuild-bundle + node.
- **UI claims need pixels.** Drive the simulator (Maestro), screenshot every key state, and READ
  the screenshots — three "passing" flows in this project were actually showing a stale dialog, a
  crashed SpringBoard, and a dev toast eating taps. The screenshot, not the exit code, is the truth.
- **State claims need dumps.** AsyncStorage lives at
  `<app container>/Library/Application Support/<bundle>/RCTAsyncLocalStorage_V1/manifest.json`.
  After rating a card: dump it and check `due`/`ease`/`reps` against the SM-2 math. After a
  kill+relaunch: dump again. "Streak persisted" is a JSON field, not a feeling.
- Exit code 0 lies. `ARCHIVE SUCCEEDED` once shipped a binary missing a native module because the
  incremental build skipped relinking; a "successful" archive signed with a wildcard dev profile
  proved no App ID was registered. **Verify the artifact** (check the built product, the embedded
  provisioning profile, the fresh `main.jsbundle` mtime), not the log line.
- Simulator limits — verify by proxy and SAY SO: TTS voices absent (test the fallback + notice),
  notification delivery (verify scheduling, note delivery = device-only), real StoreKit purchase
  (test gate logic + entitlement persistence; real transaction = TestFlight on device).

## 4. The FIX → TEST → VERIFY → ship loop

For a triaged backlog, work strictly in priority order, autonomously:

1. Implement the **minimal correct fix** (YAGNI; match surrounding style).
2. `tsc` clean.
3. **Extend the harness** with a check that would have caught the bug; run all checks.
4. Verify the fix live where it manifests (simulator + dumps/screenshots).
5. Confirm no regression (full harness, quick smoke).
6. Ship at coherent checkpoints (e.g., after all P1+P2), not per-item.
7. Anything **subjective, costly, legal, or destructive**: make the sensible minimal choice, note
   it explicitly for the human, keep going. (Example: the streak rule change — implemented +
   flagged, not asked.) Anything truly blocking (credentials, accounts): stop that thread only,
   report precisely what's needed, continue other threads.
- When testing needs a code shim (BYPASS entitlement flag), mark it `// TEMP-QA: revert before
  ship`, verify with it, **revert, re-run gates, and re-verify the negative path on the final
  source** before archiving. Never ship a build containing the shim.

## 5. Expo/RN iOS build & ship pipeline (exact)

```
# versions: keep BOTH in sync
app.json: expo.version / expo.ios.buildNumber
pbxproj:  MARKETING_VERSION / CURRENT_PROJECT_VERSION (all configs)

# native rebuild required whenever a native module (pod) is added
export LANG=en_US.UTF-8 LC_ALL=en_US.UTF-8   # CocoaPods dies on ASCII locale
(cd ios && pod install)
npx expo run:ios --configuration Release --device <UDID>

# ship (no passwords ever — ASC API key)
xcodebuild -workspace ios/App.xcworkspace -scheme App -configuration Release \
  -destination 'generic/platform=iOS' -archivePath build/App.xcarchive archive \
  -allowProvisioningUpdates
xcodebuild -exportArchive -archivePath build/App.xcarchive \
  -exportOptionsPlist exportOptionsUpload.plist \   # method app-store-connect, destination upload
  -allowProvisioningUpdates \
  -authenticationKeyPath ~/.appstoreconnect/private_keys/AuthKey_XXXX.p8 \
  -authenticationKeyID XXXX -authenticationKeyIssuerID <issuer-uuid>
```

Gotchas earned the hard way:

- **Registration timing**: a dev archive signs with the cached wildcard profile and registers
  NOTHING. The explicit App ID + cloud-managed distribution cert are created by the first
  API-key `exportArchive`. The ASC app record can only be created after that; an upload before the
  record exists fails with "Error Downloading App Information" — retry-loop it (90s) while the
  record is being created.
- **JS is bundled during the archive** — freeze source edits until `EXPORT SUCCEEDED`.
- **Stale incremental builds**: after adding pods, if you hit missing-native-module at runtime or
  weird undefined symbols, delete the built .app (or all of DerivedData) and rebuild. If Debug
  links fail with debug-only React symbols (`Sealable`, `getDebugProps`) while Release links —
  that's the SDK prebuilt-core flavor mismatch; ship Release, repair Debug separately.
- **`expo prebuild --clean` wipes manual native edits.** Keep a scripted list of them (team +
  signing in pbxproj, version fields, Info.plist keys like `ITSAppUsesNonExemptEncryption` and
  `UIUserInterfaceStyle`, app icon in the appiconset, `.storekit` scheme reference) so the project
  can be regenerated deterministically.
- **Config-plugin drift**: adding an Expo config plugin to app.json without re-running prebuild
  leaves the native project inconsistent. Expect breakage; plan a controlled prebuild.
- **IAP testing without accounts**: a `.storekit` configuration file mirrors products/trials, but
  it only activates for Xcode-scheme launches — NOT `simctl launch` (SKU-not-found is the tell).
  SKTestSession in an XCUITest is Apple's automation path, and it's flaky on new Xcode versions —
  time-box it; the reliable split is: gate/entitlement logic via a temp bypass + state dumps in the
  sim, real purchase on device via TestFlight.
- **Simulator ghosts**: an unanswered `simctl openurl` confirmation re-presents forever (survives
  reboots) — avoid `openurl` for launching; prefer `simctl launch`, or use a fresh simulator.
  RN's dev toast eats bottom-of-screen taps (dev-only; dismiss at ~92%,93%). Maestro: text-taps
  miss footer pills (use point taps), asserts race screen mounts (screenshot instead of assert
  when in doubt), one booted simulator at a time.

## 6. Honesty & reporting

- Lead with the outcome; every claim tagged **verified-by-X** (UI screenshot / state dump /
  harness / code trace) or **couldn't-verify + why + who can** (usually: device-only).
- Report the failure exactly as it happened (paste the error line), what you tried, and the
  decision tree — not "working on it".
- **Legal/licensing is a P0 you flag the moment you smell it**, not at ship time. The AnkiWeb
  content was flagged as a launch blocker on import day, tracked in ATTRIBUTION.md (source, URL,
  license status, date), and ultimately replaced with verified-original content — with an overlap
  analysis proving non-reuse. If content provenance is unclear, it doesn't go in a paid product.
- Fix your own regressions loudly. When my merge script silently dropped two categories from the
  registry, the QA report named it as my bug with the one-line fix — credibility is the product.

## 7. Writing a good sub-agent task

A sub-agent prompt is a work order. Include, always:

1. **Context in one paragraph** — what the app is, what matters (e.g., "user is a fluent speaker;
   accuracy is unacceptable to get wrong").
2. **Exact file ownership** — absolute paths for what to create/edit, and an explicit do-not-touch
   list (name the files other agents are editing right now).
3. **The contract** — exact signatures/shapes/scheme tables it must conform to. Paste them; don't
   make it guess.
4. **Known environment facts** — UDIDs, ports, tool paths, quirks ("footer buttons need point
   taps", "ignore tsc errors strictly inside files X,Y — another agent is mid-edit"). Every fact
   you give is a discovery loop it doesn't burn.
5. **A verification protocol it must run itself** — tsc, a script that mechanically re-derives
   what it wrote, a harness run — and the rule "fix errors, FLAG judgment calls, never guess
   silently".
6. **The exact return format** — counts, file:line refs, pass/fail per scenario, flagged list.
   You will act on the report without re-reading its work; make the report carry everything.
7. **A quality bar and a time-box** — "done beats exhaustive", "if blocked on X, stop and report
   precisely" — so it neither gold-plates nor thrashes.

**The one-line version of this whole playbook:** define the contract, delegate the typing, verify
with artifacts (screenshots, dumps, green harness), ship at checkpoints, and never let a claim
outrun its evidence.
