import { memo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { getCategoryLabel } from '../../../constants/categories';
import { AppText } from '../../../shared/components/AppText';
import { formatCurrency } from '../../../shared/utils/currency';
import { formatShortDate } from '../../../shared/utils/dates';
import { theme } from '../../../theme';
import type { Expense } from '../types/expense.types';

/** Props for a single optimized expense list record. */
export interface ExpenseRowProps { expense: Expense; onPress: (expense: Expense) => void; }

/** Renders a compact, scan-friendly expense row. */
export const ExpenseRow = memo(function ExpenseRow({ expense, onPress }: ExpenseRowProps) {
  return (
    <Pressable onPress={() => onPress(expense)} style={({ pressed }) => [styles.row, pressed && styles.pressed]}>
      <View style={styles.copy}><AppText variant="bodyStrong">{expense.title}</AppText><AppText color={theme.colors.textMuted} variant="caption">{getCategoryLabel(expense.category)} | {formatShortDate(expense.occurredAt)}</AppText></View>
      <AppText variant="bodyStrong">{formatCurrency(expense.amount)}</AppText>
    </Pressable>
  );
});

const styles = StyleSheet.create({
  row: { alignItems: 'center', backgroundColor: theme.colors.surface, borderBottomColor: theme.colors.border, borderBottomWidth: 1, flexDirection: 'row', height: 72, justifyContent: 'space-between', paddingHorizontal: theme.spacing.md },
  copy: { flex: 1, gap: theme.spacing.xxs },
  pressed: { backgroundColor: theme.colors.surfaceMuted },
});
