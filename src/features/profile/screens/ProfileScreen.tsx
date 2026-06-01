import { StyleSheet, View } from 'react-native';

import { AppText } from '../../../shared/components/AppText';
import { Button } from '../../../shared/components/Button';
import { Card } from '../../../shared/components/Card';
import { Screen } from '../../../shared/components/Screen';
import { queryClient } from '../../../app/queryClient';
import { useAuthStore } from '../../../store/auth.store';
import { usePreferencesStore } from '../../../store/preferences.store';
import { formatCurrency } from '../../../shared/utils/currency';
import { theme } from '../../../theme';

/** Presents the current profile, budget preference, and logout command. */
export function ProfileScreen() {
  const session = useAuthStore((state) => state.session);
  const signOut = useAuthStore((state) => state.signOut);
  const monthlyBudget = usePreferencesStore((state) => state.monthlyBudget);
  const logout = async () => { await signOut(); queryClient.clear(); };
  return <Screen style={styles.screen}><View style={styles.heading}><AppText variant="heading">Profile</AppText><AppText color={theme.colors.textMuted}>Your FlowFinance account.</AppText></View><Card style={styles.card}><AppText variant="title">{session?.user.displayName ?? 'FlowFinance user'}</AppText><AppText color={theme.colors.textMuted}>{session?.user.username}</AppText></Card><Card style={styles.card}><AppText color={theme.colors.textMuted} variant="caption">Monthly budget</AppText><AppText variant="title">{formatCurrency(monthlyBudget)}</AppText></Card><Button label="Sign out" onPress={() => void logout()} /></Screen>;
}

const styles = StyleSheet.create({ screen: { gap: theme.spacing.lg }, heading: { gap: theme.spacing.xxs }, card: { gap: theme.spacing.xxs } });
