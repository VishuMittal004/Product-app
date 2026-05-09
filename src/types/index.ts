// ─── Product Domain ────────────────────────────────────────────────────────────

export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
}

// ─── Navigation ────────────────────────────────────────────────────────────────

export type RootStackParamList = {
  ProductList: undefined;
  ProductDetail: { productId: number };
  Favorites: undefined;
};

/**
 * Global React Navigation type augmentation.
 * Required by React Navigation v6 so NavigationContainer and all
 * navigation hooks are correctly typed without explicit generics.
 * https://reactnavigation.org/docs/typescript/#specifying-default-types
 */
declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}

// ─── Redux State ───────────────────────────────────────────────────────────────

export interface ProductsState {
  /** Full list of products fetched from API */
  products: Product[];
  /** Slice of products visible based on current page */
  visibleProducts: Product[];
  /** IDs of favorited products */
  favorites: number[];
  /** Current search query string */
  searchQuery: string;
  /** Whether initial fetch is in progress */
  loading: boolean;
  /** Whether pull-to-refresh is in progress */
  refreshing: boolean;
  /** Error message from last failed fetch */
  error: string | null;
  /** Current page number for pagination */
  currentPage: number;
  /** How many items to show per page */
  itemsPerPage: number;
  /** Unix timestamp (ms) of last successful fetch */
  lastFetchedAt: number | null;
}

// ─── AsyncStorage persisted shape ─────────────────────────────────────────────

export interface PersistedState {
  favorites: number[];
  searchQuery: string;
  lastFetchedAt: number | null;
}
