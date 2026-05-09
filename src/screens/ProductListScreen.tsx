import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  FlatList,
  ListRenderItemInfo,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import {
  clearError,
  loadNextPage,
  loadProducts,
  setSearchQuery,
} from '../store/slices/productsSlice';
import {
  selectError,
  selectHasMoreItems,
  selectLoading,
  selectRefreshing,
  selectSearchQuery,
  selectVisibleProducts,
} from '../store/selectors';
import ProductCard from '../components/ProductCard';
import SearchBar from '../components/SearchBar';
import ErrorView from '../components/ErrorView';
import EmptyState from '../components/EmptyState';
import LoadingOverlay from '../components/LoadingOverlay';
import useDebounce from '../hooks/useDebounce';
import { FLATLIST_CONFIG, SEARCH_DEBOUNCE_MS } from '../constants';
import type { Product, RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'ProductList'>;

const ProductListScreen: React.FC<Props> = ({ navigation }) => {
  const dispatch = useAppDispatch();

  // ── Selectors ──────────────────────────────────────────────────────────────
  const visibleProducts = useAppSelector(selectVisibleProducts);
  const loading = useAppSelector(selectLoading);
  const refreshing = useAppSelector(selectRefreshing);
  const error = useAppSelector(selectError);
  const storedQuery = useAppSelector(selectSearchQuery);
  const hasMore = useAppSelector(selectHasMoreItems);

  // ── Local input state (raw — unthrottled for instant feedback) ────────────
  const [inputValue, setInputValue] = useState<string>(storedQuery);

  // ── Debounced query (dispatched to Redux after delay) ─────────────────────
  const debouncedQuery = useDebounce<string>(inputValue, SEARCH_DEBOUNCE_MS);

  const isInitialMount = useRef(true);

  // Sync debounced query to Redux store
  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return; // skip dispatch on first mount — storedQuery already hydrated
    }
    dispatch(setSearchQuery(debouncedQuery));
  }, [debouncedQuery, dispatch]);

  // ── Initial data fetch ─────────────────────────────────────────────────────
  useEffect(() => {
    if (visibleProducts.length === 0) {
      dispatch(loadProducts());
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ── Event handlers ─────────────────────────────────────────────────────────

  const handleRefresh = useCallback(() => {
    dispatch(loadProducts({ isRefresh: true }));
  }, [dispatch]);

  const handleLoadMore = useCallback(() => {
    if (hasMore && !loading && !refreshing) {
      dispatch(loadNextPage());
    }
  }, [dispatch, hasMore, loading, refreshing]);

  const handleProductPress = useCallback(
    (product: Product) => {
      navigation.navigate('ProductDetail', { productId: product.id });
    },
    [navigation],
  );

  const handleRetry = useCallback(() => {
    dispatch(clearError());
    dispatch(loadProducts());
  }, [dispatch]);

  const handleFavoritesPress = useCallback(() => {
    navigation.navigate('Favorites');
  }, [navigation]);

  // ── Render helpers ─────────────────────────────────────────────────────────

  /**
   * renderItem is memoized with useCallback so FlatList does not re-create
   * the function reference on every render — important for performance with
   * removeClippedSubviews and windowed rendering enabled.
   */
  const renderItem = useCallback(
    ({ item }: ListRenderItemInfo<Product>) => (
      <ProductCard product={item} onPress={handleProductPress} />
    ),
    [handleProductPress],
  );

  const keyExtractor = useCallback(
    (item: Product) => item.id.toString(),
    [],
  );

  const ListFooter = useMemo(() => {
    if (!hasMore) {
      return null;
    }
    return <View style={styles.footerLoader} />;
  }, [hasMore]);

  const ListHeader = useMemo(
    () => (
      <SearchBar
        value={inputValue}
        onChangeText={setInputValue}
        placeholder="Search products…"
      />
    ),
    [inputValue],
  );

  // ── Render ─────────────────────────────────────────────────────────────────

  if (loading && visibleProducts.length === 0) {
    return (
      <SafeAreaView style={styles.safe}>
        <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
        <LoadingOverlay />
      </SafeAreaView>
    );
  }

  if (error && visibleProducts.length === 0) {
    return (
      <SafeAreaView style={styles.safe}>
        <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
        <ErrorView message={error} onRetry={handleRetry} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      {/* Favorites shortcut header button */}
      <View style={styles.headerRow}>
        <Text style={styles.headerTitle}>All Products</Text>
        <TouchableOpacity
          onPress={handleFavoritesPress}
          style={styles.favoritesBtn}
          accessibilityRole="button"
          accessibilityLabel="View favorites">
          <Text style={styles.favoritesBtnText}>♥ Favorites</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={visibleProducts}
        keyExtractor={keyExtractor}
        renderItem={renderItem}
        ListHeaderComponent={ListHeader}
        ListFooterComponent={ListFooter}
        ListEmptyComponent={
          <EmptyState
            emoji="🔍"
            title="No products found"
            subtitle={`No results for "${inputValue}". Try a different keyword.`}
          />
        }
        onRefresh={handleRefresh}
        refreshing={refreshing}
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.4}
        initialNumToRender={FLATLIST_CONFIG.INITIAL_NUM_TO_RENDER}
        windowSize={FLATLIST_CONFIG.WINDOW_SIZE}
        maxToRenderPerBatch={FLATLIST_CONFIG.MAX_TO_RENDER_PER_BATCH}
        updateCellsBatchingPeriod={FLATLIST_CONFIG.UPDATE_CELL_BATCH_SIZE}
        removeClippedSubviews
        contentContainerStyle={
          visibleProducts.length === 0 ? styles.emptyContainer : styles.list
        }
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 4,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#E5E7EB',
  },
  headerTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#374151',
  },
  favoritesBtn: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    backgroundColor: '#FEF2F2',
  },
  favoritesBtnText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#EF4444',
  },
  list: {
    paddingBottom: 24,
  },
  emptyContainer: {
    flexGrow: 1,
  },
  footerLoader: {
    height: 40,
  },
});

export default ProductListScreen;
