import { useMutation } from '@tanstack/react-query';

import { toApiError } from '../../../services/apiError';
import { useAuthStore } from '../../../store/auth.store';
import { authenticateUser } from '../api/auth.service';
import type { LoginFormValues } from '../schemas/login.schema';

/** Authenticates credentials and persists the resulting session. */
export function useLogin() {
  const signIn = useAuthStore((state) => state.signIn);

  return useMutation({
    mutationFn: async ({ password, username }: LoginFormValues) => {
      const user = await authenticateUser(username, password);
      await signIn(user);
      return user;
    },
    throwOnError: false,
    retry: false,
  });
}

/** Converts a login failure into a stable message for the form. */
export function getLoginErrorMessage(error: unknown): string {
  return toApiError(error).message;
}
