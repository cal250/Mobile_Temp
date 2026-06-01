import { StyleSheet, View } from 'react-native';

import { AppText } from '../../../shared/components/AppText';
import { Screen } from '../../../shared/components/Screen';
import { theme } from '../../../theme';
import { LoginForm } from '../components/LoginForm';

/** Presents the FlowFinance authentication entry point. */
export function LoginScreen() {
  return (
    <Screen style={styles.screen}>
      <View style={styles.brand}>
        <View style={styles.mark}><AppText color={theme.colors.surface} variant="title">F</AppText></View>
        <AppText variant="heading">FlowFinance</AppText>
      </View>
      <View style={styles.content}>
        <View style={styles.copy}>
          <AppText variant="display">Welcome back</AppText>
          <AppText color={theme.colors.textMuted}>Sign in to review your spending, budgets, and financial insights.</AppText>
        </View>
        <LoginForm />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  screen: { justifyContent: 'space-between', paddingVertical: theme.spacing.xl },
  brand: { alignItems: 'center', flexDirection: 'row', gap: theme.spacing.sm },
  mark: { alignItems: 'center', backgroundColor: theme.colors.primary, borderRadius: theme.radii.md, height: 40, justifyContent: 'center', width: 40 },
  content: { gap: theme.spacing.xl },
  copy: { gap: theme.spacing.xs },
});
