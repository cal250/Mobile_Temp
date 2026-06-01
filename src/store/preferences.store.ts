import { create } from 'zustand';

import { DEFAULT_MONTHLY_BUDGET } from '../constants/budget';
import type { ThemeMode } from '../theme';
import { getStoredValue, setStoredValue } from '../services/storage';

const PREFERENCES_KEY = 'flow-finance.preferences';

/** User-adjustable preferences persisted on the device. */
export interface Preferences {
  monthlyBudget: number;
  themeMode: ThemeMode;
}

/** Preference state and persistence actions. */
export interface PreferencesState extends Preferences {
  isHydrated: boolean;
  hydrate: () => Promise<void>;
  updateMonthlyBudget: (monthlyBudget: number) => Promise<void>;
  updateThemeMode: (themeMode: ThemeMode) => Promise<void>;
}

const defaults: Preferences = { monthlyBudget: DEFAULT_MONTHLY_BUDGET, themeMode: 'light' };

/** Persisted preferences store for budget configuration and future theming. */
export const usePreferencesStore = create<PreferencesState>((set, get) => ({
  ...defaults,
  isHydrated: false,
  hydrate: async () => {
    try {
      const stored = await getStoredValue<Preferences>(PREFERENCES_KEY);
      set({ ...normalizePreferences(stored), isHydrated: true });
    } catch {
      set({ ...defaults, isHydrated: true });
    }
  },
  updateMonthlyBudget: async (monthlyBudget) => persist({ ...get(), monthlyBudget }, set),
  updateThemeMode: async (themeMode) => persist({ ...get(), themeMode }, set),
}));

async function persist(preferences: Preferences, set: (value: Partial<PreferencesState>) => void) {
  const value = { monthlyBudget: preferences.monthlyBudget, themeMode: preferences.themeMode };
  await setStoredValue(PREFERENCES_KEY, value);
  set(value);
}

function normalizePreferences(preferences: Preferences | null): Preferences {
  if (!preferences || !Number.isFinite(preferences.monthlyBudget) || preferences.monthlyBudget <= 0) {
    return defaults;
  }
  return preferences.themeMode === 'dark' ? preferences : { ...preferences, themeMode: 'light' };
}
