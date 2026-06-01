import { z } from 'zod';

/** Login form validator with user-facing messages. */
export const loginSchema = z.object({
  username: z.string().trim().email('Enter a valid email address.'),
  password: z.string().min(1, 'Enter your password.'),
});

/** Validated login form values. */
export type LoginFormValues = z.infer<typeof loginSchema>;
