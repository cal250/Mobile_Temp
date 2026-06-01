import { useEffect } from 'react';

import { useAuthStore } from '../store/auth.store';
import { usePreferencesStore } from '../store/preferences.store';

/** Hydrates persisted app state and reports when navigation can render safely. */
export function useAppBootstrap(): boolean {
  const authHydrated = useAuthStore((state) => state.isHydrated);
  const hydrateAuth = useAuthStore((state) => state.hydrate);
  const preferencesHydrated = usePreferencesStore((state) => state.isHydrated);
  const hydratePreferences = usePreferencesStore((state) => state.hydrate);

  useEffect(() => {
    void Promise.all([hydrateAuth(), hydratePreferences()]);
  }, [hydrateAuth, hydratePreferences]);

  return authHydrated && preferencesHydrated;
}
