import { StyleSheet, View } from 'react-native';

import { theme } from '../../theme';
import { Button } from './Button';
import { AppText } from './AppText';

/** Props for a recoverable error state. */
export interface ErrorStateProps { message: string; onRetry?: () => void; }

/** Renders a user-safe error with an optional retry command. */
export function ErrorState({ message, onRetry }: ErrorStateProps) {
  return <View style={styles.state}><AppText color={theme.colors.danger} variant="title">Unable to load</AppText><AppText color={theme.colors.textMuted}>{message}</AppText>{onRetry ? <Button label="Try again" onPress={onRetry} /> : null}</View>;
}

const styles = StyleSheet.create({ state: { gap: theme.spacing.md, paddingVertical: theme.spacing.xl } });
