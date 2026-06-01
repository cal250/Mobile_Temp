import * as SecureStore from 'expo-secure-store';

/** Reads and parses a JSON value from encrypted device storage. */
export async function getStoredValue<TValue>(key: string): Promise<TValue | null> {
  const value = await SecureStore.getItemAsync(key);
  return value ? (JSON.parse(value) as TValue) : null;
}

/** Serializes and stores a JSON value in encrypted device storage. */
export async function setStoredValue<TValue>(key: string, value: TValue): Promise<void> {
  await SecureStore.setItemAsync(key, JSON.stringify(value));
}

/** Removes a persisted value from encrypted device storage. */
export async function removeStoredValue(key: string): Promise<void> {
  await SecureStore.deleteItemAsync(key);
}
