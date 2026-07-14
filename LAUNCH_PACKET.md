# Learning Lezu — App Store Launch Packet

App Store Connect (ASC) submission packet for **Learning Lezu** (iOS).

- Bundle ID: `com.timurgulyi.learning-lezu`
- ASC Apple ID: `6786916155`
- Version: 1.0.0, build 8
- Every field below is ready to paste; character counts are noted against the ASC limit.

---

## 1. App Store listing

### App name (29/30)

```
Learning Lezu: Learn Armenian
```

### Subtitle (30/30)

```
Flashcards & spaced repetition
```

### Promotional text (161/170)

Can be changed anytime without a new build.

```
583 original Eastern Armenian words, 10 new a day, smart spaced repetition, and on-device pronunciation. Fully offline, no ads, no tracking. Try free for 7 days.
```

### Description (2454/4000)

```
Learn Eastern Armenian a few minutes a day.

Learning Lezu teaches you the words that matter most — with flashcards you can flip through in a coffee break and a spaced repetition system that makes sure they stick.

WHAT YOU GET

• 583 original Eastern Armenian words across 13 everyday categories: Food, Family, Travel, Animals, Colors, Numbers, Time, Body, Home, Verbs, Essentials, Clothes, and Nature
• Every word in three forms: Armenian script, Latin transliteration, and English
• Pronunciation for every word, generated on your device by the iOS Armenian text-to-speech voice — tap to hear it as often as you like
• 10 new words per day, so you build vocabulary steadily without burning out

FLASHCARDS THAT FEEL RIGHT

Study with swipeable cards: tap to flip, swipe right when you know a word, swipe left to see it again soon. A spaced repetition algorithm (in the SM-2 family) schedules each word's next review based on how well you remember it — new words come back quickly, mastered words fade into longer intervals.

BUILT FOR CONSISTENCY

• Daily streaks that reward showing up
• An optional daily reminder at the time you choose
• Light and dark themes that follow your system setting

PRIVATE AND OFFLINE

Learning Lezu works fully offline — study on a plane, in the metro, anywhere. There are no ads, no analytics, and no data collection of any kind. Everything stays on your device.

Note: pronunciation uses the iOS system text-to-speech voice for Armenian (hy-AM), not recordings of native speakers.

SUBSCRIPTION

Learning Lezu requires a Learning Lezu Pro subscription: $2.99 per month or $20.99 per year (prices may vary by region). Both plans start with a 7-day free trial and unlock the full app.

Payment is charged to your Apple Account at confirmation of purchase, after the free trial ends. The subscription renews automatically unless it is cancelled at least 24 hours before the end of the current period. You can manage or cancel your subscription in your Apple Account settings (Settings > Apple Account > Subscriptions) at any time. Any unused portion of the free trial is forfeited when you purchase a subscription.

Privacy Policy: https://timurgulyi.github.io/learning-lezu/privacy/
Terms of Use (Apple standard EULA): https://www.apple.com/legal/internet-services/itunes/dev/stdeula/

Questions or feedback? Email timurgulyi@gmail.com — I read everything.

Lezu (լեզու) means "language" in Armenian. Let's learn yours.
```

### Keywords (97/100)

Comma-separated, no spaces. "Armenian", "learn", "flashcards", and "spaced repetition" are already indexed from the name and subtitle, so they are deliberately not repeated here.

```
hayeren,vocabulary,language,words,study,speak,hye,yerevan,armenia,alphabet,phrases,beginner,daily
```

### Support URL

```
https://timurgulyi.github.io/learning-lezu/
```

### Marketing URL (optional field)

```
https://timurgulyi.github.io/learning-lezu/
```

### Privacy Policy URL (App Privacy section)

```
https://timurgulyi.github.io/learning-lezu/privacy/
```

### Category

- Primary: **Education**
- Secondary: **Reference** (or leave empty — Education alone is fine)

### Copyright (16 chars)

```
2026 Timur Gulyi
```

### EULA

