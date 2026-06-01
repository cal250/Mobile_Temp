import type { EntityId } from '../types/common.types';

/** Route parameters available in the root navigator. */
export type RootStackParamList = {
  Auth: undefined;
  App: undefined;
};

/** Route parameters available in the authenticated tab navigator. */
export type AppTabParamList = {
  Dashboard: undefined;
  Expenses: undefined;
  Analytics: undefined;
  Profile: undefined;
};

/** Route parameters available in the expense workflow. */
export type ExpensesStackParamList = {
  ExpenseList: undefined;
  ExpenseDetails: { expenseId: EntityId };
  CreateExpense: undefined;
};
