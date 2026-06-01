import { StyleSheet, View } from 'react-native';

import { AppText } from '../../../shared/components/AppText';
import { Card } from '../../../shared/components/Card';
import { theme } from '../../../theme';
import { calculateBudgetUtilization } from '../../../utils/finance';

/** Props for the dashboard budget utilization summary. */
export interface BudgetHealthCardProps { monthlyBudget: number; spent: number; }

/** Renders utilization progress and a contextual budget message. */
export function BudgetHealthCard({ monthlyBudget, spent }: BudgetHealthCardProps) {
  const utilization = calculateBudgetUtilization(spent, monthlyBudget);
  const tone = utilization > 100 ? theme.colors.danger : utilization > 80 ? theme.colors.warning : theme.colors.success;
  const message = utilization > 100 ? 'Budget exceeded' : utilization > 80 ? 'Approaching monthly limit' : 'Spending is within plan';
  return <Card style={styles.card}><View style={styles.row}><AppText variant="title">Budget health</AppText><AppText color={tone} variant="label">{Math.round(utilization)}%</AppText></View><View style={styles.track}><View style={[styles.progress, { backgroundColor: tone, width: `${Math.min(utilization, 100)}%` }]} /></View><AppText color={theme.colors.textMuted} variant="caption">{message}</AppText></Card>;
}

const styles = StyleSheet.create({ card: { gap: theme.spacing.sm }, row: { flexDirection: 'row', justifyContent: 'space-between' }, track: { backgroundColor: theme.colors.surfaceMuted, borderRadius: theme.radii.pill, height: 8, overflow: 'hidden' }, progress: { borderRadius: theme.radii.pill, height: 8 } });
