import { items } from './data';

export function openCase() {
  const random = Math.random() * 100;

  if (random < 1) return items[0];
  if (random < 6) return items[1];
  if (random < 21) return items[2];

  return items[3];
}