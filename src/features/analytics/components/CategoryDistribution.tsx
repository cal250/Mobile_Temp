import { StyleSheet, View } from 'react-native';

import { getCategoryLabel } from '../../../constants/categories';
import { AppText } from '../../../shared/components/AppText';
import { Card } from '../../../shared/components/Card';
import { formatCurrency } from '../../../shared/utils/currency';
import { theme } from '../../../theme';
import type { CategorySpending } from '../types/analytics.types';

/** Props for the category distribution visualization. */
export interface CategoryDistributionProps { categories: CategorySpending[]; }

/** Renders proportional category spending with a compact visual breakdown. */
export function CategoryDistribution({ categories }: CategoryDistributionProps) {
  return <Card style={styles.card}><AppText variant="title">Category distribution</AppText>{categories.length ? <><View style={styles.bar}>{categories.map((item, index) => <View key={item.category} style={{ backgroundColor: theme.colors.chart[index % theme.colors.chart.length], flex: item.percentage }} />)}</View>{categories.map((item, index) => <View key={item.category} style={styles.row}><View style={[styles.swatch, { backgroundColor: theme.colors.chart[index % theme.colors.chart.length] }]} /><AppText style={styles.label}>{getCategoryLabel(item.category)}</AppText><AppText variant="label">{formatCurrency(item.amount)}</AppText></View>)}</> : <AppText color={theme.colors.textMuted}>No category spending recorded this month.</AppText>}</Card>;
}

const styles = StyleSheet.create({ card: { gap: theme.spacing.sm }, bar: { borderRadius: theme.radii.pill, flexDirection: 'row', height: 14, overflow: 'hidden' }, row: { alignItems: 'center', flexDirection: 'row', gap: theme.spacing.xs }, swatch: { borderRadius: theme.radii.pill, height: 8, width: 8 }, label: { flex: 1 } });
