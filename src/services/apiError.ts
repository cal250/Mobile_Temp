import axios, { type AxiosError } from 'axios';

/** Stable error categories exposed to feature layers. */
export type ApiErrorKind =
  | 'network'
  | 'validation'
  | 'unauthorized'
  | 'notFound'
  | 'server'
  | 'unknown';

/** User-safe application error produced by the HTTP boundary. */
export class ApiError extends Error {
  /** Creates an application error without exposing transport details. */
  constructor(
    public readonly kind: ApiErrorKind,
    message: string,
    public readonly status?: number,
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

/** Converts Axios failures into stable errors suitable for UI messages. */
export function normalizeApiError(error: AxiosError): ApiError {
  if (!error.response) {
    return new ApiError('network', 'Unable to connect. Check your internet connection and try again.');
  }

  const status = error.response.status;
  if (status === 401 || status === 403) {
    return new ApiError('unauthorized', 'Your session is not authorized. Please sign in again.', status);
  }
  if (status === 404) {
    return new ApiError('notFound', 'The requested information could not be found.', status);
  }
  if (status >= 500) {
    return new ApiError('server', 'The service is temporarily unavailable. Please try again.', status);
  }

  return new ApiError('unknown', 'Something went wrong. Please try again.', status);
}

/** Ensures a rejected client value is exposed as a normalized API error. */
export function toApiError(error: unknown): ApiError {
  if (error instanceof ApiError) {
    return error;
  }
  if (axios.isAxiosError(error)) {
    return normalizeApiError(error);
  }
  return new ApiError('unknown', 'Something went wrong. Please try again.');
}
