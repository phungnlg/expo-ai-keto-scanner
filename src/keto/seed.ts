import { ratingFor } from './rating';
import type { MealEntry, Profile } from './types';

// Demo seeding for screenshots/recordings only. Enabled by EXPO_PUBLIC_SEED_DEMO=1.
// Never runs in a normal/production build (flag unset -> SEED_DEMO is false).
export const SEED_DEMO = process.env.EXPO_PUBLIC_SEED_DEMO === '1';

// hoursAgo orders the day so the running net-carb total yields a green -> amber
// -> red spread against a 20 g goal (well within, then close, then over).
const SAMPLES = [
  { name: 'Avocado + eggs', carbs: 9, fiber: 7, fat: 28, protein: 14, calories: 340, netCarbs: 2, hoursAgo: 8 },
  { name: 'Bunless cheeseburger', carbs: 6, fiber: 1, fat: 32, protein: 28, calories: 430, netCarbs: 5, hoursAgo: 6 },
  { name: 'Greek yogurt + berries', carbs: 17, fiber: 3, fat: 9, protein: 16, calories: 220, netCarbs: 14, hoursAgo: 3 },
  { name: 'Pizza slice', carbs: 36, fiber: 2, fat: 12, protein: 14, calories: 310, netCarbs: 34, hoursAgo: 1 },
];

export function seedEntries(goal: number): MealEntry[] {
  const now = Date.now();
  let running = 0;
  // Oldest first so ratings reflect accumulating net carbs against the goal.
  const ordered = [...SAMPLES].sort((a, b) => b.hoursAgo - a.hoursAgo);
  const built = ordered.map((s) => {
    const remaining = Math.max(0, goal - running);
    const rating = ratingFor(s.netCarbs, remaining);
    running += s.netCarbs;
    const { hoursAgo, ...macros } = s;
    return { ...macros, rating, createdAt: now - hoursAgo * 3600_000 } as MealEntry;
  });
  // Newest first to match addEntry ordering used everywhere else.
  return built.reverse();
}

export const seedProfile: Profile = { carbGoal: 20, onboarded: true };
