import type { Expense, ExpenseFilters, ExpenseSort } from '../types/expense.types';

/** Applies search, category filtering, and stable ordering to expense records. */
export function selectExpenses(expenses: Expense[], filters: ExpenseFilters, sort: ExpenseSort): Expense[] {
  const query = filters.query.trim().toLowerCase();
  const filtered = expenses.filter((expense) => {
    const matchesCategory = filters.category === 'all' || expense.category === filters.category;
    const matchesQuery = !query || `${expense.title} ${expense.notes ?? ''}`.toLowerCase().includes(query);
    return matchesCategory && matchesQuery;
  });

  return [...filtered].sort((left, right) => {
    const direction = sort.direction === 'asc' ? 1 : -1;
    if (sort.field === 'amount') return (left.amount - right.amount) * direction;
    if (sort.field === 'title') return left.title.localeCompare(right.title) * direction;
    return left.occurredAt.localeCompare(right.occurredAt) * direction;
  });
}
