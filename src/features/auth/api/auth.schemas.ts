import { z } from 'zod';

/** Runtime validator for users returned by MockAPI. */
export const apiUserSchema = z.object({
  id: z.string(),
  username: z.string(),
  password: z.string(),
  name: z.string().optional(),
  avatar: z.string().optional(),
  createdAt: z.string().optional(),
});

/** Runtime validator for user collections returned by MockAPI. */
export const apiUsersSchema = z.array(apiUserSchema);
