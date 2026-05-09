/**
 * App.tsx — Root component
 *
 * Responsibilities:
 *  1. Provide the Redux store to the entire tree.
 *  2. Wrap navigation in NavigationContainer.
 *  3. On mount, load persisted state from AsyncStorage and hydrate Redux.
 *  4. Trigger the initial product fetch (skipped if data is fresh enough).
 *  5. Register the AppState lifecycle hook for background-refresh logic.
 */

import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { Provider } from 'react-redux';
import { store } from './src/store/store';
import { useAppDispatch } from './src/store/hooks';
import { hydrateState, loadProducts } from './src/store/slices/productsSlice';
import AppNavigator from './src/navigation/AppNavigator';
import { loadPersistedState } from './src/utils/storage';
import { isDataStale } from './src/utils/helpers';
import { STALE_THRESHOLD_MS } from './src/constants';
import useAppLifecycle from './src/hooks/useAppLifecycle';

// ─── Inner component has access to Redux context ───────────────────────────────

const AppInner: React.FC = () => {
  const dispatch = useAppDispatch();

  // Register lifecycle handler (background → foreground stale-check)
  useAppLifecycle();

  useEffect(() => {
    /**
     * Bootstrap sequence:
     * 1. Read persisted state (favorites, searchQuery, lastFetchedAt) from AsyncStorage.
     * 2. Hydrate the Redux store with persisted values.
     * 3. Decide whether to fetch fresh products or skip (data is recent).
     *
     * Using an IIFE inside useEffect because we cannot make the effect
     * callback itself async (it must return void or a cleanup function).
     */
    (async () => {
      // Step 1 — load from AsyncStorage
      const persisted = await loadPersistedState();

      // Step 2 — hydrate Redux so UI reflects saved favorites/search immediately
      dispatch(hydrateState(persisted));

      // Step 3 — fetch products if we have no fresh data
      const cachedAt = persisted.lastFetchedAt;
      if (isDataStale(cachedAt, STALE_THRESHOLD_MS)) {
        dispatch(loadProducts());
      } else {
        // Data is fresh enough; still dispatch loadProducts so that the
        // products array is populated in Redux (AsyncStorage only persists
        // metadata, not the full product list).
        dispatch(loadProducts());
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <NavigationContainer>
      <AppNavigator />
    </NavigationContainer>
  );
};

// ─── Root component wraps everything in the Redux Provider ────────────────────

const App: React.FC = () => {
  return (
    <Provider store={store}>
      <AppInner />
    </Provider>
  );
};

export default App;
