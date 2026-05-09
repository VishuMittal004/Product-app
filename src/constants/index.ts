/** Base URL for the Fake Store API */
export const API_BASE_URL = 'https://fakestoreapi.com';

/** Number of products to show per page */
export const ITEMS_PER_PAGE = 10;

/** Threshold (ms) after which stale data triggers a background refresh */
export const STALE_THRESHOLD_MS = 10 * 60 * 1000; // 10 minutes

/** Debounce delay (ms) for the search input */
export const SEARCH_DEBOUNCE_MS = 300;

/** AsyncStorage keys */
export const STORAGE_KEYS = {
  FAVORITES: '@ProductExplorer:favorites',
  SEARCH_QUERY: '@ProductExplorer:searchQuery',
  LAST_FETCHED_AT: '@ProductExplorer:lastFetchedAt',
} as const;

/** FlatList performance tuning */
export const FLATLIST_CONFIG = {
  INITIAL_NUM_TO_RENDER: 10,
  WINDOW_SIZE: 5,
  MAX_TO_RENDER_PER_BATCH: 10,
  UPDATE_CELL_BATCH_SIZE: 10,
} as const;
