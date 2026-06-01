import { StyleSheet, View } from 'react-native';

import { AppText } from '../../../shared/components/AppText';
import { Card } from '../../../shared/components/Card';
import { formatCurrency } from '../../../shared/utils/currency';
import { theme } from '../../../theme';
import type { TrendPoint } from '../types/dashboard.types';

/** Props for the dashboard daily-spending preview. */
export interface SpendingTrendPreviewProps { trend: TrendPoint[]; }

/** Renders a lightweight daily-spending bar preview for the dashboard. */
export function SpendingTrendPreview({ trend }: SpendingTrendPreviewProps) {
  const visible = trend.slice(-7);
  const maximum = Math.max(...visible.map((point) => point.amount), 1);
  return <Card style={styles.card}><AppText variant="title">Spending trend</AppText><View style={styles.chart}>{visible.length ? visible.map((point) => <View key={point.date} style={styles.column}><View style={[styles.bar, { height: Math.max(8, (point.amount / maximum) * 72) }]} /><AppText color={theme.colors.textMuted} variant="caption">{point.date.slice(8)}</AppText></View>) : <AppText color={theme.colors.textMuted}>No spending recorded this month.</AppText>}</View>{visible.length ? <AppText color={theme.colors.textMuted} variant="caption">Latest daily total: {formatCurrency(visible[visible.length - 1]?.amount ?? 0)}</AppText> : null}</Card>;
}

const styles = StyleSheet.create({ card: { gap: theme.spacing.sm }, chart: { alignItems: 'flex-end', flexDirection: 'row', gap: theme.spacing.sm, minHeight: 96 }, column: { alignItems: 'center', flex: 1, gap: theme.spacing.xxs }, bar: { backgroundColor: theme.colors.primary, borderRadius: theme.radii.sm, width: 14 } });
