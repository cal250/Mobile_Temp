import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm } from 'react-hook-form';
import { StyleSheet, View } from 'react-native';

import { Button } from '../../../shared/components/Button';
import { TextField } from '../../../shared/components/TextField';
import { theme } from '../../../theme';
import { getLoginErrorMessage, useLogin } from '../hooks/useLogin';
import { loginSchema, type LoginFormValues } from '../schemas/login.schema';
import { AppText } from '../../../shared/components/AppText';

/** Renders validated login controls and submits credentials. */
export function LoginForm() {
  const login = useLogin();
  const { control, handleSubmit } = useForm<LoginFormValues>({
    defaultValues: { username: 'demo@flowfinance.app', password: 'demo' },
    resolver: zodResolver(loginSchema),
  });

  return (
    <View style={styles.form}>
      <Controller control={control} name="username" render={({ field, fieldState }) => (
        <TextField autoCapitalize="none" autoComplete="email" error={fieldState.error?.message} keyboardType="email-address" label="Email" onBlur={field.onBlur} onChangeText={field.onChange} placeholder="you@example.com" value={field.value} />
      )} />
      <Controller control={control} name="password" render={({ field, fieldState }) => (
        <TextField autoCapitalize="none" autoComplete="password" error={fieldState.error?.message} label="Password" onBlur={field.onBlur} onChangeText={field.onChange} placeholder="Enter your password" secureTextEntry value={field.value} />
      )} />
      {login.error ? <AppText color={theme.colors.danger} variant="caption">{getLoginErrorMessage(login.error)}</AppText> : null}
      <Button isLoading={login.isPending} label="Sign in" onPress={handleSubmit((values) => login.mutate(values))} />
    </View>
  );
}

const styles = StyleSheet.create({ form: { gap: theme.spacing.md } });
