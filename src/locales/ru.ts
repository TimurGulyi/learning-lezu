// Russian strings. Key set mirrors en.ts (the source of truth for StringKey).
// Keep {placeholders} intact when editing.
import type { StringKey } from '../i18n';

export const ru: Record<StringKey, string> = {
  // Onboarding (target-language step + first categories screen)
  'onboarding.brand': 'Learning Lezu',
  'onboarding.targetTitle': 'Выберите язык, который хотите изучать',
  'onboarding.langArmenian': 'Հայերեն (армянский)',
  'onboarding.langGeorgian': 'Грузинский',
  'onboarding.langPersian': 'Персидский',
  'onboarding.langGreek': 'Греческий',
  'onboarding.soon': 'скоро',
  'onboarding.categoriesTitle': 'Выберите категории, чтобы начать обучение',
  'onboarding.continue': 'Продолжить',

  // Categories
  'categories.title': 'Категории',
  'categories.subtitle': 'Вы сможете изменить свой выбор в любое время.',
  'categories.wordCount': '{n} {word}',
  'categories.wordOne': 'слово',
  'categories.wordFew': 'слова',
  'categories.wordMany': 'слов',
  'categories.save': 'Сохранить',

  // Paywall — currently unused (FREE_MODE): PaywallScreen has no render path
  // in App.tsx while src/iap.ts's FREE_MODE is on. Keys kept for parity and
  // for when monetization is switched back on.
  'paywall.title': 'Learning Lezu Pro',
  'paywall.subtitle':
    'Все слова уже бесплатны. Подписка Pro не обязательна — она просто помогает поддержать развитие приложения.',
  'paywall.benefitWords': 'Сотни восточноармянских слов с произношением',
  'paywall.benefitSrs': 'Умное интервальное повторение, подстроенное под вашу память',
  'paywall.benefitStreaks': 'Серии дней подряд и ежедневные напоминания, чтобы не сбиться с пути',
  'paywall.planYearly': 'Годовой',
  'paywall.planMonthly': 'Месячный',
  'paywall.periodYear': 'год',
  'paywall.periodMonth': 'месяц',
  'paywall.pricePerPeriod': '{price} / {period}',
  'paywall.badgeSave': 'ЭКОНОМИЯ 40%',
  'paywall.cta': 'Начать бесплатный пробный период',
  'paywall.smallPrint':
    '1 месяц бесплатно, далее {price} в {period}. Отмена в любой момент.',
  'paywall.restore': 'Восстановить покупки',
  'paywall.restoring': 'Восстановление…',
  'paywall.terms': 'Условия использования',
  'paywall.privacy': 'Политика конфиденциальности',
  'paywall.almostThereTitle': 'Почти готово',
  'paywall.almostThereBody':
    'Покупка прошла, но ещё не активирована. Попробуйте восстановить покупки через минуту.',
  'paywall.purchaseFailedTitle': 'Не удалось выполнить покупку',
  'paywall.restoreFailedTitle': 'Не удалось восстановить покупки',
  'paywall.tryAgain': 'Пожалуйста, попробуйте ещё раз.',
  'paywall.nothingToRestoreTitle': 'Нечего восстанавливать',
  'paywall.nothingToRestoreBody':
    'Активная подписка для этого Apple ID не найдена.',
  'paywall.pendingTitle': 'Ожидание подтверждения',
  'paywall.pendingBody':
    'Покупка требует подтверждения. Доступ откроется автоматически после одобрения.',
  'paywall.unavailableTitle': 'Магазин недоступен',
  'paywall.unavailableBody':
    'Не удалось загрузить подписки из App Store. Проверьте подключение и попробуйте ещё раз.',

  // Post-purchase language picker
  'picker.title': 'На каком языке вы говорите?',
  'picker.subtitle': 'Изучайте армянский на своём языке',

  // Home
  'home.greeting': 'Barev!',
  'home.streak': 'Серия: {n} дн.',
  'home.todayLabel': 'СЕГОДНЯ',
  'home.todaySummary': '{n} {newWord} · {m} {reviewWord}',
  'home.newWordOne': 'новое слово',
  'home.newWordFew': 'новых слова',
  'home.newWordMany': 'новых слов',
  'home.reviewOne': 'повторение',
  'home.reviewFew': 'повторения',
  'home.reviewMany': 'повторений',
  'home.startStudying': 'Начать занятие',
  'home.allDone': 'На сегодня всё готово ✓',
  'home.categories': 'Категории',
  'home.settings': 'Настройки',
  'home.practice': 'Практика',
  'home.practiceEmpty': 'Выучите первые слова, чтобы открыть',
  'home.streakSaved': 'Серия спасена — пропущенный день прощён',
  'home.alphabet': 'Алфавит',

  // Alphabet reference screen
  'alphabet.title': 'Алфавит',
  'alphabet.subtitle': '39 знаков армянского алфавита: названия, звуки и примеры.',
  'alphabet.exampleLabel': 'Пример',
  'alphabet.noExample': 'В текущем списке слов нет примера',

  // Study
  'study.counter': '{i} / {total}',
  'study.close': 'Закрыть',
  'study.playPronunciation': 'Воспроизвести произношение',
  'study.tapToFlip': 'Нажмите, чтобы перевернуть',
  'study.again': 'Снова',
  'study.hard': 'Сложно',
  'study.good': 'Хорошо',
  'study.easy': 'Легко',
  'study.sideArmenian': 'Армянский',
  'study.know': 'Знаю ✓',
  'study.repeat': 'Повторить ↻',
  'study.sessionComplete': 'Занятие завершено',
  'study.done': 'Готово',

  // First-run tutorial
  'tutorial.stepCounter': 'Шаг {i} из {total}',
  'tutorial.next': 'Далее',
  'tutorial.back': 'Назад',
  'tutorial.skip': 'Пропустить',
  'tutorial.finish': 'Понятно!',
  'tutorial.startLearning': 'Начать обучение',
  'tutorial.finishBadge': 'Всё готово',
  'tutorial.step1Title': 'Բարև! Добро пожаловать в Learning Lezu',
  'tutorial.step1Body':
    'Несколько сфокусированных минут в день — и словарный запас растёт. Ожидайте около 10 новых слов в день и быстрые повторения, чтобы они не забывались.',
  'tutorial.step2Title': 'Ваше занятие на день',
  'tutorial.step2Body':
    'Каждый день карточка «СЕГОДНЯ» показывает, что нужно сделать: новые слова для изучения и повторения, которые пора повторить. Нажмите «Начать занятие» — и вперёд.',
  'tutorial.step3Title': 'Знакомьтесь: карточка',
  'tutorial.step3Body':
    'У каждой карточки две стороны — нажмите, чтобы перевернуть и увидеть ответ. Метка сверху показывает, какой язык вы видите первым.',
  'tutorial.step4Title': 'Оценивайте себя честно',
  'tutorial.step4Body':
    'Смахните вправо (или нажмите «Знаю»), если вспомнили слово, влево (или «Повторить») — если нет. Сложные слова возвращаются быстрее — так интервальное повторение работает на вас.',
  'tutorial.step5Title': 'Формируйте свою серию',
  'tutorial.step5Body':
    'Ежедневные занятия поддерживают вашу серию. Включите ежедневное напоминание в Настройках, чтобы Learning Lezu подсказывал вам вовремя.',
  'tutorial.step6Title': 'Слушайте и повторяйте',
  'tutorial.step6Body':
    'Нажимайте кнопку с динамиком на любой карточке, чтобы услышать армянское произношение. Всё готово — начнём изучать слова!',
  'tutorial.mockGloss': 'Привет',

  // Settings
  'settings.title': 'Настройки',
  'settings.back': '‹ Назад',
  'settings.languageSection': 'ЯЗЫК',
  'settings.themeSection': 'ТЕМА',
  'settings.themeSystem': 'Системная',
  'settings.themeLight': 'Светлая',
  'settings.themeDark': 'Тёмная',
  'settings.audioSection': 'ЗВУК',
  'settings.autoPlay': 'Автовоспроизведение звука',
  'settings.reminderSection': 'НАПОМИНАНИЕ',
  'settings.dailyReminder': 'Ежедневное напоминание',
  'settings.time': 'Время',
  'settings.notificationsOffTitle': 'Уведомления отключены',
  'settings.notificationsOffBody':
    'Чтобы получать ежедневные напоминания, разрешите уведомления для Learning Lezu в Настройки > Уведомления.',
  'settings.helpSection': 'ПОМОЩЬ',
  'settings.replayTutorial': 'Повторить обучение',
  // currently unused (FREE_MODE): the "Support the developer" row that used
  // these keys was removed from SettingsScreen.tsx. Kept for parity and for
  // when monetization is switched back on.
  'settings.supportSection': 'LEARNING LEZU PRO',
  'settings.supportDeveloper': 'Поддержать разработчика',
  'settings.dangerSection': 'ОПАСНАЯ ЗОНА',
  'settings.resetProgress': 'Сбросить прогресс',
  'settings.resetConfirmTitle': 'Сбросить прогресс?',
  'settings.resetConfirmBody':
    'Будут удалены изученные слова, график повторений и серия дней. Ваши категории сохранятся.',
  'settings.cancel': 'Отмена',
  'settings.reset': 'Сбросить',

  // Daily reminder notification
  'reminder.title': 'Время попрактиковать армянский 🇦🇲',
  'reminder.body': 'Ваши слова на сегодня готовы — не прерывайте серию!',
} as const;
