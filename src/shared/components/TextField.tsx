import { StyleSheet, TextInput, View, type TextInputProps } from 'react-native';

import { theme } from '../../theme';
import { AppText } from './AppText';

/** Props for a labeled application text input. */
export interface TextFieldProps extends TextInputProps {
  label: string;
  error?: string;
}

/** Renders a labeled input with accessible validation feedback. */
export function TextField({ error, label, style, ...props }: TextFieldProps) {
  return (
    <View style={styles.wrapper}>
      <AppText variant="label">{label}</AppText>
      <TextInput
        {...props}
        accessibilityLabel={label}
        placeholderTextColor={theme.colors.textMuted}
        style={[styles.input, error && styles.inputError, style]}
      />
      {error ? <AppText color={theme.colors.danger} variant="caption">{error}</AppText> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { gap: theme.spacing.xs },
  input: { backgroundColor: theme.colors.surface, borderColor: theme.colors.border, borderRadius: theme.radii.md, borderWidth: 1, color: theme.colors.text, fontSize: 16, height: 52, paddingHorizontal: theme.spacing.md },
  inputError: { borderColor: theme.colors.danger },
});
