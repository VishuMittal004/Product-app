import {configureStore} from '@reduxjs/toolkit';
import productsReducer from './slices/productsSlice';

/**
 * Root Redux store.
 * Middleware includes the default redux-thunk for async actions.
 * Serializable check is kept on — all state values are serializable.
 */
export const store = configureStore({
  reducer: {
    products: productsReducer,
  },
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      serializableCheck: {
        // These action types carry non-serializable meta args intentionally
        ignoredActions: ['products/loadProducts/pending'],
      },
    }),
});

// ─── Inferred Types ────────────────────────────────────────────────────────────

/** Type of the complete Redux state tree */
export type RootState = ReturnType<typeof store.getState>;

/** Typed dispatch that understands thunks */
export type AppDispatch = typeof store.dispatch;
