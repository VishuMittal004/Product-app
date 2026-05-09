import {useDispatch, useSelector} from 'react-redux';
import type {TypedUseSelectorHook} from 'react-redux';
import type {AppDispatch, RootState} from './store';

/**
 * Pre-typed `useDispatch` — always use this instead of the raw hook
 * so that async thunk types are correctly inferred at call sites.
 */
export const useAppDispatch: () => AppDispatch = useDispatch;

/**
 * Pre-typed `useSelector` — avoids having to import RootState everywhere.
 */
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
