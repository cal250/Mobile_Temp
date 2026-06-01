import { useMutation, useQueryClient } from '@tanstack/react-query';

import type { CreateExpenseInput } from '../types/expense.types';
import { createExpense, deleteExpense } from '../api/expenses.service';
import { expenseQueryKeys } from '../api/expenseQueryKeys';

/** Creates an expense and refreshes cached expense collections. */
export function useCreateExpense() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: CreateExpenseInput) => createExpense(input),
    onSuccess: (expense) => {
      queryClient.setQueryData(expenseQueryKeys.detail(expense.id), expense);
      void queryClient.invalidateQueries({ queryKey: expenseQueryKeys.lists() });
    },
  });
}

/** Deletes an expense and removes stale cached records. */
export function useDeleteExpense() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deleteExpense(id),
    onSuccess: (_, id) => {
      queryClient.removeQueries({ queryKey: expenseQueryKeys.detail(id) });
      void queryClient.invalidateQueries({ queryKey: expenseQueryKeys.lists() });
    },
  });
}
