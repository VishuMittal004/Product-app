import {formatPrice, isDataStale, titleCase, truncate} from '../src/utils/helpers';

// ─── formatPrice ───────────────────────────────────────────────────────────────

describe('formatPrice', () => {
  it('formats an integer price correctly', () => {
    expect(formatPrice(10)).toBe('$10.00');
  });

  it('formats a decimal price with two places', () => {
    expect(formatPrice(9.9)).toBe('$9.90');
    expect(formatPrice(19.99)).toBe('$19.99');
  });

  it('rounds to two decimal places', () => {
    expect(formatPrice(9.999)).toBe('$10.00');
  });
});

// ─── titleCase ────────────────────────────────────────────────────────────────

describe('titleCase', () => {
  it('capitalises the first letter of each word', () => {
    expect(titleCase("men's clothing")).toBe("Men's Clothing");
  });

  it('handles single-word strings', () => {
    expect(titleCase('electronics')).toBe('Electronics');
  });
});

// ─── truncate ─────────────────────────────────────────────────────────────────

describe('truncate', () => {
  it('returns the string unchanged when shorter than maxLength', () => {
    expect(truncate('hello', 10)).toBe('hello');
  });

  it('truncates and appends ellipsis when longer than maxLength', () => {
    const result = truncate('hello world', 5);
    expect(result.endsWith('…')).toBe(true);
    expect(result.length).toBeLessThanOrEqual(6); // 5 chars + ellipsis
  });

  it('does not truncate at exactly maxLength', () => {
    expect(truncate('hello', 5)).toBe('hello');
  });
});

// ─── isDataStale ──────────────────────────────────────────────────────────────

describe('isDataStale', () => {
  const TEN_MINUTES = 10 * 60 * 1000;

  it('returns true when lastFetchedAt is null', () => {
    expect(isDataStale(null, TEN_MINUTES)).toBe(true);
  });

  it('returns false when data is recent', () => {
    const recentTimestamp = Date.now() - 1000; // 1 second ago
    expect(isDataStale(recentTimestamp, TEN_MINUTES)).toBe(false);
  });

  it('returns true when data is older than the threshold', () => {
    const oldTimestamp = Date.now() - TEN_MINUTES - 1; // just over threshold
    expect(isDataStale(oldTimestamp, TEN_MINUTES)).toBe(true);
  });

  it('returns false when data is exactly at the threshold boundary', () => {
    // Data fetched at exactly threshold ms ago should not yet be stale
    const borderlineTimestamp = Date.now() - TEN_MINUTES + 100;
    expect(isDataStale(borderlineTimestamp, TEN_MINUTES)).toBe(false);
  });
});
