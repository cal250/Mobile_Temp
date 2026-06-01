import type { ViewStyle } from 'react-native';

import { darkColors, lightColors, type ThemeColors } from './colors';
import { spacing } from './spacing';
import { typography } from './typography';

/** Theme mode supported by the application foundation. */
export type ThemeMode = 'light' | 'dark';

/** Complete visual token contract consumed by styled components. */
export interface AppTheme {
  colors: ThemeColors;
  spacing: typeof spacing;
  typography: typeof typography;
  radii: typeof radii;
  shadows: typeof shadows;
}

/** Border radius scale for restrained fintech surfaces. */
export const radii = {
  sm: 4,
  md: 8,
  pill: 999,
} as const;

/** Platform-neutral shadows for elevated interactive surfaces. */
export const shadows: Record<'card' | 'floating', ViewStyle> = {
  card: {
    elevation: 2,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 3,
  },
  floating: {
    elevation: 5,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
  },
};

/** Returns centralized visual tokens for the requested theme mode. */
export function createTheme(mode: ThemeMode = 'light'): AppTheme {
  return {
    colors: mode === 'dark' ? darkColors : lightColors,
    spacing,
    typography,
    radii,
    shadows,
  };
}

/** Default theme used until persisted theme preferences are introduced. */
export const theme = createTheme();
