/** Stable React Query keys for expense server state. */
export const expenseQueryKeys = {
  all: ['expenses'] as const,
  lists: () => [...expenseQueryKeys.all, 'list'] as const,
  detail: (id: string) => [...expenseQueryKeys.all, 'detail', id] as const,
};
