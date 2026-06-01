import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { CreateExpenseScreen } from '../features/expenses/screens/CreateExpenseScreen';
import { ExpenseDetailsScreen } from '../features/expenses/screens/ExpenseDetailsScreen';
import { ExpensesScreen } from '../features/expenses/screens/ExpensesScreen';
import type { ExpensesStackParamList } from './navigation.types';

const Stack = createNativeStackNavigator<ExpensesStackParamList>();

/** Registers the list, detail, and modal expense workflow screens. */
export function ExpensesNavigator() {
  return <Stack.Navigator><Stack.Screen component={ExpensesScreen} name="ExpenseList" options={{ title: 'Expenses' }} /><Stack.Screen component={ExpenseDetailsScreen} name="ExpenseDetails" options={{ title: 'Expense details' }} /><Stack.Screen component={CreateExpenseScreen} name="CreateExpense" options={{ presentation: 'modal', title: 'Add expense' }} /></Stack.Navigator>;
}
