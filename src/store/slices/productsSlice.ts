import {createAsyncThunk, createSlice, PayloadAction} from '@reduxjs/toolkit';
import {fetchAllProducts} from '../../api/productsApi';
import {ITEMS_PER_PAGE} from '../../constants';
import {persistState} from '../../utils/storage';
import type {PersistedState, Product, ProductsState} from '../../types';

// ─── Initial State ─────────────────────────────────────────────────────────────

const initialState: ProductsState = {
  products: [],
  visibleProducts: [],
  favorites: [],
  searchQuery: '',
  loading: false,
  refreshing: false,
  error: null,
  currentPage: 1,
  itemsPerPage: ITEMS_PER_PAGE,
  lastFetchedAt: null,
};

// ─── Async Thunk ───────────────────────────────────────────────────────────────

/**
 * Fetches all products from the API.
 * The `isRefresh` flag differentiates between initial load and pull-to-refresh
 * so that the UI can show different loading indicators.
 */
export const loadProducts = createAsyncThunk<
  Product[],
  {isRefresh?: boolean} | undefined,
  {rejectValue: string}
>('products/loadProducts', async (_, {rejectWithValue}) => {
  try {
    const products = await fetchAllProducts();
    return products;
  } catch (err: unknown) {
    const message =
      err instanceof Error ? err.message : 'Failed to fetch products';
    return rejectWithValue(message);
  }
});

// ─── Helpers ───────────────────────────────────────────────────────────────────

/** Filter all products by a case-insensitive title search and re-paginate. */
const buildVisibleProducts = (
  products: Product[],
  query: string,
  page: number,
  perPage: number,
): Product[] => {
  const lowerQuery = query.toLowerCase().trim();
  const filtered = lowerQuery
    ? products.filter(p => p.title.toLowerCase().includes(lowerQuery))
    : products;
  return filtered.slice(0, page * perPage);
};

// ─── Slice ─────────────────────────────────────────────────────────────────────

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    /**
     * Hydrate persisted state (favorites, searchQuery, lastFetchedAt)
     * on app startup before the first network call.
     */
    hydrateState(state, action: PayloadAction<PersistedState>) {
      state.favorites = action.payload.favorites;
      state.searchQuery = action.payload.searchQuery;
      state.lastFetchedAt = action.payload.lastFetchedAt;
    },

    /**
     * Toggle a product's favorite status and immediately persist.
     */
    toggleFavorite(state, action: PayloadAction<number>) {
      const id = action.payload;
      const idx = state.favorites.indexOf(id);
      if (idx === -1) {
        state.favorites.push(id);
      } else {
        state.favorites.splice(idx, 1);
      }
      // Fire-and-forget persistence (no await in reducers — intentional)
      persistState({favorites: state.favorites});
    },

    /**
     * Update the search query and reset pagination to page 1.
     */
    setSearchQuery(state, action: PayloadAction<string>) {
      state.searchQuery = action.payload;
      state.currentPage = 1;
      state.visibleProducts = buildVisibleProducts(
        state.products,
        action.payload,
        1,
        state.itemsPerPage,
      );
      persistState({searchQuery: action.payload});
    },

    /**
     * Append the next page of filtered products.
     */
    loadNextPage(state) {
      const nextPage = state.currentPage + 1;
      const lowerQuery = state.searchQuery.toLowerCase().trim();
      const filtered = lowerQuery
        ? state.products.filter(p =>
            p.title.toLowerCase().includes(lowerQuery),
          )
        : state.products;

      const nextSlice = filtered.slice(0, nextPage * state.itemsPerPage);
      // Only advance if there are actually more items to show
      if (nextSlice.length > state.visibleProducts.length) {
        state.currentPage = nextPage;
        state.visibleProducts = nextSlice;
      }
    },

    /** Clear any existing error (used before a manual retry). */
    clearError(state) {
      state.error = null;
    },
  },

  extraReducers: builder => {
    // ── Pending ──────────────────────────────────────────────────────────────
    builder.addCase(loadProducts.pending, (state, action) => {
      const isRefresh = action.meta.arg?.isRefresh ?? false;
      if (isRefresh) {
        state.refreshing = true;
      } else {
        state.loading = true;
      }
      state.error = null;
    });

    // ── Fulfilled ─────────────────────────────────────────────────────────────
    builder.addCase(loadProducts.fulfilled, (state, action) => {
      state.loading = false;
      state.refreshing = false;
      state.products = action.payload;
      state.currentPage = 1;
      state.lastFetchedAt = Date.now();
      state.visibleProducts = buildVisibleProducts(
        action.payload,
        state.searchQuery,
        1,
        state.itemsPerPage,
      );
      persistState({lastFetchedAt: state.lastFetchedAt});
    });

    // ── Rejected ─────────────────────────────────────────────────────────────
    builder.addCase(loadProducts.rejected, (state, action) => {
      state.loading = false;
      state.refreshing = false;
      state.error = action.payload ?? 'An unexpected error occurred';
    });
  },
});

export const {
  hydrateState,
  toggleFavorite,
  setSearchQuery,
  loadNextPage,
  clearError,
} = productsSlice.actions;

export default productsSlice.reducer;
