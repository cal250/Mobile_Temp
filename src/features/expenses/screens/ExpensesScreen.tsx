import { useCallback, useMemo, useState } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { Button } from '../../../shared/components/Button';
import { EmptyState } from '../../../shared/components/EmptyState';
import { ErrorState } from '../../../shared/components/ErrorState';
import { Screen } from '../../../shared/components/Screen';
import { Skeleton } from '../../../shared/components/Skeleton';
import { theme } from '../../../theme';
import type { ExpensesStackParamList } from '../../../navigation/navigation.types';
import { ExpenseFilters } from '../components/ExpenseFilters';
import { ExpenseRow } from '../components/ExpenseRow';
import { useExpenses } from '../hooks/useExpenses';
import { selectExpenses } from '../utils/expenseSelectors';
import type { Expense, ExpenseFilters as Filters, ExpenseSort } from '../types/expense.types';

type Props = NativeStackScreenProps<ExpensesStackParamList, 'ExpenseList'>;

/** Presents searchable, filterable, refreshable expense records. */
export function ExpensesScreen({ navigation }: Props) {
  const query = useExpenses();
  const [filters, setFilters] = useState<Filters>({ category: 'all', query: '' });
  const [sort, setSort] = useState<ExpenseSort>({ direction: 'desc', field: 'occurredAt' });
  const expenses = useMemo(() => selectExpenses(query.data ?? [], filters, sort), [filters, query.data, sort]);
  const openDetails = useCallback((expense: Expense) => navigation.navigate('ExpenseDetails', { expenseId: expense.id }), [navigation]);
  if (query.isLoading) return <Screen style={styles.loading}>{[1, 2, 3, 4].map((item) => <Skeleton key={item} />)}</Screen>;
  if (query.isError) return <Screen><ErrorState message="Your expenses could not be loaded." onRetry={() => void query.refetch()} /></Screen>;
  return <Screen padded={false}><View style={styles.header}><Button label="Add expense" onPress={() => navigation.navigate('CreateExpense')} /><ExpenseFilters filters={filters} onFiltersChange={setFilters} onSortChange={setSort} sort={sort} /></View><FlatList data={expenses} getItemLayout={(_, index) => ({ index, length: 72, offset: 72 * index })} keyExtractor={(item) => item.id} ListEmptyComponent={<EmptyState message="Create an expense or adjust your filters." title="No expenses found" />} onRefresh={() => void query.refetch()} refreshing={query.isRefetching} renderItem={({ item }) => <ExpenseRow expense={item} onPress={openDetails} />} /></Screen>;
}

const styles = StyleSheet.create({ header: { gap: theme.spacing.md, padding: theme.spacing.md }, loading: { gap: theme.spacing.sm } });
