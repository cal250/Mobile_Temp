import type { DashboardMetrics, TrendPoint } from '../features/dashboard/types/dashboard.types';
import type { Expense } from '../features/expenses/types/expense.types';

/** Returns expense records occurring within the reference calendar month. */
export function selectMonthlyExpenses(expenses: Expense[], referenceDate = new Date()): Expense[] {
  return expenses.filter((expense) => {
    const date = new Date(expense.occurredAt);
    return date.getFullYear() === referenceDate.getFullYear() && date.getMonth() === referenceDate.getMonth();
  });
}

/** Aggregates expense values into a chronological daily spending trend. */
export function calculateSpendingTrend(expenses: Expense[]): TrendPoint[] {
  const totals = new Map<string, number>();
  expenses.forEach((expense) => totals.set(expense.occurredAt.slice(0, 10), (totals.get(expense.occurredAt.slice(0, 10)) ?? 0) + expense.amount));
  return [...totals.entries()].sort(([left], [right]) => left.localeCompare(right)).map(([date, amount]) => ({ amount, date }));
}

/** Calculates dashboard values for expenses within the active month. */
export function calculateDashboardMetrics(expenses: Expense[], monthlyBudget: number, referenceDate = new Date()): DashboardMetrics {
  const currentExpenses = selectMonthlyExpenses(expenses, referenceDate);
  const totalSpending = currentExpenses.reduce((total, expense) => total + expense.amount, 0);
  const largestExpense = currentExpenses.reduce<Expense | undefined>((largest, expense) => !largest || expense.amount > largest.amount ? expense : largest, undefined);
  return {
    largestExpense,
    remainingBudget: monthlyBudget - totalSpending,
    spendingTrend: calculateSpendingTrend(currentExpenses),
    totalSpending,
    transactionCount: currentExpenses.length,
  };
}

/** Calculates the percentage of the available budget already consumed. */
export function calculateBudgetUtilization(spent: number, monthlyBudget: number): number {
  return monthlyBudget > 0 ? Math.max(0, (spent / monthlyBudget) * 100) : 0;
}
