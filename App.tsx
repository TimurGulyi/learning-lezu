import { useEffect, useRef, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { AppState as RNAppState, StyleSheet, useColorScheme, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { AppState, Language, Rating, Word } from './src/types';
import { DARK, LIGHT, ThemeContext } from './src/theme';
import { LanguageContext, translate } from './src/i18n';
import { loadState, saveState } from './src/storage';
import { checkEntitlement, entitlementNow } from './src/iap';
import { syncReminder } from './src/notifications';
import { schedule, todayStr } from './src/srs';
import { buildPracticeWords, buildSession, recordStudySession, Session } from './src/session';
import { LangOption, LanguageScreen } from './src/screens/LanguageScreen';
import { CategoriesScreen } from './src/screens/CategoriesScreen';
import { HomeScreen } from './src/screens/HomeScreen';
import { StudyScreen } from './src/screens/StudyScreen';
import { SettingsScreen } from './src/screens/SettingsScreen';
import { PaywallScreen } from './src/screens/PaywallScreen';
import { LanguagePickerScreen } from './src/screens/LanguagePickerScreen';
import { TutorialOverlay } from './src/screens/TutorialOverlay';

type Screen =
  | 'loading'
  | 'targetLang'
  | 'categories'
  | 'home'
  | 'study'
  | 'practice'
  | 'settings'
  | 'paywall';

export default function App() {
  const [state, setState] = useState<AppState | null>(null);
  const [screen, setScreen] = useState<Screen>('loading');
  const [session, setSession] = useState<Session | null>(null);
  const [day, setDay] = useState(todayStr());

  // App sits above the providers it renders, so it resolves theme and
  // language directly; every screen below goes through useTheme()/useT().
  const lang: Language = state?.settings.language ?? 'en';
  const themePref = state?.settings.theme ?? 'system';
  const systemScheme = useColorScheme();
  const scheme = themePref === 'system' ? systemScheme : themePref;
  const t = scheme === 'dark' ? DARK : LIGHT;
  const statusBarStyle =
    themePref === 'system' ? 'auto' : themePref === 'dark' ? 'light' : 'dark';

  useEffect(() => {
    loadState().then((s) => {
      setState(s);
      // Armenian-only for 1.0: skip the target-language picker and start
      // onboarding at categories (Armenian is the sole content, and the picker
      // never wrote any state). To re-enable multi-language, send new users to
      // 'targetLang' here — the screen and its "soon" list are still in place.
      setScreen(s.onboarded ? 'home' : 'categories');
    });
  }, []);

  // Refresh the entitlement cache once per launch, after the persisted state
  // has loaded (an earlier check would race loadState and its result would be
  // dropped by update()'s null guard). On failure (e.g. offline) keep the
  // persisted last-known value so cold offline launches still work.
  const entitlementChecked = useRef(false);
  useEffect(() => {
    if (!state || entitlementChecked.current) return;
    entitlementChecked.current = true;
    checkEntitlement()
      .then((active) =>
        update((s) => ({ ...s, entitlement: entitlementNow(active) }))
      )
      .catch(() => {});
  }, [state]);

  // Ref so the (mount-once) app-state listener sees current settings.
  const stateRef = useRef(state);
  stateRef.current = state;

  // Keep `day` current so the session rebuilds after a midnight rollover.
  useEffect(() => {
    const sub = RNAppState.addEventListener('change', (status) => {
      if (status === 'active') {
        setDay(todayStr());
        // Fire-and-forget reschedule keeps the daily reminder fresh.
        const settings = stateRef.current?.settings;
        if (settings?.reminder.enabled) {
          syncReminder(settings.reminder, settings.language ?? 'en').catch(
            () => {}
          );
        }
      }
    });
    return () => sub.remove();
  }, []);

  const update = (fn: (s: AppState) => AppState) =>
    setState((prev) => (prev ? fn(prev) : prev));

  // Persist outside the updater; the guard keeps DEFAULT_STATE from being
  // written before loadState resolves (state is null while loading).
  useEffect(() => {
    if (state && screen !== 'loading') {
      saveState(state).catch((e) => console.warn('save failed', e));
    }
  }, [state]);

  useEffect(() => {
    // The entitlement guard keeps streak/session bookkeeping from running
    // behind the paywall (paywalled users see PaywallScreen at 'home').
    if (screen !== 'home' || !state || !state.entitlement.active) return;
    const { session: sess, state: built } = buildSession(state, day);
    setSession(sess);
    // Nothing due today: showing up still preserves the streak.
    const next =
      sess.newWords.length === 0 && sess.reviews.length === 0
        ? recordStudySession(built, day)
        : built;
    if (next !== state) update(() => next);
  }, [screen, state, day]);

  const handleRate = (word: Word, rating: Rating) =>
    update((s) =>
      recordStudySession(
        {
          ...s,
          progress: {
            ...s.progress,
            [word.id]: schedule(s.progress[word.id], word.id, rating, todayStr()),
          },
        },
        todayStr()
      )
    );

  if (!state || screen === 'loading') {
    return (
      <View style={[styles.root, { backgroundColor: t.bg }]}>
        <StatusBar style={statusBarStyle} />
      </View>
    );
  }

  // Target-language options resolve through the dict directly: App renders
  // the LanguageContext.Provider, so it cannot call useT() itself.
  const targetLangs: LangOption[] = [
    { code: 'hy', flag: '🇦🇲', name: translate(lang, 'onboarding.langArmenian') },
    { code: 'ka', flag: '🇬🇪', name: translate(lang, 'onboarding.langGeorgian'), disabled: true },
    { code: 'fa', flag: '🇮🇷', name: translate(lang, 'onboarding.langPersian'), disabled: true },
    { code: 'el', flag: '🇬🇷', name: translate(lang, 'onboarding.langGreek'), disabled: true },
  ];

  return (
    <LanguageContext.Provider value={lang}>
    <ThemeContext.Provider value={themePref}>
    <GestureHandlerRootView style={[styles.root, { backgroundColor: t.bg }]}>
      <StatusBar style={statusBarStyle} />
      {/* Target-language picker (the brand moment). Bypassed for the
          Armenian-only 1.0 launch (see the loadState effect above); kept in
          the tree so multi-language is a one-line re-enable. The UI language
          is picked post-purchase instead. */}
      {screen === 'targetLang' && (
        <LanguageScreen
          brand={translate(lang, 'onboarding.brand')}
          title={translate(lang, 'onboarding.targetTitle')}
          options={targetLangs}
          onSelect={() => setScreen('categories')}
        />
      )}
      {screen === 'categories' && (
        <CategoriesScreen
          title={
            state.onboarded
              ? translate(lang, 'categories.title')
              : translate(lang, 'onboarding.categoriesTitle')
          }
          initial={state.selectedCategories}
          buttonLabel={
            state.onboarded
              ? translate(lang, 'categories.save')
              : translate(lang, 'onboarding.continue')
          }
          onDone={(ids) => {
            update((s) => ({ ...s, selectedCategories: ids, onboarded: true }));
            setScreen('home');
          }}
        />
      )}
      {/* Hard gate, effectively disabled while FREE_MODE is on (src/iap.ts):
          checkEntitlement()/entitlementNow() always report active there, so
          state.entitlement.active is true and this never renders. Left in
          place — a one-line flip of FREE_MODE (plus a new build) restores
          the real gate without touching this file. */}
      {screen === 'home' && !state.entitlement.active && (
        <PaywallScreen
          onEntitled={() =>
            update((s) => ({ ...s, entitlement: entitlementNow(true) }))
          }
        />
      )}
      {/* Post-purchase, one-time: pick the UI language before Home shows. */}
      {screen === 'home' &&
        state.entitlement.active &&
        state.settings.language === null && (
          <LanguagePickerScreen
            onSelect={(code) =>
              update((s) => ({
                ...s,
                nativeLang: code, // keep nativeLang coherent with UI language
                settings: { ...s.settings, language: code },
              }))
            }
          />
        )}
      {screen === 'home' &&
        state.entitlement.active &&
        state.settings.language !== null &&
        session && (
          <>
            <HomeScreen
              streak={state.streak.count}
              graceUsedToday={state.streak.graceUsedOn === day}
              session={session}
              practiceCount={Object.keys(state.progress).length}
              onStart={() => setScreen('study')}
              onPractice={() => setScreen('practice')}
              onCategories={() => setScreen('categories')}
              onSettings={() => setScreen('settings')}
            />
            {!state.tutorialSeen && (
              <TutorialOverlay
                onDone={() => update((s) => ({ ...s, tutorialSeen: true }))}
              />
            )}
          </>
        )}
      {screen === 'study' && session && (
        <StudyScreen
          session={session}
          autoPlay={state.settings.autoPlay}
          onRate={handleRate}
          onComplete={() => {}}
          onClose={() => {
            setDay(todayStr());
            setScreen('home');
          }}
        />
      )}
      {/* Practice mode: drills learned words without touching the SRS
          schedule or streak — ratings only drive the in-session queue. */}
      {screen === 'practice' && (
        <StudyScreen
          session={{ newWords: [], reviews: buildPracticeWords(state) }}
          autoPlay={state.settings.autoPlay}
          onRate={() => {}}
          onComplete={() => {}}
          onClose={() => setScreen('home')}
        />
      )}
      {screen === 'settings' && (
        <SettingsScreen
          settings={state.settings}
          onChange={(patch) =>
            update((s) => ({
              ...s,
              // Language switches keep nativeLang coherent with the UI.
              ...(patch.language ? { nativeLang: patch.language } : null),
              settings: { ...s.settings, ...patch },
            }))
          }
          onReplayTutorial={() =>
            update((s) => ({ ...s, tutorialSeen: false }))
          }
          onResetProgress={() =>
            update((s) => ({
              ...s,
              progress: {},
              introducedByDate: {},
              streak: { count: 0, lastStudyDate: null, graceUsedOn: null },
            }))
          }
          onOpenPaywall={() => setScreen('paywall')}
          onClose={() => setScreen('home')}
        />
      )}
      {/* Reached only voluntarily from Settings — content is free either way
          (see FREE_MODE in src/iap.ts), so this always offers a way back. */}
      {screen === 'paywall' && (
        <PaywallScreen
          onEntitled={() => {
            update((s) => ({ ...s, entitlement: entitlementNow(true) }));
            setScreen('settings');
          }}
          onClose={() => setScreen('settings')}
        />
      )}
    </GestureHandlerRootView>
    </ThemeContext.Provider>
    </LanguageContext.Provider>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
});
