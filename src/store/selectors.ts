import { createSelector } from '@reduxjs/toolkit';
import type { RootState } from './store';
import type { Product } from '../types';

// ─── Base Selectors ────────────────────────────────────────────────────────────

export const selectAllProducts = (state: RootState) =>
  state.products.products;

export const selectVisibleProducts = (state: RootState) =>
  state.products.visibleProducts;

export const selectFavoriteIds = (state: RootState) =>
  state.products.favorites;

export const selectSearchQuery = (state: RootState) =>
  state.products.searchQuery;

export const selectLoading = (state: RootState) => state.products.loading;

export const selectRefreshing = (state: RootState) =>
  state.products.refreshing;

export const selectError = (state: RootState) => state.products.error;

export const selectLastFetchedAt = (state: RootState) =>
  state.products.lastFetchedAt;

export const selectCurrentPage = (state: RootState) =>
  state.products.currentPage;

export const selectItemsPerPage = (state: RootState) =>
  state.products.itemsPerPage;

// ─── Derived / Memoized Selectors ─────────────────────────────────────────────

/**
 * Returns all products whose id is in the favorites list.
 * Memoized — only recomputes when products or favorites change.
 */
export const selectFavoriteProducts = createSelector(
  [selectAllProducts, selectFavoriteIds],
  (products, favoriteIds): Product[] =>
    products.filter(p => favoriteIds.includes(p.id)),
);

/**
 * Returns filtered products by the current search query.
 * Used for computing "total results" count without pagination truncation.
 */
export const selectFilteredProducts = createSelector(
  [selectAllProducts, selectSearchQuery],
  (products, query): Product[] => {
    const lowerQuery = query.toLowerCase().trim();
    if (!lowerQuery) {
      return products;
    }
    return products.filter(p =>
      p.title.toLowerCase().includes(lowerQuery),
    );
  },
);

/**
 * Boolean: does the current page have more items to reveal?
 */
export const selectHasMoreItems = createSelector(
  [selectFilteredProducts, selectVisibleProducts],
  (filtered, visible): boolean => visible.length < filtered.length,
);

/**
 * Convenience selector to check if a specific product is favorited.
 * Returns a factory (curried) to keep it composable.
 */
export const makeSelectIsFavorite = (productId: number) =>
  createSelector(
    [selectFavoriteIds],
    (favoriteIds): boolean => favoriteIds.includes(productId),
  );

/**
 * Select a single product by id from the full list.
 */
export const makeSelectProductById = (productId: number) =>
  createSelector(
    [selectAllProducts],
    (products): Product | undefined =>
      products.find(p => p.id === productId),
  );
