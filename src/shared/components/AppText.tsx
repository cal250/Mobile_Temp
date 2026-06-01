import type { PropsWithChildren } from 'react';
import { StyleSheet, Text, type TextProps } from 'react-native';

import { theme } from '../../theme';

/** Supported text styles aligned to the theme hierarchy. */
export type AppTextVariant = keyof typeof theme.typography;

/** Props for themed application text. */
export interface AppTextProps extends TextProps {
  variant?: AppTextVariant;
  color?: string;
}

/** Renders accessible text using a centralized typography role. */
export function AppText({
  children,
  color = theme.colors.text,
  style,
  variant = 'body',
  ...props
}: PropsWithChildren<AppTextProps>) {
  return (
    <Text {...props} style={[styles.base, theme.typography[variant], { color }, style]}>
      {children}
    </Text>
  );
}

const styles = StyleSheet.create({ base: { letterSpacing: 0 } });
