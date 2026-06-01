import type { PropsWithChildren } from 'react';
import { SafeAreaView, StyleSheet, View, type ViewProps } from 'react-native';

import { theme } from '../../theme';

/** Props for a standard safe-area application screen. */
export interface ScreenProps extends ViewProps {
  padded?: boolean;
}

/** Renders a full-screen safe-area container with optional standard padding. */
export function Screen({ children, padded = true, style, ...props }: PropsWithChildren<ScreenProps>) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View {...props} style={[styles.content, padded && styles.padded, style]}>{children}</View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { backgroundColor: theme.colors.background, flex: 1 },
  content: { flex: 1 },
  padded: { padding: theme.spacing.lg },
});
