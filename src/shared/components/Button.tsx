import { ActivityIndicator, Pressable, StyleSheet } from 'react-native';

import { theme } from '../../theme';
import { AppText } from './AppText';

/** Props for the primary command button. */
export interface ButtonProps {
  label: string;
  onPress: () => void;
  isLoading?: boolean;
  disabled?: boolean;
}

/** Renders a theme-aligned primary action with a stable loading state. */
export function Button({ disabled, isLoading = false, label, onPress }: ButtonProps) {
  const isDisabled = disabled || isLoading;

  return (
    <Pressable
      accessibilityRole="button"
      disabled={isDisabled}
      onPress={onPress}
      style={({ pressed }) => [styles.button, isDisabled && styles.disabled, pressed && styles.pressed]}
    >
      {isLoading ? <ActivityIndicator color={theme.colors.surface} /> : <AppText color={theme.colors.surface} variant="bodyStrong">{label}</AppText>}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: { alignItems: 'center', backgroundColor: theme.colors.primary, borderRadius: theme.radii.md, height: 52, justifyContent: 'center' },
  disabled: { opacity: 0.55 },
  pressed: { opacity: 0.82 },
});
