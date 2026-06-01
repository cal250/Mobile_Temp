import type { ExpenseCategory } from '../../expenses/types/expense.types';
import type { TrendPoint } from '../../dashboard/types/dashboard.types';

/** Spending total and proportional share for a category. */
export interface CategorySpending {
  category: ExpenseCategory;
  amount: number;
  percentage: number;
}

/** Forecast values describing monthly budget consumption. */
export interface BudgetForecast {
  monthlyBudget: number;
  spent: number;
  remaining: number;
  utilizationPercentage: number;
  dailyBurnRate: number;
  projectedSpend: number;
  projectedOverage: number;
}

/** Severity assigned to a budget intelligence message. */
export type BudgetWarningLevel = 'info' | 'warning' | 'danger';

/** Actionable message derived from budget performance. */
export interface BudgetWarning {
  level: BudgetWarningLevel;
  message: string;
}

/** Complete analytics model rendered by the insights experience. */
export interface AnalyticsSnapshot {
  trend: TrendPoint[];
  categories: CategorySpending[];
  healthScore: number;
  spendingPulse: number;
  forecast: BudgetForecast;
  warnings: BudgetWarning[];
}
