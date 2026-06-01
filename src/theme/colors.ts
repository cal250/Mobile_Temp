/** Semantic color tokens used by application themes. */
export interface ThemeColors {
  primary: string;
  success: string;
  warning: string;
  danger: string;
  background: string;
  surface: string;
  surfaceMuted: string;
  text: string;
  textMuted: string;
  border: string;
  chart: readonly string[];
}

/** Light color palette for the initial FlowFinance experience. */
export const lightColors: ThemeColors = {
  primary: '#2563EB',
  success: '#10B981',
  warning: '#F59E0B',
  danger: '#EF4444',
  background: '#F8FAFC',
  surface: '#FFFFFF',
  surfaceMuted: '#F1F5F9',
  text: '#0F172A',
  textMuted: '#64748B',
  border: '#E2E8F0',
  chart: ['#2563EB', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#06B6D4'],
};

/** Dark color palette reserved for theme preference support. */
export const darkColors: ThemeColors = {
  primary: '#60A5FA',
  success: '#34D399',
  warning: '#FBBF24',
  danger: '#F87171',
  background: '#0F172A',
  surface: '#1E293B',
  surfaceMuted: '#334155',
  text: '#F8FAFC',
  textMuted: '#94A3B8',
  border: '#475569',
  chart: ['#60A5FA', '#34D399', '#FBBF24', '#F87171', '#A78BFA', '#22D3EE'],
};
