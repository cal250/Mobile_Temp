import { StyleSheet } from 'react-native';

import { AppText } from '../../../shared/components/AppText';
import { Card } from '../../../shared/components/Card';
import { theme } from '../../../theme';

/** Props for a compact financial metric card. */
export interface MetricCardProps { label: string; value: string; tone?: string; }

/** Renders a labeled dashboard metric optimized for quick scanning. */
export function MetricCard({ label, tone = theme.colors.text, value }: MetricCardProps) {
  return <Card style={styles.card}><AppText color={theme.colors.textMuted} variant="caption">{label}</AppText><AppText color={tone} variant="title">{value}</AppText></Card>;
}

const styles = StyleSheet.create({ card: { flex: 1, gap: theme.spacing.xxs, minWidth: '46%' } });
