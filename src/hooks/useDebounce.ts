import {useEffect, useRef, useState} from 'react';

/**
 * Debounce a rapidly-changing value by `delay` milliseconds.
 *
 * The returned value only updates once the caller has stopped
 * changing the input for the full delay period — ideal for search bars.
 *
 * @param value  The live value to debounce.
 * @param delay  Delay in milliseconds (default: 300 ms).
 */
function useDebounce<T>(value: T, delay: number = 300): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    // Clear any in-flight timer whenever value or delay changes
    if (timerRef.current !== null) {
      clearTimeout(timerRef.current);
    }

    timerRef.current = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      if (timerRef.current !== null) {
        clearTimeout(timerRef.current);
      }
    };
  }, [value, delay]);

  return debouncedValue;
}

export default useDebounce;
