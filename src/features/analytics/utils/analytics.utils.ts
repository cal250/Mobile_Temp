import { expenseCategoryValues } from '../../../constants/categories';
import { calculateBudgetUtilization, calculateSpendingTrend, selectMonthlyExpenses } from '../../../utils/finance';
import type { Expense } from '../../expenses/types/expense.types';
import type { AnalyticsSnapshot, BudgetForecast, BudgetWarning, CategorySpending } from '../types/analytics.types';

/** Aggregates proportional spending totals for each used expense category. */
export function calculateCategorySpending(expenses: Expense[]): CategorySpending[] {
  const total = expenses.reduce((sum, expense) => sum + expense.amount, 0);
  return expenseCategoryValues.map((category) => {
    const amount = expenses.filter((expense) => expense.category === category).reduce((sum, expense) => sum + expense.amount, 0);
    return { amount, category, percentage: total > 0 ? (amount / total) * 100 : 0 };
  }).filter((category) => category.amount > 0).sort((left, right) => right.amount - left.amount);
}

/** Forecasts monthly spend from current progress through the reference month. */
export function calculateBudgetForecast(spent: number, monthlyBudget: number, referenceDate = new Date()): BudgetForecast {
  const elapsedDays = referenceDate.getDate();
  const monthDays = new Date(referenceDate.getFullYear(), referenceDate.getMonth() + 1, 0).getDate();
  const dailyBurnRate = elapsedDays > 0 ? spent / elapsedDays : 0;
  const projectedSpend = dailyBurnRate * monthDays;
  return { dailyBurnRate, monthlyBudget, projectedOverage: Math.max(0, projectedSpend - monthlyBudget), projectedSpend, remaining: monthlyBudget - spent, spent, utilizationPercentage: calculateBudgetUtilization(spent, monthlyBudget) };
}

/** Produces budget warnings from forecast and utilization thresholds. */
export function calculateBudgetWarnings(forecast: BudgetForecast): BudgetWarning[] {
  if (forecast.utilizationPercentage > 100) return [{ level: 'danger', message: 'Monthly spending has exceeded your budget.' }];
  if (forecast.projectedOverage > 0) return [{ level: 'warning', message: 'Current pace is projected to exceed your monthly budget.' }];
  if (forecast.utilizationPercentage > 80) return [{ level: 'warning', message: 'You have used more than 80% of your monthly budget.' }];
  return [{ level: 'info', message: 'Your spending pace remains within the monthly plan.' }];
}

/** Builds the complete analytics model for the active calendar month. */
export function calculateAnalytics(expenses: Expense[], monthlyBudget: number, referenceDate = new Date()): AnalyticsSnapshot {
  const monthlyExpenses = selectMonthlyExpenses(expenses, referenceDate);
  const spent = monthlyExpenses.reduce((sum, expense) => sum + expense.amount, 0);
  const forecast = calculateBudgetForecast(spent, monthlyBudget, referenceDate);
  const pulse = Math.min(100, forecast.utilizationPercentage);
  const healthScore = Math.max(0, Math.round(100 - Math.max(forecast.utilizationPercentage - 60, 0) * 1.25 - (forecast.projectedOverage > 0 ? 20 : 0)));
  return { categories: calculateCategorySpending(monthlyExpenses), forecast, healthScore, spendingPulse: pulse, trend: calculateSpendingTrend(monthlyExpenses), warnings: calculateBudgetWarnings(forecast) };
}
