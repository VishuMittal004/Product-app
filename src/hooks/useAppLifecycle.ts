import {useEffect, useRef} from 'react';
import {AppState, AppStateStatus} from 'react-native';
import {useAppDispatch, useAppSelector} from '../store/hooks';
import {loadProducts} from '../store/slices/productsSlice';
import {selectLastFetchedAt} from '../store/selectors';
import {isDataStale} from '../utils/helpers';
import {STALE_THRESHOLD_MS} from '../constants';

/**
 * Monitors React Native AppState transitions and automatically refreshes
 * product data when the app returns to the foreground with stale data.
 *
 * Lifecycle states handled:
 *   active     — app is in foreground and responsive
 *   inactive   — transitional state (iOS only: calls, control centre)
 *   background — app is minimised
 *
 * Strategy:
 *   • On 'background' → record the time the app left foreground.
 *   • On 'active' ← from background → check staleness; refresh if needed.
 *
 * This hook should be mounted once at the root level of the app.
 */
function useAppLifecycle(): void {
  const dispatch = useAppDispatch();
  const lastFetchedAt = useAppSelector(selectLastFetchedAt);

  /**
   * Keep lastFetchedAt in a ref so the AppState listener callback always
   * reads the latest value without needing to be re-subscribed.
   */
  const lastFetchedAtRef = useRef<number | null>(lastFetchedAt);
  useEffect(() => {
    lastFetchedAtRef.current = lastFetchedAt;
  }, [lastFetchedAt]);

  const previousAppState = useRef<AppStateStatus>('active');

  useEffect(() => {
    const subscription = AppState.addEventListener(
      'change',
      (nextState: AppStateStatus) => {
        const prev = previousAppState.current;

        if (prev === 'background' && nextState === 'active') {
          // App has returned from background — check if data is stale
          if (isDataStale(lastFetchedAtRef.current, STALE_THRESHOLD_MS)) {
            console.log(
              '[AppLifecycle] Data is stale, triggering background refresh',
            );
            dispatch(loadProducts({isRefresh: true}));
          }
        }

        previousAppState.current = nextState;
      },
    );

    return () => {
      subscription.remove();
    };
  }, [dispatch]);
}

export default useAppLifecycle;
