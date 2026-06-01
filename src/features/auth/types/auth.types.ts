import type { EntityId } from '../../../types/common.types';

/** Credentials collected by the login form. */
export interface LoginCredentials {
  username: string;
  password: string;
}

/** User fields returned by the external MockAPI service. */
export interface ApiUserRecord {
  id: EntityId;
  username: string;
  password: string;
  name?: string;
  avatar?: string;
  createdAt?: string;
}

/** Safe user information exposed to the application UI. */
export interface UserProfile {
  id: EntityId;
  username: string;
  displayName: string;
  avatarUrl?: string;
}

/** Persisted local authentication state. */
export interface AuthSession {
  user: UserProfile;
  authenticatedAt: string;
}
