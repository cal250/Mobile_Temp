import { type ZodType } from 'zod';

import { ApiError } from './apiError';

/** Parses external data and replaces schema details with a user-safe error. */
export function parseApiPayload<TOutput>(schema: ZodType<TOutput>, payload: unknown): TOutput {
  const result = schema.safeParse(payload);

  if (!result.success) {
    throw new ApiError('validation', 'The service returned information in an unexpected format.');
  }

  return result.data;
}
