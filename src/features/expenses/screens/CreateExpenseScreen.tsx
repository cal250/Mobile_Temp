import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import type { ExpensesStackParamList } from '../../../navigation/navigation.types';
import { AppText } from '../../../shared/components/AppText';
import { Screen } from '../../../shared/components/Screen';
import { toApiError } from '../../../services/apiError';
import { useAuthStore } from '../../../store/auth.store';
import { theme } from '../../../theme';
import { ExpenseForm } from '../components/ExpenseForm';
import { useCreateExpense } from '../hooks/useExpenseMutations';
import type { ExpenseFormValues } from '../schemas/expense.schema';

type Props = NativeStackScreenProps<ExpensesStackParamList, 'CreateExpense'>;

/** Presents expense creation and returns to the list after success. */
export function CreateExpenseScreen({ navigation }: Props) {
  const create = useCreateExpense();
  const userId = useAuthStore((state) => state.session?.user.id);
  const submit = (values: ExpenseFormValues) => create.mutate({ ...values, userId }, { onSuccess: () => navigation.goBack() });
  return <Screen>{create.error ? <AppText color={theme.colors.danger} variant="caption">{toApiError(create.error).message}</AppText> : null}<ExpenseForm isLoading={create.isPending} onSubmit={submit} /></Screen>;
}
