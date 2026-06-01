import { z } from 'zod';

import { expenseCategoryValues } from '../../../constants/categories';

/** Expense creation validator with user-facing messages. */
export const expenseSchema = z.object({
  title: z.string().trim().min(2, 'Enter a short description.'),
  amount: z.coerce.number().positive('Enter an amount greater than zero.'),
  category: z.enum(expenseCategoryValues),
  occurredAt: z.string().min(1, 'Enter the expense date.'),
  notes: z.string().trim().max(180, 'Keep notes under 180 characters.').optional(),
});

/** Validated expense form values before authenticated ownership is attached. */
export type ExpenseFormValues = z.infer<typeof expenseSchema>;
