/**
 * Format a numeric price as a USD currency string.
 * e.g. 19.99 → "$19.99"
 */
export const formatPrice = (price: number): string =>
  `$${price.toFixed(2)}`;

/**
 * Capitalise the first letter of each word in a string.
 * Used to normalise category labels from the API.
 */
export const titleCase = (str: string): string =>
  str
    .toLowerCase()
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');

/**
 * Truncate a string to a given length, appending "…" if truncated.
 */
export const truncate = (str: string, maxLength: number): string =>
  str.length > maxLength ? `${str.slice(0, maxLength).trimEnd()}…` : str;

/**
 * Check whether a data timestamp is older than the given threshold.
 * Returns true if data should be considered stale.
 */
export const isDataStale = (
  lastFetchedAt: number | null,
  thresholdMs: number,
): boolean => {
  if (lastFetchedAt === null) {
    return true;
  }
  return Date.now() - lastFetchedAt > thresholdMs;
};
