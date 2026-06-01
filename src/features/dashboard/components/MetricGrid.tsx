import { StyleSheet, View } from 'react-native';

import { formatCurrency } from '../../../shared/utils/currency';
import { theme } from '../../../theme';
import type { DashboardMetrics } from '../types/dashboard.types';
import { MetricCard } from './MetricCard';

/** Props for the dashboard financial metric collection. */
export interface MetricGridProps { metrics: DashboardMetrics; }

/** Renders the main financial dashboard metric grid. */
export function MetricGrid({ metrics }: MetricGridProps) {
  return <View style={styles.grid}><MetricCard label="Spent this month" value={formatCurrency(metrics.totalSpending)} /><MetricCard label="Remaining budget" tone={metrics.remainingBudget < 0 ? theme.colors.danger : theme.colors.success} value={formatCurrency(metrics.remainingBudget)} /><MetricCard label="Largest expense" value={metrics.largestExpense ? formatCurrency(metrics.largestExpense.amount) : '-'} /><MetricCard label="Transactions" value={String(metrics.transactionCount)} /></View>;
}

const styles = StyleSheet.create({ grid: { flexDirection: 'row', flexWrap: 'wrap', gap: theme.spacing.sm } });
