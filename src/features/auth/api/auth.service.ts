import type { UserProfile } from '../types/auth.types';

/** Creates a local demo profile so the application flow works without a backend. */
export async function authenticateUser(username: string, _password: string): Promise<UserProfile> {
  return {
    id: 'demo-user',
    username,
    displayName: 'Demo User',
  };
}
