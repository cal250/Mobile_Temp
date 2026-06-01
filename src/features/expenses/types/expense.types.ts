import type { EntityId } from '../../../types/common.types';

/** Supported categories for normalized expense records. */
export type ExpenseCategory =
  | 'bills'
  | 'entertainment'
  | 'food'
  | 'health'
  | 'shopping'
  | 'transport'
  | 'travel'
  | 'other';

/** Expense entity consumed throughout the application. */
export interface Expense {
  id: EntityId;
  title: string;
  amount: number;
  category: ExpenseCategory;
  occurredAt: string;
  notes?: string;
  userId?: EntityId;
}

/** Permissive transport shape accepted at the MockAPI boundary. */
export interface ApiExpenseRecord {
  id: EntityId;
  title?: string;
  name?: string;
  amount: number | string;
  category: string;
  occurredAt?: string;
  date?: string;
  createdAt?: string;
  notes?: string;
  description?: string;
  userId?: EntityId;
}

/** Validated values submitted when a user creates an expense. */
export interface CreateExpenseInput {
  title: string;
  amount: number;
  category: ExpenseCategory;
  occurredAt: string;
  notes?: string;
  userId?: EntityId;
}

/** Search and category criteria applied to the expense list. */
export interface ExpenseFilters {
  query: string;
  category: ExpenseCategory | 'all';
}

/** Fields available when ordering expense list results. */
export type ExpenseSortField = 'occurredAt' | 'amount' | 'title';

/** Direction available when ordering expense list results. */
export type SortDirection = 'asc' | 'desc';

/** Sort configuration applied to expense list results. */
export interface ExpenseSort {
  field: ExpenseSortField;
  direction: SortDirection;
}
