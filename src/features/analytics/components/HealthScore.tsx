import { StyleSheet, View } from 'react-native';

import { AppText } from '../../../shared/components/AppText';
import { Card } from '../../../shared/components/Card';
import { theme } from '../../../theme';

/** Props for the financial health score summary. */
export interface HealthScoreProps { score: number; }

/** Renders a zero-to-one-hundred financial health score. */
export function HealthScore({ score }: HealthScoreProps) {
  const tone = score >= 75 ? theme.colors.success : score >= 50 ? theme.colors.warning : theme.colors.danger;
  return <Card style={styles.card}><AppText variant="title">Financial health</AppText><View style={[styles.score, { borderColor: tone }]}><AppText color={tone} variant="display">{score}</AppText><AppText color={theme.colors.textMuted} variant="caption">out of 100</AppText></View></Card>;
}

const styles = StyleSheet.create({ card: { alignItems: 'center', gap: theme.spacing.md }, score: { alignItems: 'center', borderRadius: theme.radii.pill, borderWidth: 10, height: 136, justifyContent: 'center', width: 136 } });
