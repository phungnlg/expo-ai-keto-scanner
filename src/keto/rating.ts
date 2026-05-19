import type { KetoRating } from './types';

export function ratingFor(netCarbs: number, remainingGoal: number): KetoRating {
  if (netCarbs <= remainingGoal) return 'green';
  if (netCarbs <= remainingGoal * 1.5) return 'amber';
  return 'red';
}
