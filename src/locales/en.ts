// English strings — the source of truth for StringKey. Every user-facing
// string in the app lives here; other locales mirror this key set.
// NOTE: automation depends on the exact EN values of 'study.tapToFlip'
// ('Tap to flip') and 'study.counter' ('{i} / {total}') — do not change them.
export const en = {
  // Onboarding (target-language step + first categories screen)
  'onboarding.brand': 'Learning Lezu',
  'onboarding.targetTitle': "Choose the language you're learning",
  'onboarding.langArmenian': 'Հայերեն (Armenian)',
  'onboarding.langGeorgian': 'Georgian',
  'onboarding.langPersian': 'Persian',
  'onboarding.langGreek': 'Greek',
  'onboarding.soon': 'soon',
  'onboarding.categoriesTitle': 'Choose some categories to start learning',
  'onboarding.continue': 'Continue',

  // Categories
  'categories.title': 'Categories',
  'categories.subtitle': 'You will be able to change your selection at any time.',
  'categories.wordCount': '{n} {word}',
  'categories.wordOne': 'word',
  'categories.wordFew': 'words',
  'categories.wordMany': 'words',
  'categories.save': 'Save',

  // Paywall — currently unused (FREE_MODE): PaywallScreen has no render path
  // in App.tsx while src/iap.ts's FREE_MODE is on. Keys kept for parity and
  // for when monetization is switched back on.
  'paywall.title': 'Learning Lezu Pro',
  'paywall.subtitle':
    'Every word is already free. Going Pro is optional — it just helps support future development.',
  'paywall.benefitWords': 'Hundreds of Eastern Armenian words with pronunciation',
  'paywall.benefitSrs': 'Smart spaced repetition tuned to your memory',
  'paywall.benefitStreaks': 'Streaks & daily reminders to keep you going',
  'paywall.planYearly': 'Yearly',
  'paywall.planMonthly': 'Monthly',
  'paywall.periodYear': 'year',
  'paywall.periodMonth': 'month',
  'paywall.pricePerPeriod': '{price} / {period}',
  'paywall.badgeSave': 'SAVE 40%',
  'paywall.cta': 'Start free trial',
  'paywall.smallPrint': '1 month free, then {price} per {period}. Cancels anytime.',
  'paywall.restore': 'Restore Purchases',
  'paywall.restoring': 'Restoring…',
  'paywall.terms': 'Terms of Use',
  'paywall.privacy': 'Privacy Policy',
  'paywall.almostThereTitle': 'Almost there',
  'paywall.almostThereBody':
    'The purchase went through but is not active yet. Try Restore Purchases in a moment.',
  'paywall.purchaseFailedTitle': 'Purchase failed',
  'paywall.restoreFailedTitle': 'Restore failed',
  'paywall.tryAgain': 'Please try again.',
  'paywall.nothingToRestoreTitle': 'Nothing to restore',
  'paywall.nothingToRestoreBody':
    'No active subscription was found for this Apple ID.',
  'paywall.pendingTitle': 'Waiting for approval',
  'paywall.pendingBody':
    'Your purchase needs approval before it can start. It will unlock automatically once approved.',
  'paywall.unavailableTitle': 'Store unavailable',
  'paywall.unavailableBody':
    'Subscriptions could not be loaded from the App Store. Please check your connection and try again.',

  // Post-purchase language picker
  'picker.title': 'What language do you speak?',
  'picker.subtitle': 'Learn Armenian in your language',

  // Home
  'home.greeting': 'Barev!',
  'home.streak': '{n} day streak',
  'home.todayLabel': 'TODAY',
  'home.todaySummary': '{n} {newWord} · {m} {reviewWord}',
  'home.newWordOne': 'new word',
  'home.newWordFew': 'new words',
  'home.newWordMany': 'new words',
  'home.reviewOne': 'review',
  'home.reviewFew': 'reviews',
  'home.reviewMany': 'reviews',
  'home.startStudying': 'Start studying',
  'home.allDone': 'All done for today ✓',
  'home.categories': 'Categories',
  'home.settings': 'Settings',
  'home.practice': 'Practice',
  'home.practiceEmpty': 'Learn your first words to unlock',
  'home.streakSaved': 'Streak saved — a missed day was forgiven',
  'home.alphabet': 'Alphabet',

  // Alphabet reference screen
  'alphabet.title': 'Alphabet',
  'alphabet.subtitle': 'The 39 characters of the Armenian alphabet, with names, sounds, and examples.',
  'alphabet.exampleLabel': 'Example',
  'alphabet.noExample': 'No example in the current word list',

  // Study
  'study.counter': '{i} / {total}',
  'study.close': 'Close',
  'study.playPronunciation': 'Play pronunciation',
  'study.tapToFlip': 'Tap to flip',
  'study.again': 'Again',
  'study.hard': 'Hard',
  'study.good': 'Good',
  'study.easy': 'Easy',
  'study.sideArmenian': 'Armenian',
  'study.know': 'Know ✓',
  'study.repeat': 'Repeat ↻',
  'study.sessionComplete': 'Session complete',
  'study.done': 'Done',

  // First-run tutorial
  'tutorial.stepCounter': 'Step {i} of {total}',
  'tutorial.next': 'Next',
  'tutorial.back': 'Back',
  'tutorial.skip': 'Skip',
  'tutorial.finish': 'Got it!',
  'tutorial.startLearning': 'Start learning',
  'tutorial.finishBadge': "You're all set",
  'tutorial.step1Title': 'Բարև! Welcome to Learning Lezu',
  'tutorial.step1Body':
    'A few focused minutes a day build real vocabulary. Expect about 10 new words daily, plus quick reviews to keep them fresh.',
  'tutorial.step2Title': 'Your daily session',
  'tutorial.step2Body':
    'Every day your TODAY card shows exactly what to do: new words to learn and reviews that are due. Tap Start studying and you are on your way.',
  'tutorial.step3Title': 'Meet the flashcard',
  'tutorial.step3Body':
    'Each card has two sides — tap to flip it and reveal the answer. A small pill at the top shows which language comes first.',
  'tutorial.step4Title': 'Rate yourself honestly',
  'tutorial.step4Body':
    'Swipe right (or tap Know) if you remembered it, left (or Repeat) if you did not. Words you find hard come back sooner — that is spaced repetition working for you.',
  'tutorial.step5Title': 'Build your streak',
  'tutorial.step5Body':
    'Studying daily keeps your streak alive. Turn on a daily reminder in Settings so Learning Lezu nudges you at the right time.',
  'tutorial.step6Title': 'Hear it, say it',
  'tutorial.step6Body':
    'Tap the speaker button on any card for native Armenian pronunciation. You are all set — let’s learn some words!',
  'tutorial.mockGloss': 'Hello',

  // Settings
  'settings.title': 'Settings',
  'settings.back': '‹ Back',
  'settings.languageSection': 'LANGUAGE',
  'settings.themeSection': 'THEME',
  'settings.themeSystem': 'System',
  'settings.themeLight': 'Light',
  'settings.themeDark': 'Dark',
  'settings.audioSection': 'AUDIO',
  'settings.autoPlay': 'Auto-play audio',
  'settings.reminderSection': 'REMINDER',
  'settings.dailyReminder': 'Daily reminder',
  'settings.time': 'Time',
  'settings.notificationsOffTitle': 'Notifications are off',
  'settings.notificationsOffBody':
    'To get daily reminders, allow notifications for Learning Lezu in Settings > Notifications.',
  'settings.helpSection': 'HELP',
  'settings.replayTutorial': 'Replay tutorial',
  // currently unused (FREE_MODE): the "Support the developer" row that used
  // these keys was removed from SettingsScreen.tsx. Kept for parity and for
  // when monetization is switched back on.
  'settings.supportSection': 'LEARNING LEZU PRO',
  'settings.supportDeveloper': 'Support the developer',
  'settings.dangerSection': 'DANGER ZONE',
  'settings.resetProgress': 'Reset progress',
  'settings.resetConfirmTitle': 'Reset progress?',
  'settings.resetConfirmBody':
    'Clears learned words, review schedule and streak. Your categories stay.',
  'settings.cancel': 'Cancel',
  'settings.reset': 'Reset',

  // Daily reminder notification
  'reminder.title': 'Time to practice your Armenian 🇦🇲',
  'reminder.body': 'Your daily words are ready — keep the streak going!',
} as const;
