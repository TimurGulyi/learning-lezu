import { Rating, WordProgress } from './types';

export function todayStr(): string {
  const d = new Date();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${m}-${day}`;
}

export function addDays(dateStr: string, days: number): string {
  const [y, m, d] = dateStr.split('-').map(Number);
  const date = new Date(y, m - 1, d + days);
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  const dd = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${mm}-${dd}`;
}

const clampEase = (e: number) => Math.min(3.0, Math.max(1.3, e));

const MAX_INTERVAL = 365;
const capInterval = (n: number) => Math.min(MAX_INTERVAL, n);

export function schedule(
  prev: WordProgress | undefined,
  wordId: string,
  rating: Rating,
  today: string
): WordProgress {
  const reps = prev?.reps ?? 0;
  const ease = prev?.ease ?? 2.5;
  const interval = prev?.interval ?? 0;

  if (rating === 'again') {
    return { wordId, reps: 0, ease: clampEase(ease - 0.2), interval: 0, due: today };
  }

  if (rating === 'hard') {
    const next = capInterval(Math.max(interval + 1, Math.round(interval * 1.2)));
    return {
      wordId,
      reps: reps + 1,
      ease: clampEase(ease - 0.15),
      interval: next,
      due: addDays(today, next),
    };
  }

  const newReps = reps + 1;
  let next: number;
  if (newReps === 1) next = 1;
  else if (newReps === 2) next = 2;
  else if (newReps === 3) next = 7;
  else next = Math.round(interval * ease);

  if (rating === 'easy') {
    next = capInterval(Math.max(next + 1, Math.round(next * 1.3)));
    return {
      wordId,
      reps: newReps,
      ease: clampEase(ease + 0.15),
      interval: next,
      due: addDays(today, next),
    };
  }

  next = capInterval(next);
  return { wordId, reps: newReps, ease: clampEase(ease), interval: next, due: addDays(today, next) };
}
