import { NavigationContainer } from '@react-navigation/native';
import { ActivityIndicator, StyleSheet, View } from 'react-native';

import { LoginScreen } from '../features/auth/screens/LoginScreen';
import { useAppBootstrap } from '../hooks/useAppBootstrap';
import { useAuthStore } from '../store/auth.store';
import { theme } from '../theme';
import { AppTabs } from './AppTabs';

/** Chooses the authenticated or login tree after persisted state hydration. */
export function RootNavigator() {
  const isReady = useAppBootstrap();
  const session = useAuthStore((state) => state.session);
  if (!isReady) return <View style={styles.loading}><ActivityIndicator color={theme.colors.primary} /></View>;
  return <NavigationContainer>{session ? <AppTabs /> : <LoginScreen />}</NavigationContainer>;
}

const styles = StyleSheet.create({ loading: { alignItems: 'center', backgroundColor: theme.colors.background, flex: 1, justifyContent: 'center' } });
