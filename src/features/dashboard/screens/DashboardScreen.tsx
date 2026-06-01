import { useMemo } from 'react';
import { RefreshControl, ScrollView, StyleSheet, View } from 'react-native';

import { AppText } from '../../../shared/components/AppText';
import { ErrorState } from '../../../shared/components/ErrorState';
import { Screen } from '../../../shared/components/Screen';
import { Skeleton } from '../../../shared/components/Skeleton';
import { usePreferencesStore } from '../../../store/preferences.store';
import { theme } from '../../../theme';
import { calculateDashboardMetrics } from '../../../utils/finance';
import { useExpenses } from '../../expenses/hooks/useExpenses';
import { BudgetHealthCard } from '../components/BudgetHealthCard';
import { MetricGrid } from '../components/MetricGrid';
import { SpendingTrendPreview } from '../components/SpendingTrendPreview';

/** Presents a monthly financial overview derived from cached expenses. */
export function DashboardScreen() {
  const query = useExpenses();
  const monthlyBudget = usePreferencesStore((state) => state.monthlyBudget);
  const metrics = useMemo(() => calculateDashboardMetrics(query.data ?? [], monthlyBudget), [monthlyBudget, query.data]);
  if (query.isLoading) return <Screen style={styles.loading}><Skeleton height={108} /><Skeleton height={180} /><Skeleton height={140} /></Screen>;
  if (query.isError) return <Screen><ErrorState message="Your dashboard could not be loaded." onRetry={() => void query.refetch()} /></Screen>;
  return <Screen padded={false}><ScrollView contentContainerStyle={styles.content} refreshControl={<RefreshControl onRefresh={() => void query.refetch()} refreshing={query.isRefetching} />}><View style={styles.heading}><AppText variant="heading">Overview</AppText><AppText color={theme.colors.textMuted}>Your spending position for this month.</AppText></View><MetricGrid metrics={metrics} /><BudgetHealthCard monthlyBudget={monthlyBudget} spent={metrics.totalSpending} /><SpendingTrendPreview trend={metrics.spendingTrend} /></ScrollView></Screen>;
}

const styles = StyleSheet.create({ content: { gap: theme.spacing.lg, padding: theme.spacing.md }, heading: { gap: theme.spacing.xxs }, loading: { gap: theme.spacing.md } });
