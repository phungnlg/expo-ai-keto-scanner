import type { MealEntry } from '@/src/keto/types';

function isToday(ts: number) {
  const d = new Date(ts); const n = new Date();
  return d.getFullYear() === n.getFullYear() && d.getMonth() === n.getMonth() && d.getDate() === n.getDate();
}

export function todayTotals(entries: MealEntry[]) {
  return entries
    .filter((e) => isToday(e.createdAt))
    .reduce(
      (s, e) => ({
        netCarbs: s.netCarbs + e.netCarbs,
        carbs: s.carbs + e.carbs,
        fat: s.fat + e.fat,
        protein: s.protein + e.protein,
        calories: s.calories + e.calories,
      }),
      { netCarbs: 0, carbs: 0, fat: 0, protein: 0, calories: 0 }
    );
}
