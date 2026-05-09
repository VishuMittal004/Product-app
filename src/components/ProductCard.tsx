import React, {memo, useCallback, useMemo} from 'react';
import {
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {useAppDispatch, useAppSelector} from '../store/hooks';
import {toggleFavorite} from '../store/slices/productsSlice';
import {makeSelectIsFavorite} from '../store/selectors';
import {formatPrice, truncate} from '../utils/helpers';
import type {Product} from '../types';

interface ProductCardProps {
  product: Product;
  onPress: (product: Product) => void;
}

/**
 * ProductCard is memoized to avoid re-rendering when unrelated state changes.
 * Each card independently subscribes to its own favorite status via a
 * per-instance memoized selector factory.
 */
const ProductCard = memo(({product, onPress}: ProductCardProps) => {
  const dispatch = useAppDispatch();

  // Create a stable memoized selector for THIS product's favorite state
  const selectIsFavorite = useMemo(
    () => makeSelectIsFavorite(product.id),
    [product.id],
  );
  const isFavorite = useAppSelector(selectIsFavorite);

  const handlePress = useCallback(() => {
    onPress(product);
  }, [onPress, product]);

  const handleFavoriteToggle = useCallback(() => {
    dispatch(toggleFavorite(product.id));
  }, [dispatch, product.id]);

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={handlePress}
      activeOpacity={0.85}
      accessibilityRole="button"
      accessibilityLabel={`View details for ${product.title}`}>
      <Image
        source={{uri: product.image}}
        style={styles.image}
        resizeMode="contain"
      />

      <View style={styles.info}>
        <Text style={styles.category}>{product.category.toUpperCase()}</Text>
        <Text style={styles.title} numberOfLines={2}>
          {truncate(product.title, 60)}
        </Text>
        <View style={styles.footer}>
          <Text style={styles.price}>{formatPrice(product.price)}</Text>
          <TouchableOpacity
            onPress={handleFavoriteToggle}
            style={styles.favoriteBtn}
            accessibilityRole="button"
            accessibilityLabel={
              isFavorite ? 'Remove from favorites' : 'Add to favorites'
            }
            hitSlop={{top: 8, bottom: 8, left: 8, right: 8}}>
            <Text style={styles.favoriteBtnText}>
              {isFavorite ? '♥' : '♡'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
});

ProductCard.displayName = 'ProductCard';

const styles = StyleSheet.create({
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
    width: 80,
    height: 80,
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
    lineHeight: 20,
    flex: 1,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  price: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1D4ED8',
  },
  favoriteBtn: {
    padding: 4,
  },
  favoriteBtnText: {
    fontSize: 22,
    color: '#EF4444',
  },
});

export default ProductCard;
