import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm } from 'react-hook-form';
import { Pressable, StyleSheet, View } from 'react-native';

import { expenseCategories } from '../../../constants/categories';
import { AppText } from '../../../shared/components/AppText';
import { Button } from '../../../shared/components/Button';
import { TextField } from '../../../shared/components/TextField';
import { getTodayInputValue } from '../../../shared/utils/dates';
import { theme } from '../../../theme';
import { expenseSchema, type ExpenseFormValues } from '../schemas/expense.schema';

/** Props for the validated expense creation form. */
export interface ExpenseFormProps { isLoading?: boolean; onSubmit: (values: ExpenseFormValues) => void; }

/** Renders validated fields used to create an expense. */
export function ExpenseForm({ isLoading, onSubmit }: ExpenseFormProps) {
  const { control, handleSubmit } = useForm<ExpenseFormValues>({ defaultValues: { amount: 0, category: 'food', notes: '', occurredAt: getTodayInputValue(), title: '' }, resolver: zodResolver(expenseSchema) });
  return <View style={styles.form}>
    <Controller control={control} name="title" render={({ field, fieldState }) => <TextField error={fieldState.error?.message} label="Description" onBlur={field.onBlur} onChangeText={field.onChange} placeholder="Groceries" value={field.value} />} />
    <Controller control={control} name="amount" render={({ field, fieldState }) => <TextField error={fieldState.error?.message} keyboardType="decimal-pad" label="Amount" onBlur={field.onBlur} onChangeText={field.onChange} placeholder="0.00" value={String(field.value || '')} />} />
    <Controller control={control} name="category" render={({ field }) => <View style={styles.group}><AppText variant="label">Category</AppText><View style={styles.categories}>{expenseCategories.map((category) => <Pressable key={category.value} onPress={() => field.onChange(category.value)} style={[styles.category, field.value === category.value && styles.selected]}><AppText color={field.value === category.value ? theme.colors.surface : theme.colors.textMuted} variant="caption">{category.label}</AppText></Pressable>)}</View></View>} />
    <Controller control={control} name="occurredAt" render={({ field, fieldState }) => <TextField error={fieldState.error?.message} label="Date" onBlur={field.onBlur} onChangeText={field.onChange} placeholder="YYYY-MM-DD" value={field.value} />} />
    <Controller control={control} name="notes" render={({ field, fieldState }) => <TextField error={fieldState.error?.message} label="Notes" multiline onBlur={field.onBlur} onChangeText={field.onChange} placeholder="Optional" value={field.value} />} />
    <Button isLoading={isLoading} label="Add expense" onPress={handleSubmit(onSubmit)} />
  </View>;
}

const styles = StyleSheet.create({ form: { gap: theme.spacing.md }, group: { gap: theme.spacing.xs }, categories: { flexDirection: 'row', flexWrap: 'wrap', gap: theme.spacing.xs }, category: { borderColor: theme.colors.border, borderRadius: theme.radii.pill, borderWidth: 1, paddingHorizontal: theme.spacing.sm, paddingVertical: theme.spacing.xs }, selected: { backgroundColor: theme.colors.primary, borderColor: theme.colors.primary } });
