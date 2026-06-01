import { Pressable, ScrollView, StyleSheet, TextInput, View } from 'react-native';

import { expenseCategories } from '../../../constants/categories';
import { AppText } from '../../../shared/components/AppText';
import { theme } from '../../../theme';
import type { ExpenseFilters as Filters, ExpenseSort } from '../types/expense.types';

/** Props for expense collection search, filter, and sort controls. */
export interface ExpenseFiltersProps {
  filters: Filters; sort: ExpenseSort;
  onFiltersChange: (filters: Filters) => void; onSortChange: (sort: ExpenseSort) => void;
}

/** Renders compact controls for narrowing and ordering expense records. */
export function ExpenseFilters({ filters, onFiltersChange, onSortChange, sort }: ExpenseFiltersProps) {
  const categories = [{ label: 'All', value: 'all' as const }, ...expenseCategories];
  return (
    <View style={styles.wrapper}>
      <TextInput onChangeText={(query) => onFiltersChange({ ...filters, query })} placeholder="Search expenses" placeholderTextColor={theme.colors.textMuted} style={styles.search} value={filters.query} />
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View style={styles.chips}>{categories.map((category) => <Chip active={filters.category === category.value} key={category.value} label={category.label} onPress={() => onFiltersChange({ ...filters, category: category.value })} />)}</View>
      </ScrollView>
      <View style={styles.chips}><Chip active label={sort.field === 'amount' ? 'Amount' : 'Newest'} onPress={() => onSortChange(sort.field === 'amount' ? { field: 'occurredAt', direction: 'desc' } : { field: 'amount', direction: 'desc' })} /></View>
    </View>
  );
}

function Chip({ active, label, onPress }: { active: boolean; label: string; onPress: () => void }) {
  return <Pressable onPress={onPress} style={[styles.chip, active && styles.activeChip]}><AppText color={active ? theme.colors.surface : theme.colors.textMuted} variant="caption">{label}</AppText></Pressable>;
}

const styles = StyleSheet.create({
  wrapper: { gap: theme.spacing.sm }, search: { backgroundColor: theme.colors.surface, borderColor: theme.colors.border, borderRadius: theme.radii.md, borderWidth: 1, color: theme.colors.text, height: 46, paddingHorizontal: theme.spacing.md },
  chips: { flexDirection: 'row', gap: theme.spacing.xs }, chip: { backgroundColor: theme.colors.surface, borderColor: theme.colors.border, borderRadius: theme.radii.pill, borderWidth: 1, paddingHorizontal: theme.spacing.sm, paddingVertical: theme.spacing.xs }, activeChip: { backgroundColor: theme.colors.primary, borderColor: theme.colors.primary },
});
