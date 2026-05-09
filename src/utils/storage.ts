import AsyncStorage from '@react-native-async-storage/async-storage';
import {STORAGE_KEYS} from '../constants';
import type {PersistedState} from '../types';

/**
 * Persist the favorites list, search query, and last fetch timestamp.
 * Called after each state change that affects these values.
 */
export const persistState = async (
  partial: Partial<PersistedState>,
): Promise<void> => {
  try {
    const pairs: [string, string][] = [];

    if (partial.favorites !== undefined) {
      pairs.push([STORAGE_KEYS.FAVORITES, JSON.stringify(partial.favorites)]);
    }
    if (partial.searchQuery !== undefined) {
      pairs.push([STORAGE_KEYS.SEARCH_QUERY, partial.searchQuery]);
    }
    if (partial.lastFetchedAt !== undefined) {
      pairs.push([
        STORAGE_KEYS.LAST_FETCHED_AT,
        String(partial.lastFetchedAt ?? ''),
      ]);
    }

    if (pairs.length > 0) {
      await AsyncStorage.multiSet(pairs);
    }
  } catch (error) {
    // Storage errors are non-fatal — app continues to work without persistence
    console.warn('[Storage] persistState failed:', error);
  }
};

/**
 * Restore persisted state from AsyncStorage.
 * Returns a partial state object with only the values that were found.
 */
export const loadPersistedState = async (): Promise<PersistedState> => {
  try {
    const pairs = await AsyncStorage.multiGet([
      STORAGE_KEYS.FAVORITES,
      STORAGE_KEYS.SEARCH_QUERY,
      STORAGE_KEYS.LAST_FETCHED_AT,
    ]);

    const map = Object.fromEntries(pairs.map(([k, v]) => [k, v]));

    const favorites: number[] = map[STORAGE_KEYS.FAVORITES]
      ? JSON.parse(map[STORAGE_KEYS.FAVORITES]!)
      : [];

    const searchQuery: string = map[STORAGE_KEYS.SEARCH_QUERY] ?? '';

    const rawTs = map[STORAGE_KEYS.LAST_FETCHED_AT];
    const lastFetchedAt: number | null =
      rawTs && rawTs !== '' ? Number(rawTs) : null;

    return {favorites, searchQuery, lastFetchedAt};
  } catch (error) {
    console.warn('[Storage] loadPersistedState failed:', error);
    return {favorites: [], searchQuery: '', lastFetchedAt: null};
  }
};

/**
 * Clear all persisted state (useful for logout / reset flows).
 */
export const clearPersistedState = async (): Promise<void> => {
  try {
    await AsyncStorage.multiRemove([
      STORAGE_KEYS.FAVORITES,
      STORAGE_KEYS.SEARCH_QUERY,
      STORAGE_KEYS.LAST_FETCHED_AT,
    ]);
  } catch (error) {
    console.warn('[Storage] clearPersistedState failed:', error);
  }
};
