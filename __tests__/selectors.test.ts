import {
  makeSelectIsFavorite,
  makeSelectProductById,
  selectFavoriteProducts,
  selectFilteredProducts,
  selectHasMoreItems,
} from '../src/store/selectors';
import type { RootState } from '../src/store/store';

// ─── Test Store Factory ────────────────────────────────────────────────────────

const mockProducts = [
  { id: 1, title: 'Wireless Headphones', price: 79.99, description: 'Great sound', category: 'electronics', image: '' },
  { id: 2, title: 'Running Shoes', price: 49.99, description: 'Comfortable', category: 'clothing', image: '' },
  { id: 3, title: 'USB-C Hub', price: 29.99, description: 'Multi-port', category: 'electronics', image: '' },
  { id: 4, title: 'Yoga Mat', price: 19.99, description: 'Non-slip', category: 'sports', image: '' },
];

const buildState = (overrides: Partial<RootState['products']> = {}): RootState => ({
  products: {
    products: mockProducts,
    visibleProducts: mockProducts.slice(0, 2),
    favorites: [1, 3],
    searchQuery: '',
    loading: false,
    refreshing: false,
    error: null,
    currentPage: 1,
    itemsPerPage: 10,
    lastFetchedAt: Date.now(),
    ...overrides,
  },
});

// ─── selectFavoriteProducts ────────────────────────────────────────────────────

describe('selectFavoriteProducts', () => {
  it('returns only products whose id is in the favorites list', () => {
    const state = buildState();
    const result = selectFavoriteProducts(state);
    expect(result).toHaveLength(2);
    expect(result.map(p => p.id)).toEqual(expect.arrayContaining([1, 3]));
  });

  it('returns an empty array when there are no favorites', () => {
    const state = buildState({ favorites: [] });
    expect(selectFavoriteProducts(state)).toHaveLength(0);
  });
});

// ─── selectFilteredProducts ────────────────────────────────────────────────────

describe('selectFilteredProducts', () => {
  it('returns all products when query is empty', () => {
    const state = buildState({ searchQuery: '' });
    expect(selectFilteredProducts(state)).toHaveLength(4);
  });

  it('filters products by title case-insensitively', () => {
    const state = buildState({ searchQuery: 'wireless' });
    const result = selectFilteredProducts(state);
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe(1);
  });

  it('returns empty array for a non-matching query', () => {
    const state = buildState({ searchQuery: 'zzznomatch' });
    expect(selectFilteredProducts(state)).toHaveLength(0);
  });
});

// ─── selectHasMoreItems ────────────────────────────────────────────────────────

describe('selectHasMoreItems', () => {
  it('returns true when visible < filtered count', () => {
    // 4 total products, 2 visible, no search filter
    const state = buildState({
      visibleProducts: mockProducts.slice(0, 2),
      searchQuery: '',
    });
    expect(selectHasMoreItems(state)).toBe(true);
  });

  it('returns false when all filtered items are already visible', () => {
    const state = buildState({
      visibleProducts: mockProducts,
      searchQuery: '',
    });
    expect(selectHasMoreItems(state)).toBe(false);
  });
});

// ─── makeSelectIsFavorite ─────────────────────────────────────────────────────

describe('makeSelectIsFavorite', () => {
  it('returns true for a favorited product id', () => {
    const state = buildState();
    expect(makeSelectIsFavorite(1)(state)).toBe(true);
  });

  it('returns false for a non-favorited product id', () => {
    const state = buildState();
    expect(makeSelectIsFavorite(2)(state)).toBe(false);
  });
});

// ─── makeSelectProductById ────────────────────────────────────────────────────

describe('makeSelectProductById', () => {
  it('returns the correct product for a known id', () => {
    const state = buildState();
    const product = makeSelectProductById(2)(state);
    expect(product).toBeDefined();
    expect(product?.title).toBe('Running Shoes');
  });

  it('returns undefined for an unknown id', () => {
    const state = buildState();
    expect(makeSelectProductById(999)(state)).toBeUndefined();
  });
});
