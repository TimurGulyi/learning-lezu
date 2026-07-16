import AsyncStorage from '@react-native-async-storage/async-storage';
import { AppState } from './types';

const KEY = 'lezu:state';

export const DEFAULT_STATE: AppState = {
  onboarded: false,
  nativeLang: 'en',
  settings: {
    theme: 'system', language: null,
    autoPlay: true,
    reminder: { enabled: false, hour: 19, minute: 0 },
  },
  selectedCategories: [],
  progress: {},
  introducedByDate: {},
  streak: { count: 0, lastStudyDate: null, graceUsedOn: null },
  entitlement: { active: false, checkedAt: null },
  ttsNoticeShown: false,
  tutorialSeen: false,
};

// Set when a load fails for any reason other than "no saved state": a
// transient read error must never let us overwrite good data with defaults.
let storageBlocked = false;

export async function loadState(): Promise<AppState> {
  let raw: string | null;
  try {
    raw = await AsyncStorage.getItem(KEY);
  } catch (e) {
    storageBlocked = true;
    console.warn('storage read failed, saving disabled', e);
    return DEFAULT_STATE;
  }
  if (raw === null) return DEFAULT_STATE; // genuinely fresh install
  try {
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_STATE,
      ...parsed,
      streak: { ...DEFAULT_STATE.streak, ...parsed.streak },
      settings: {
        ...DEFAULT_STATE.settings,
        ...parsed.settings,
        reminder: {
          ...DEFAULT_STATE.settings.reminder,
          ...parsed.settings?.reminder,
        },
      },
    };
  } catch (e) {
    storageBlocked = true;
    console.warn('corrupt saved state, saving disabled', e);
    // Best-effort copy for recovery.
    AsyncStorage.setItem('lezu:state:corrupt', raw).catch(() => {});
    return DEFAULT_STATE;
  }
}

export async function saveState(state: AppState): Promise<void> {
  if (storageBlocked) {
    console.warn('saveState skipped: storage blocked after failed load');
    return;
  }
  await AsyncStorage.setItem(KEY, JSON.stringify(state));
}
