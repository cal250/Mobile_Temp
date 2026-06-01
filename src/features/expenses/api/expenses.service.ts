import type { CreateExpenseInput, Expense } from '../types/expense.types';
import { ApiError } from '../../../services/apiError';

let expenses = createDemoExpenses();

/** Loads all expenses from the in-memory demo store. */
export async function getExpenses(): Promise<Expense[]> {
  return [...expenses];
}

/** Loads a single expense by identifier from the in-memory demo store. */
export async function getExpense(id: string): Promise<Expense> {
  const expense = expenses.find((candidate) => candidate.id === id);
  if (!expense) throw new ApiError('notFound', 'This expense could not be found.');
  return expense;
}

/** Persists a new expense for the duration of the current app session. */
export async function createExpense(input: CreateExpenseInput): Promise<Expense> {
  const expense = { ...input, id: `demo-${Date.now()}` };
  expenses = [expense, ...expenses];
  return expense;
}

/** Deletes an expense for the duration of the current app session. */
export async function deleteExpense(id: string): Promise<void> {
  expenses = expenses.filter((expense) => expense.id !== id);
}

/** Builds representative current-month data for dashboard and analytics previews. */
function createDemoExpenses(): Expense[] {
  const date = (day: number) => {
    const value = new Date();
    value.setDate(Math.min(day, value.getDate()));
    return value.toISOString();
  };

  return [
    { id: 'demo-1', title: 'Monthly rent', amount: 1250, category: 'bills', occurredAt: date(1), notes: 'Apartment rent', userId: 'demo-user' },
    { id: 'demo-2', title: 'Groceries', amount: 86.42, category: 'food', occurredAt: date(4), userId: 'demo-user' },
    { id: 'demo-3', title: 'Train pass', amount: 64, category: 'transport', occurredAt: date(7), userId: 'demo-user' },
    { id: 'demo-4', title: 'Coffee with friends', amount: 18.75, category: 'food', occurredAt: date(10), userId: 'demo-user' },
    { id: 'demo-5', title: 'Cinema tickets', amount: 27.5, category: 'entertainment', occurredAt: date(13), userId: 'demo-user' },
    { id: 'demo-6', title: 'Running shoes', amount: 94.99, category: 'shopping', occurredAt: date(16), userId: 'demo-user' },
    { id: 'demo-7', title: 'Pharmacy', amount: 22.3, category: 'health', occurredAt: date(19), userId: 'demo-user' },
  ];
}
