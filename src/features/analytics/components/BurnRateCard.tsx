import { StyleSheet } from 'react-native';

import { AppText } from '../../../shared/components/AppText';
import { Card } from '../../../shared/components/Card';
import { formatCurrency } from '../../../shared/utils/currency';
import { theme } from '../../../theme';
import type { BudgetForecast } from '../types/analytics.types';

/** Props for the monthly spending forecast summary. */
export interface BurnRateCardProps { forecast: BudgetForecast; }

/** Renders daily burn rate and projected monthly spend. */
export function BurnRateCard({ forecast }: BurnRateCardProps) {
  return <Card style={styles.card}><AppText variant="title">Budget burn rate</AppText><AppText variant="heading">{formatCurrency(forecast.dailyBurnRate)}<AppText color={theme.colors.textMuted} variant="caption"> per day</AppText></AppText><AppText color={theme.colors.textMuted}>Projected month-end spend: {formatCurrency(forecast.projectedSpend)}</AppText>{forecast.projectedOverage > 0 ? <AppText color={theme.colors.danger} variant="label">Projected overage: {formatCurrency(forecast.projectedOverage)}</AppText> : null}</Card>;
}

const styles = StyleSheet.create({ card: { gap: theme.spacing.xs } });
