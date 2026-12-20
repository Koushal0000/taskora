import { useState, useEffect, useCallback } from 'react';

/**
 * Persists React state to LocalStorage with graceful fallback for missing,
 * corrupted, or restricted storage environments.
 */
export function useLocalStorage(key, initialValue, sanitize) {
  const readValue = useCallback(() => {
    try {
      const raw = window.localStorage.getItem(key);
      if (raw === null) {
        return initialValue;
      }
      const parsed = JSON.parse(raw);
      return sanitize ? sanitize(parsed) : parsed;
    } catch {
      return initialValue;
    }
  }, [key, initialValue, sanitize]);

  const [storedValue, setStoredValue] = useState(readValue);

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue));
    } catch {
      // Ignore quota or privacy-mode storage errors without breaking the UI.
    }
  }, [key, storedValue]);

  return [storedValue, setStoredValue];
}
