import React, {useCallback, useMemo} from 'react';
import {
  FlatList,
  Image,
  ListRenderItemInfo,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {useAppDispatch, useAppSelector} from '../store/hooks';
import {toggleFavorite} from '../store/slices/productsSlice';
import {selectFavoriteProducts} from '../store/selectors';
import EmptyState from '../components/EmptyState';
import {formatPrice, truncate} from '../utils/helpers';
import type {Product, RootStackParamList} from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'Favorites'>;

const FavoritesScreen: React.FC<Props> = ({navigation}) => {
  const dispatch = useAppDispatch();
  const favoriteProducts = useAppSelector(selectFavoriteProducts);

  // ── Handlers ───────────────────────────────────────────────────────────────

  const handleRemoveFavorite = useCallback(
    (id: number) => {
      dispatch(toggleFavorite(id));
    },
    [dispatch],
  );

  const handleProductPress = useCallback(
    (productId: number) => {
      navigation.navigate('ProductDetail', {productId});
    },
    [navigation],
  );

  // ── Render item ────────────────────────────────────────────────────────────

  const renderItem = useCallback(
    ({item}: ListRenderItemInfo<Product>) => (
      <TouchableOpacity
        style={styles.card}
        onPress={() => handleProductPress(item.id)}
        activeOpacity={0.85}
        accessibilityRole="button"
        accessibilityLabel={`View details for ${item.title}`}>
        <Image
          source={{uri: item.image}}
          style={styles.image}
          resizeMode="contain"
        />
        <View style={styles.info}>
          <Text style={styles.category}>{item.category.toUpperCase()}</Text>
          <Text style={styles.title} numberOfLines={2}>
            {truncate(item.title, 55)}
          </Text>
          <View style={styles.row}>
            <Text style={styles.price}>{formatPrice(item.price)}</Text>
            <TouchableOpacity
              style={styles.removeBtn}
              onPress={() => handleRemoveFavorite(item.id)}
              hitSlop={{top: 8, bottom: 8, left: 8, right: 8}}
              accessibilityRole="button"
              accessibilityLabel={`Remove ${item.title} from favorites`}>
              <Text style={styles.removeBtnText}>Remove</Text>
            </TouchableOpacity>
          </View>
        </View>
      </TouchableOpacity>
    ),
    [handleProductPress, handleRemoveFavorite],
  );

  const keyExtractor = useCallback(
    (item: Product) => `fav-${item.id}`,
    [],
  );

  // ── Counter header ─────────────────────────────────────────────────────────
  const ListHeader = useMemo(
    () => (
      <View style={styles.listHeader}>
        <Text style={styles.listHeaderText}>
          {favoriteProducts.length}{' '}
          {favoriteProducts.length === 1 ? 'item' : 'items'} saved
        </Text>
      </View>
    ),
    [favoriteProducts.length],
  );

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      <FlatList
        data={favoriteProducts}
        keyExtractor={keyExtractor}
        renderItem={renderItem}
        ListHeaderComponent={
          favoriteProducts.length > 0 ? ListHeader : null
        }
        ListEmptyComponent={
          <EmptyState
            emoji="🤍"
            title="No favorites yet"
            subtitle="Tap the heart icon on any product to save it here."
          />
        }
        contentContainerStyle={
          favoriteProducts.length === 0
            ? styles.emptyContainer
            : styles.list
        }
        initialNumToRender={10}
        windowSize={5}
        removeClippedSubviews
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  list: {
    paddingBottom: 32,
  },
  emptyContainer: {
    flexGrow: 1,
  },
  listHeader: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#F9FAFB',
  },
  listHeaderText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#6B7280',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  card: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    marginHorizontal: 16,
    marginVertical: 6,
    padding: 12,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  image: {
    width: 72,
    height: 72,
    borderRadius: 8,
    backgroundColor: '#F5F5F5',
  },
  info: {
    flex: 1,
    marginLeft: 12,
    justifyContent: 'space-between',
  },
  category: {
    fontSize: 10,
    fontWeight: '600',
    color: '#9CA3AF',
    letterSpacing: 0.8,
    marginBottom: 2,
  },
  title: {
    fontSize: 14,
    fontWeight: '500',
    color: '#111827',
    lineHeight: 19,
    flex: 1,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  price: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1D4ED8',
  },
  removeBtn: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    backgroundColor: '#FEF2F2',
    borderRadius: 6,
  },
  removeBtnText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#EF4444',
  },
});

export default FavoritesScreen;
