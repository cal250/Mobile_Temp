import { StyleSheet, View } from 'react-native';

import { AppText } from '../../../shared/components/AppText';
import { Card } from '../../../shared/components/Card';
import { theme } from '../../../theme';
import type { TrendPoint } from '../../dashboard/types/dashboard.types';

/** Props for the analytics spending trend visualization. */
export interface SpendingTrendChartProps { trend: TrendPoint[]; }

/** Renders a lightweight line-style daily spending visualization. */
export function SpendingTrendChart({ trend }: SpendingTrendChartProps) {
  const visible = trend.slice(-12);
  const maximum = Math.max(...visible.map((point) => point.amount), 1);
  return <Card style={styles.card}><AppText variant="title">Spending trend</AppText><View style={styles.plot}>{visible.length ? visible.map((point) => <View key={point.date} style={styles.column}><View style={{ flex: 1 }} /><View style={[styles.stem, { height: Math.max(4, (point.amount / maximum) * 80) }]} /><View style={styles.dot} /></View>) : <AppText color={theme.colors.textMuted}>No trend data yet.</AppText>}</View></Card>;
}

const styles = StyleSheet.create({ card: { gap: theme.spacing.sm }, plot: { alignItems: 'flex-end', flexDirection: 'row', gap: theme.spacing.xs, height: 108 }, column: { alignItems: 'center', flex: 1, height: 96, justifyContent: 'flex-end' }, stem: { backgroundColor: theme.colors.primary, opacity: 0.28, width: 2 }, dot: { backgroundColor: theme.colors.primary, borderRadius: theme.radii.pill, height: 8, width: 8 } });
