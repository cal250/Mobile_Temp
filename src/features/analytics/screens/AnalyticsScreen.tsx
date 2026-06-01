import { useMemo } from 'react';
import { RefreshControl, ScrollView, StyleSheet, View } from 'react-native';

import { AppText } from '../../../shared/components/AppText';
import { ErrorState } from '../../../shared/components/ErrorState';
import { Screen } from '../../../shared/components/Screen';
import { Skeleton } from '../../../shared/components/Skeleton';
import { usePreferencesStore } from '../../../store/preferences.store';
import { theme } from '../../../theme';
import { useExpenses } from '../../expenses/hooks/useExpenses';
import { BurnRateCard } from '../components/BurnRateCard';
import { CategoryDistribution } from '../components/CategoryDistribution';
import { HealthScore } from '../components/HealthScore';
import { SpendingPulse } from '../components/SpendingPulse';
import { SpendingTrendChart } from '../components/SpendingTrendChart';
import { calculateAnalytics } from '../utils/analytics.utils';

/** Presents monthly spending intelligence derived from cached expenses. */
export function AnalyticsScreen() {
  const query = useExpenses();
  const monthlyBudget = usePreferencesStore((state) => state.monthlyBudget);
  const analytics = useMemo(() => calculateAnalytics(query.data ?? [], monthlyBudget), [monthlyBudget, query.data]);
  if (query.isLoading) return <Screen style={styles.loading}><Skeleton height={120} /><Skeleton height={180} /><Skeleton height={160} /></Screen>;
  if (query.isError) return <Screen><ErrorState message="Your analytics could not be loaded." onRetry={() => void query.refetch()} /></Screen>;
  const warning = analytics.warnings[0];
  return <Screen padded={false}><ScrollView contentContainerStyle={styles.content} refreshControl={<RefreshControl onRefresh={() => void query.refetch()} refreshing={query.isRefetching} />}><View style={styles.heading}><AppText variant="heading">Analytics</AppText><AppText color={theme.colors.textMuted}>Patterns and forecasts for this month.</AppText></View>{warning ? <View style={[styles.warning, warning.level === 'danger' && styles.danger]}><AppText color={warning.level === 'danger' ? theme.colors.danger : theme.colors.text} variant="label">{warning.message}</AppText></View> : null}<HealthScore score={analytics.healthScore} /><SpendingTrendChart trend={analytics.trend} /><CategoryDistribution categories={analytics.categories} /><SpendingPulse intensity={analytics.spendingPulse} /><BurnRateCard forecast={analytics.forecast} /></ScrollView></Screen>;
}

const styles = StyleSheet.create({ content: { gap: theme.spacing.lg, padding: theme.spacing.md }, heading: { gap: theme.spacing.xxs }, loading: { gap: theme.spacing.md }, warning: { backgroundColor: '#FEF3C7', borderRadius: theme.radii.md, padding: theme.spacing.md }, danger: { backgroundColor: '#FEE2E2' } });
