import type { Expense } from '../../expenses/types/expense.types';

/** Snapshot of the core dashboard values for the active month. */
export interface DashboardMetrics {
  totalSpending: number;
  remainingBudget: number;
  largestExpense?: Expense;
  transactionCount: number;
  spendingTrend: TrendPoint[];
}

/** Amount spent on a calendar day. */
export interface TrendPoint {
  date: string;
  amount: number;
}
