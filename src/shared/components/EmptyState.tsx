import { StyleSheet, View } from 'react-native';

import { theme } from '../../theme';
import { AppText } from './AppText';

/** Props for a compact list empty state. */
export interface EmptyStateProps { title: string; message: string; }

/** Renders a helpful message when a collection has no visible records. */
export function EmptyState({ message, title }: EmptyStateProps) {
  return <View style={styles.state}><AppText variant="title">{title}</AppText><AppText color={theme.colors.textMuted}>{message}</AppText></View>;
}

const styles = StyleSheet.create({ state: { alignItems: 'center', gap: theme.spacing.xs, padding: theme.spacing.xl } });
