export interface Profile {
  carbGoal: number;
  onboarded: boolean;
}

export type KetoRating = 'green' | 'amber' | 'red';

export interface MealMacros {
  name: string;
  carbs: number;
  fiber: number;
  fat: number;
  protein: number;
  calories: number;
  netCarbs: number;
}

export interface MealEntry extends MealMacros {
  rating: KetoRating;
  imageUri?: string;
  createdAt: number;
}
