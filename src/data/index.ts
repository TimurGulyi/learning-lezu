import { Category } from '../types';
import { food } from './food';
import { family } from './family';
import { travel } from './travel';
import { animals } from './animals';
import { colors } from './colors';
import { numbers } from './numbers';
import { time } from './time';
import { body } from './body';
import { home } from './home';
import { verbs } from './verbs';
import { nature } from './nature';
import { clothes } from './clothes';
import { essentials } from './essentials';

export const CATEGORIES: Category[] = [
  food,
  family,
  travel,
  animals,
  colors,
  numbers,
  time,
  body,
  home,
  verbs,
  essentials,
  clothes,
  nature,
];

export { ALPHABET } from './alphabet';
export type { Letter } from './alphabet';

export function wordById(id: string) {
  for (const c of CATEGORIES) {
    const w = c.words.find((w) => w.id === id);
    if (w) return w;
  }
  return undefined;
}
