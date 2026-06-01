import { Alert, StyleSheet, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { getCategoryLabel } from '../../../constants/categories';
import type { ExpensesStackParamList } from '../../../navigation/navigation.types';
import { AppText } from '../../../shared/components/AppText';
import { Button } from '../../../shared/components/Button';
import { Card } from '../../../shared/components/Card';
import { ErrorState } from '../../../shared/components/ErrorState';
import { Screen } from '../../../shared/components/Screen';
import { Skeleton } from '../../../shared/components/Skeleton';
import { formatCurrency } from '../../../shared/utils/currency';
import { formatShortDate } from '../../../shared/utils/dates';
import { theme } from '../../../theme';
import { useDeleteExpense } from '../hooks/useExpenseMutations';
import { useExpense } from '../hooks/useExpenses';

type Props = NativeStackScreenProps<ExpensesStackParamList, 'ExpenseDetails'>;

/** Presents an expense record and its delete workflow. */
export function ExpenseDetailsScreen({ navigation, route }: Props) {
  const query = useExpense(route.params.expenseId);
  const deletion = useDeleteExpense();
  if (query.isLoading) return <Screen><Skeleton height={180} /></Screen>;
  if (!query.data || query.isError) return <Screen><ErrorState message="This expense could not be loaded." onRetry={() => void query.refetch()} /></Screen>;
  const expense = query.data;
  const confirmDelete = () => Alert.alert('Delete expense?', 'This action cannot be undone.', [{ text: 'Cancel', style: 'cancel' }, { text: 'Delete', style: 'destructive', onPress: () => deletion.mutate(expense.id, { onError: () => Alert.alert('Unable to delete', 'Please try again.'), onSuccess: () => navigation.goBack() }) }]);
  return <Screen style={styles.screen}><Card style={styles.card}><AppText color={theme.colors.textMuted} variant="label">{getCategoryLabel(expense.category)}</AppText><AppText variant="heading">{expense.title}</AppText><AppText variant="display">{formatCurrency(expense.amount)}</AppText><AppText color={theme.colors.textMuted}>{formatShortDate(expense.occurredAt)}</AppText>{expense.notes ? <AppText>{expense.notes}</AppText> : null}</Card><View><Button isLoading={deletion.isPending} label="Delete expense" onPress={confirmDelete} /></View></Screen>;
}

const styles = StyleSheet.create({ screen: { gap: theme.spacing.lg }, card: { gap: theme.spacing.sm } });
