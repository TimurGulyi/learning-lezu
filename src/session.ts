import { AppState, Word } from './types';
import { CATEGORIES, wordById } from './data';
import { addDays } from './srs';

const NEW_PER_DAY = 10;

export interface Session {
  newWords: Word[];
  reviews: Word[];
}

export function buildSession(
  state: AppState,
  today: string
): { session: Session; state: AppState } {
  const categoryOf = (id: string) => id.slice(0, id.lastIndexOf('-'));
  const introduced = state.introducedByDate[today] ?? [];
  const inSelection = introduced.filter((id) =>
    state.selectedCategories.includes(categoryOf(id))
  );
  const newIds = inSelection.filter((id) => !state.progress[id]);

  // Top up today's introductions if the selection has budget left
  // (fresh day, or categories added/removed mid-day).
  const appended: string[] = [];
  let budget = NEW_PER_DAY - inSelection.length;
  for (const catId of state.selectedCategories) {
    if (budget <= 0) break;
    const cat = CATEGORIES.find((c) => c.id === catId);
    if (!cat) continue;
    for (const w of cat.words) {
      if (budget <= 0) break;
      if (!state.progress[w.id] && !introduced.includes(w.id)) {
        newIds.push(w.id);
        appended.push(w.id);
        budget--;
      }
    }
  }

  let nextState = state;
  if (appended.length > 0 || state.introducedByDate[today] === undefined) {
    // Keep only today and yesterday; nothing reads older keys.
    const yesterday = addDays(today, -1);
    const introducedByDate: Record<string, string[]> = {
      [today]: [...introduced, ...appended],
    };
    if (state.introducedByDate[yesterday]) {
      introducedByDate[yesterday] = state.introducedByDate[yesterday];
    }
    nextState = { ...state, introducedByDate };
  }
  const newWords = newIds
    .map(wordById)
    .filter((w): w is Word => w !== undefined);

  const reviews: Word[] = [];
  for (const p of Object.values(nextState.progress)) {
    if (p.due <= today && !newIds.includes(p.wordId)) {
      const w = wordById(p.wordId);
      if (w) reviews.push(w);
    }
  }

  return { session: { newWords, reviews }, state: nextState };
}

// Pure swipe-to-rate gate, shared with StudyScreen's pan-gesture worklet (see
// the 'worklet' directive) — a drag only counts as a rating once the card is
// revealed, matching the tap-to-rate buttons' own reveal gate.
export function shouldRateFromSwipe(
  revealed: boolean,
  translationX: number,
  velocityX: number,
  threshold: number,
  flickVelocity: number
): boolean {
  return swipeDirectionFromGesture(
    revealed,
    translationX,
    velocityX,
    threshold,
    flickVelocity
  ) !== null;
}

// A deliberate long drag wins over a late flick in the opposite direction.
// This makes the outcome match where the user visibly left the card.
export function swipeDirectionFromGesture(
  revealed: boolean,
  translationX: number,
  velocityX: number,
  threshold: number,
  flickVelocity: number
): 1 | -1 | null {
  'worklet';
  if (!revealed) return null;
  if (Math.abs(translationX) > threshold) return translationX > 0 ? 1 : -1;
  if (Math.abs(velocityX) > flickVelocity) return velocityX > 0 ? 1 : -1;
  return null;
}

export function recordStudySession(state: AppState, today: string): AppState {
  const { lastStudyDate, count, graceUsedOn } = state.streak;
  if (lastStudyDate === today) return state;
  if (lastStudyDate === addDays(today, -1)) {
    return {
      ...state,
      streak: { ...state.streak, count: count + 1, lastStudyDate: today },
    };
  }
  // Exactly one missed day: forgive it by consuming the grace day, available
  // at most once every 7 days. graceUsedOn === today marks "grace just used"
  // so Home can explain why the streak survived.
  const graceAvailable = !graceUsedOn || addDays(graceUsedOn, 7) <= today;
  if (lastStudyDate === addDays(today, -2) && graceAvailable) {
    return {
      ...state,
      streak: { count: count + 1, lastStudyDate: today, graceUsedOn: today },
    };
  }
  return {
    ...state,
    streak: { ...state.streak, count: 1, lastStudyDate: today },
  };
}

// Every word the user has started learning (has an SRS record). Practice mode
// drills these without touching the schedule — the caller must not persist
// ratings from a practice session.
export function buildPracticeWords(state: AppState): Word[] {
  return Object.keys(state.progress)
    .map(wordById)
    .filter((w): w is Word => w !== undefined);
}
