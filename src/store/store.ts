import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { MealEntry, Profile } from '@/src/keto/types';
import { SEED_DEMO, seedEntries, seedProfile } from '@/src/keto/seed';

const FREE_DAILY_LIMIT = 5;
const KEY = 'keto/v1';

interface State {
  profile: Profile;
  entries: MealEntry[];
  isPremium: boolean;
  hydrate: () => Promise<void>;
  setProfile: (p: Partial<Profile>) => void;
  setPremium: (v: boolean) => void;
  addEntry: (e: MealEntry) => void;
  consumeScan: () => boolean;
  todayUsage: () => number;
  todayNetCarbs: () => number;
  scanLimit: () => number;
}

function isSameDay(a: number, b: number) {
  const A = new Date(a); const B = new Date(b);
  return A.getFullYear() === B.getFullYear() && A.getMonth() === B.getMonth() && A.getDate() === B.getDate();
}

export const useStore = create<State>((set, get) => ({
  profile: { carbGoal: 20, onboarded: false },
  entries: [],
  isPremium: false,
  hydrate: async () => {
    const raw = await AsyncStorage.getItem(KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      set({ profile: parsed.profile ?? get().profile, entries: parsed.entries ?? [], isPremium: !!parsed.isPremium });
      return;
    }
    // Demo-only: pre-populate sample meals so the dashboard/history render with
    // content for screenshots. Inert unless EXPO_PUBLIC_SEED_DEMO=1 is set.
    if (SEED_DEMO) {
      set({ profile: seedProfile, entries: seedEntries(seedProfile.carbGoal) });
      void persist(get);
    }
  },
  setProfile: (p) => {
    const next = { ...get().profile, ...p };
    set({ profile: next });
    void persist(get);
  },
  setPremium: (v) => {
    set({ isPremium: v });
    void persist(get);
  },
  addEntry: (e) => {
    set({ entries: [e, ...get().entries] });
    void persist(get);
  },
  consumeScan: () => {
    if (get().isPremium) return true;
    return get().todayUsage() < FREE_DAILY_LIMIT;
  },
  todayUsage: () => get().entries.filter((e) => isSameDay(e.createdAt, Date.now())).length,
  todayNetCarbs: () =>
    get().entries.filter((e) => isSameDay(e.createdAt, Date.now())).reduce((s, e) => s + e.netCarbs, 0),
  scanLimit: () => (get().isPremium ? Infinity : FREE_DAILY_LIMIT),
}));

async function persist(get: () => State) {
  const { profile, entries, isPremium } = get();
  await AsyncStorage.setItem(KEY, JSON.stringify({ profile, entries, isPremium }));
}
