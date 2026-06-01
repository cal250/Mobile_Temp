import type { ExpenseCategory } from '../features/expenses/types/expense.types';

/** Stable category values shared by schemas and UI metadata. */
export const expenseCategoryValues = ['bills', 'entertainment', 'food', 'health', 'shopping', 'transport', 'travel', 'other'] as const;

/** Display metadata for supported expense categories. */
export const expenseCategories: ReadonlyArray<{ label: string; value: ExpenseCategory }> = [
  { label: 'Bills', value: 'bills' },
  { label: 'Entertainment', value: 'entertainment' },
  { label: 'Food', value: 'food' },
  { label: 'Health', value: 'health' },
  { label: 'Shopping', value: 'shopping' },
  { label: 'Transport', value: 'transport' },
  { label: 'Travel', value: 'travel' },
  { label: 'Other', value: 'other' },
];

/** Returns a readable category name for UI labels. */
export function getCategoryLabel(category: ExpenseCategory): string {
  return expenseCategories.find((item) => item.value === category)?.label ?? 'Other';
}
