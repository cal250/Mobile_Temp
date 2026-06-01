import { StyleSheet, View } from 'react-native';

import { AppText } from '../../../shared/components/AppText';
import { Card } from '../../../shared/components/Card';
import { theme } from '../../../theme';

/** Props for the spending intensity meter. */
export interface SpendingPulseProps { intensity: number; }

/** Renders current spending intensity as a segmented pulse meter. */
export function SpendingPulse({ intensity }: SpendingPulseProps) {
  const activeSegments = Math.ceil(intensity / 10);
  return <Card style={styles.card}><AppText variant="title">Spending pulse</AppText><View style={styles.pulse}>{Array.from({ length: 10 }, (_, index) => <View key={index} style={[styles.segment, index < activeSegments && styles.active]} />)}</View><AppText color={theme.colors.textMuted} variant="caption">{Math.round(intensity)}% budget intensity</AppText></Card>;
}

const styles = StyleSheet.create({ card: { gap: theme.spacing.sm }, pulse: { flexDirection: 'row', gap: theme.spacing.xxs }, segment: { backgroundColor: theme.colors.surfaceMuted, borderRadius: theme.radii.sm, flex: 1, height: 24 }, active: { backgroundColor: theme.colors.primary } });
