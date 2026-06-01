import { z } from 'zod';

/** Runtime validator for an expense record returned by MockAPI. */
export const apiExpenseSchema = z.object({
  id: z.string(),
  title: z.string().optional(),
  name: z.string().optional(),
  amount: z.union([z.number(), z.string()]),
  category: z.string(),
  occurredAt: z.string().optional(),
  date: z.string().optional(),
  createdAt: z.string().optional(),
  notes: z.string().optional(),
  description: z.string().optional(),
  userId: z.string().optional(),
});

/** Runtime validator for expense collections returned by MockAPI. */
export const apiExpensesSchema = z.array(apiExpenseSchema);