Leave the custom EULA field **empty** — the app uses Apple's standard EULA
(https://www.apple.com/legal/internet-services/itunes/dev/stdeula/), which is
the default when no custom license agreement is provided. The in-app Terms of
Use link points to the same standard EULA, and the hosted terms page is
https://timurgulyi.github.io/learning-lezu/terms/.

---

## 2. Age rating questionnaire → expected 4+

Answer every frequency question **None / No**:

| Question | Answer |
|---|---|
| Cartoon or Fantasy Violence | None |
| Realistic Violence | None |
| Prolonged Graphic or Sadistic Realistic Violence | None |
| Profanity or Crude Humor | None |
| Mature/Suggestive Themes | None |
| Horror/Fear Themes | None |
| Medical/Treatment Information | None |
| Alcohol, Tobacco, or Drug Use or References | None |
| Simulated Gambling | None |
| Sexual Content or Nudity | None |
| Graphic Sexual Content and Nudity | None |
| Contests | None |
| Unrestricted Web Access | No |
| Gambling with real currency | No |
| Made for Kids / Kids Category | No (not enrolling in Kids category) |

Expected resulting rating: **4+**.

---

## 3. App Privacy nutrition label

Select: **"Data Not Collected"** (answer **No** to "Do you or your third-party partners collect data from this app?").

Justification (for your own records / review notes if asked):

> Learning Lezu collects no data of any kind. All learning progress, streaks,
> and settings are stored locally on the device and never leave it. There is no
> account system, no server, no analytics or crash-reporting SDK, and no ads.
> Purchases are handled entirely by Apple's StoreKit — the app only checks
> entitlement on-device. The libraries used (expo-iap for StoreKit,
> expo-notifications for the local daily reminder, expo-speech/expo-audio for
> on-device text-to-speech) send no telemetry off the device. Local
> notifications are scheduled on-device and do not use push servers.

---

## 4. Subscription setup (ASC → Monetization → Subscriptions)

### Subscription group

- Reference name: **Learning Lezu Pro**
- App Store localized display name (English U.S.): **Learning Lezu Pro**

### Product 1 — Monthly

| Field | Value |
|---|---|
| Reference name | Lezu Pro Monthly |
| Product ID | `com.timurgulyi.learninglezu.monthly` |
| Duration | 1 month |
| Price (base, USD) | $2.99 |
| Localized display name (en-US) | Lezu Pro Monthly |
| Localized description (en-US) | Full access to Learning Lezu, billed monthly. |

### Product 2 — Yearly

| Field | Value |
|---|---|
| Reference name | Lezu Pro Yearly |
| Product ID | `com.timurgulyi.learninglezu.yearly` |
| Duration | 1 year |
| Price (base, USD) | $20.99 |
| Localized display name (en-US) | Lezu Pro Yearly |
| Localized description (en-US) | Full access to Learning Lezu, billed yearly. |

### Introductory offer (configure on BOTH products)

| Field | Value |
|---|---|
| Offer type | Free trial |
| Duration | 7 days (1 week) |
| Countries | All countries/regions |
| Start/end date | Start today, no end date |

Both products must be in the same group (Learning Lezu Pro) so a subscriber
holds only one at a time; yearly should rank above monthly in the group
(upgrade order).

### Review notes (paste into "App Review Information → Notes")

```
Learning Lezu is a fully local Armenian vocabulary app.

- There is NO account or login. Nothing to sign in to — no demo credentials
  are needed.
- After the short onboarding (choose native language and confirm you are
  learning Armenian), a hard paywall appears. Starting the 7-day free trial
  via either plan (monthly com.timurgulyi.learninglezu.monthly or yearly
  com.timurgulyi.learninglezu.yearly, subscription group "Learning Lezu Pro")
  unlocks the entire app. There is no other gated content beyond this single
  paywall.
- The app works fully offline. It collects no data, has no analytics, and
  makes no network calls other than StoreKit.
- Word pronunciation uses the on-device iOS text-to-speech voice for Armenian
  (hy-AM) via the system speech synthesizer; no audio is downloaded.
- The optional daily reminder uses local notifications only (permission is
  requested in-app; declining it does not block anything).
- Restore Purchases is available on the paywall.
```

---

## 5. Screenshot plan (6 shots)

Source captures exist in `screenshots/` (r01–r10). Suggested order and optional overlay captions if text overlays are added later:

| # | Shot | Source capture | Optional caption |
|---|---|---|---|
| 1 | Study card, front (Armenian script + transliteration) | r06-card-front.png | Learn Armenian, one card at a time |
| 2 | Study card, revealed (English + pronunciation) | r07-card-back.png | Tap to flip, tap to hear it spoken |
| 3 | Home (streak, daily progress) | r05-home.png | 10 new words a day. Keep the streak alive |
| 4 | Categories grid (13 categories) | r03-categories.png | 583 words across 13 everyday topics |
| 5 | Onboarding | r01-onboarding-native.png | Set up in under a minute |
| 6 | Paywall | r05 alt / paywall capture | Try everything free for 7 days |

Notes:
- Lead with the flashcards (shots 1–2) — they are the product.
- Take finals on a 6.9" simulator (iPhone 16 Pro Max class, 1320×2868) and a 6.5" set if needed; ASC can scale down from the largest size.
- A paywall capture is not yet in `screenshots/` — grab one from the simulator (it requires the StoreKit config or sandbox so prices render; fallback prices $2.99/$20.99 display offline).

---

## 6. Submission checklist (manual steps, in order)

1. **Create subscriptions**: ASC → app → Monetization → Subscriptions → create group "Learning Lezu Pro" → add both products exactly as in section 4 (IDs, durations, prices) → add the 7-day free-trial introductory offer to each → fill localized display names/descriptions → save until each shows "Ready to Submit".
2. **Attach subscriptions to the version**: on the 1.0 version page, scroll to "In-App Purchases and Subscriptions" and attach both products (first-ever IAPs must be submitted with an app version).
3. **Paste the listing**: name, subtitle, promotional text, description, keywords, support URL, marketing URL, copyright from section 1. Set categories (Education / Reference).
4. **Upload screenshots**: the 6 shots from section 5 (6.9" required; other sizes optional/scaled).
5. **App Privacy**: answer "Data Not Collected" (section 3) and set the privacy policy URL, then Publish the privacy answers.
6. **Age rating**: complete the questionnaire with all "None"/"No" (section 2) → 4+.
7. **Attach build 8**: select the uploaded build (buildNumber 8) on the version page. Bump `ios.buildNumber` in `app.json` to "8" before archiving if not done yet (it currently reads "7").
8. **Review notes**: paste the review notes block from section 4 into App Review Information; add contact info (timurgulyi@gmail.com, phone). No sign-in required — leave demo account fields empty and uncheck "Sign-in required".
9. **Pricing & availability**: app price Free, all territories (paywall monetizes via the subscriptions).
10. **Submit for Review** (app version + both subscription products go in one submission).

Pre-flight sanity checks before step 10:
- Privacy policy live at https://timurgulyi.github.io/learning-lezu/privacy/ and terms at https://timurgulyi.github.io/learning-lezu/terms/ (the paywall links to them).
- Paid Applications agreement signed, banking and tax forms complete in ASC (subscriptions cannot go live without it).
- Test purchase + Restore Purchases once in sandbox on build 8.
