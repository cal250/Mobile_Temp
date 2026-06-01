import { create } from 'zustand';

import type { AuthSession, UserProfile } from '../features/auth/types/auth.types';
import { getStoredValue, removeStoredValue, setStoredValue } from '../services/storage';

const SESSION_KEY = 'flow-finance.session';

/** Client authentication state and actions. */
export interface AuthState {
  session: AuthSession | null;
  isHydrated: boolean;
  hydrate: () => Promise<void>;
  signIn: (user: UserProfile) => Promise<void>;
  signOut: () => Promise<void>;
}

/** Persisted authentication store used by navigation and feature hooks. */
export const useAuthStore = create<AuthState>((set) => ({
  session: null,
  isHydrated: false,
  hydrate: async () => {
    try {
      const session = await getStoredValue<AuthSession>(SESSION_KEY);
      set({ session, isHydrated: true });
    } catch {
      set({ session: null, isHydrated: true });
    }
  },
  signIn: async (user) => {
    const session = { user, authenticatedAt: new Date().toISOString() };
    await setStoredValue(SESSION_KEY, session);
    set({ session });
  },
  signOut: async () => {
    await removeStoredValue(SESSION_KEY);
    set({ session: null });
  },
}));
