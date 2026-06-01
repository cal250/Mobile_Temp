import { useQuery } from '@tanstack/react-query';

import { expenseQueryKeys } from '../api/expenseQueryKeys';
import { getExpense, getExpenses } from '../api/expenses.service';

/** Loads and caches the complete expense collection. */
export function useExpenses() {
  return useQuery({ queryFn: getExpenses, queryKey: expenseQueryKeys.lists() });
}

/** Loads and caches an expense detail record. */
export function useExpense(id: string) {
  return useQuery({ queryFn: () => getExpense(id), queryKey: expenseQueryKeys.detail(id) });
}
