import reducer, {
  clearError,
  hydrateState,
  loadNextPage,
  loadProducts,
  setSearchQuery,
  toggleFavorite,
} from '../src/store/slices/productsSlice';
import type { ProductsState } from '../src/types';

// ─── Fixtures ──────────────────────────────────────────────────────────────────

const mockProducts = Array.from({ length: 25 }, (_, i) => ({
  id: i + 1,
  title: `Product ${i + 1}`,
  price: (i + 1) * 9.99,
  description: `Description for product ${i + 1}`,
  category: i % 2 === 0 ? 'electronics' : 'clothing',
  image: `https://example.com/image-${i + 1}.jpg`,
}));

const initialState: ProductsState = {
  products: [],
  visibleProducts: [],
  favorites: [],
  searchQuery: '',
  loading: false,
  refreshing: false,
  error: null,
  currentPage: 1,
  itemsPerPage: 10,
  lastFetchedAt: null,
};

// ─── hydrateState ──────────────────────────────────────────────────────────────

describe('productsSlice — hydrateState', () => {
  it('restores favorites, searchQuery, and lastFetchedAt from persisted data', () => {
    const persisted = {
      favorites: [1, 3, 5],
      searchQuery: 'shirt',
      lastFetchedAt: 1234567890,
    };
    const state = reducer(initialState, hydrateState(persisted));
    expect(state.favorites).toEqual([1, 3, 5]);
    expect(state.searchQuery).toBe('shirt');
    expect(state.lastFetchedAt).toBe(1234567890);
  });
});

// ─── toggleFavorite ────────────────────────────────────────────────────────────

describe('productsSlice — toggleFavorite', () => {
  it('adds a product id to favorites when not already present', () => {
    const state = reducer(initialState, toggleFavorite(42));
    expect(state.favorites).toContain(42);
  });

  it('removes a product id from favorites when already present', () => {
    const withFav: ProductsState = { ...initialState, favorites: [42] };
    const state = reducer(withFav, toggleFavorite(42));
    expect(state.favorites).not.toContain(42);
  });

  it('does not affect other favorites when toggling one', () => {
    const withFavs: ProductsState = { ...initialState, favorites: [1, 2, 3] };
    const state = reducer(withFavs, toggleFavorite(2));
    expect(state.favorites).toEqual([1, 3]);
  });
});

// ─── setSearchQuery ────────────────────────────────────────────────────────────

describe('productsSlice — setSearchQuery', () => {
  it('updates searchQuery and resets currentPage to 1', () => {
    const withPage: ProductsState = {
      ...initialState,
      products: mockProducts,
      currentPage: 3,
    };
    const state = reducer(withPage, setSearchQuery('electronics'));
    expect(state.searchQuery).toBe('electronics');
    expect(state.currentPage).toBe(1);
  });

  it('filters visibleProducts by the new query (case-insensitive)', () => {
    const withProducts: ProductsState = {
      ...initialState,
      products: mockProducts,
    };
    const state = reducer(withProducts, setSearchQuery('Product 1'));
    // Should match "Product 1", "Product 10", "Product 11" ... "Product 19" etc.
    state.visibleProducts.forEach(p => {
      expect(p.title.toLowerCase()).toContain('product 1');
    });
  });

  it('returns empty visibleProducts when query matches nothing', () => {
    const withProducts: ProductsState = {
      ...initialState,
      products: mockProducts,
    };
    const state = reducer(withProducts, setSearchQuery('zzznomatch'));
    expect(state.visibleProducts).toHaveLength(0);
  });
});

// ─── loadNextPage ──────────────────────────────────────────────────────────────

describe('productsSlice — loadNextPage', () => {
  it('increments currentPage and appends more items to visibleProducts', () => {
    const withProducts: ProductsState = {
      ...initialState,
      products: mockProducts,           // 25 items
      visibleProducts: mockProducts.slice(0, 10),
      currentPage: 1,
      itemsPerPage: 10,
    };
    const state = reducer(withProducts, loadNextPage());
    expect(state.currentPage).toBe(2);
    expect(state.visibleProducts).toHaveLength(20);
  });

  it('does not exceed total filtered product count', () => {
    const withProducts: ProductsState = {
      ...initialState,
      products: mockProducts.slice(0, 8), // Only 8 products total
      visibleProducts: mockProducts.slice(0, 8),
      currentPage: 1,
      itemsPerPage: 10,
    };
    const state = reducer(withProducts, loadNextPage());
    // visibleProducts should remain 8, page should not advance
    expect(state.visibleProducts).toHaveLength(8);
  });
});

// ─── clearError ───────────────────────────────────────────────────────────────

describe('productsSlice — clearError', () => {
  it('nullifies the error field', () => {
    const withError: ProductsState = {
      ...initialState,
      error: 'Network error',
    };
    const state = reducer(withError, clearError());
    expect(state.error).toBeNull();
  });
});

// ─── loadProducts async thunk ──────────────────────────────────────────────────

describe('productsSlice — loadProducts thunk', () => {
  it('sets loading=true on pending', () => {
    const action = loadProducts.pending('req-id', undefined);
    const state = reducer(initialState, action);
    expect(state.loading).toBe(true);
    expect(state.error).toBeNull();
  });

  it('sets refreshing=true on pending when isRefresh=true', () => {
    const action = loadProducts.pending('req-id', { isRefresh: true });
    const state = reducer(initialState, action);
    expect(state.refreshing).toBe(true);
    expect(state.loading).toBe(false);
  });

  it('populates products and clears loading on fulfilled', () => {
    const action = loadProducts.fulfilled(mockProducts, 'req-id', undefined);
    const state = reducer(initialState, action);
    expect(state.loading).toBe(false);
    expect(state.products).toHaveLength(25);
    expect(state.currentPage).toBe(1);
    expect(state.lastFetchedAt).not.toBeNull();
  });

  it('shows first page of 10 in visibleProducts after fulfilled', () => {
    const action = loadProducts.fulfilled(mockProducts, 'req-id', undefined);
    const state = reducer(initialState, action);
    expect(state.visibleProducts).toHaveLength(10);
  });

  it('sets error and clears loading on rejected', () => {
    const action = loadProducts.rejected(
      new Error('Network error'),
      'req-id',
      undefined,
      'Network error',
    );
    const state = reducer(initialState, action);
    expect(state.loading).toBe(false);
    expect(state.error).toBe('Network error');
  });
});
