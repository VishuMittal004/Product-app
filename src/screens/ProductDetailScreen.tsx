import React, {useCallback, useMemo} from 'react';
import {
  Image,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {useAppDispatch, useAppSelector} from '../store/hooks';
import {toggleFavorite} from '../store/slices/productsSlice';
import {
  makeSelectIsFavorite,
  makeSelectProductById,
} from '../store/selectors';
import EmptyState from '../components/EmptyState';
import {formatPrice} from '../utils/helpers';
import type {RootStackParamList} from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'ProductDetail'>;

const ProductDetailScreen: React.FC<Props> = ({route, navigation}) => {
  const {productId} = route.params;
  const dispatch = useAppDispatch();

  // ── Selectors (stable — productId never changes on this screen) ────────────
  const selectProduct = useMemo(
    () => makeSelectProductById(productId),
    [productId],
  );
  const selectIsFavorite = useMemo(
    () => makeSelectIsFavorite(productId),
    [productId],
  );

  const product = useAppSelector(selectProduct);
  const isFavorite = useAppSelector(selectIsFavorite);

  // ── Handlers ───────────────────────────────────────────────────────────────
  const handleToggleFavorite = useCallback(() => {
    dispatch(toggleFavorite(productId));
  }, [dispatch, productId]);

  const handleFavoritesNav = useCallback(() => {
    navigation.navigate('Favorites');
  }, [navigation]);

  // ── Guard: product not found ───────────────────────────────────────────────
  if (!product) {
    return (
      <SafeAreaView style={styles.safe}>
        <EmptyState
          emoji="🕵️"
          title="Product not found"
          subtitle="This product may have been removed."
        />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>

        {/* Product Image */}
        <View style={styles.imageContainer}>
          <Image
            source={{uri: product.image}}
            style={styles.image}
            resizeMode="contain"
            accessibilityLabel={`Image of ${product.title}`}
          />
        </View>

        {/* Meta */}
        <View style={styles.metaRow}>
          <Text style={styles.category}>
            {product.category.toUpperCase()}
          </Text>
          <Text style={styles.price}>{formatPrice(product.price)}</Text>
        </View>

        {/* Title */}
        <Text style={styles.title}>{product.title}</Text>

        {/* Description */}
        <Text style={styles.descriptionLabel}>Description</Text>
        <Text style={styles.description}>{product.description}</Text>

        {/* Action Buttons */}
        <View style={styles.actionsRow}>
          <TouchableOpacity
            style={[
              styles.actionBtn,
              isFavorite ? styles.actionBtnActive : styles.actionBtnOutline,
            ]}
            onPress={handleToggleFavorite}
            accessibilityRole="button"
            accessibilityLabel={
              isFavorite ? 'Remove from favorites' : 'Add to favorites'
            }>
            <Text
              style={[
                styles.actionBtnText,
                isFavorite
                  ? styles.actionBtnTextActive
                  : styles.actionBtnTextOutline,
              ]}>
              {isFavorite ? '♥  Saved' : '♡  Save'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.actionBtn, styles.actionBtnSecondary]}
            onPress={handleFavoritesNav}
            accessibilityRole="button"
            accessibilityLabel="Go to favorites screen">
            <Text style={styles.actionBtnTextSecondary}>View Favorites</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  scrollContent: {
    paddingBottom: 40,
  },
  imageContainer: {
    backgroundColor: '#F9FAFB',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 32,
    marginBottom: 8,
  },
  image: {
    width: 220,
    height: 220,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginBottom: 8,
  },
  category: {
    fontSize: 11,
    fontWeight: '700',
    color: '#9CA3AF',
    letterSpacing: 1,
  },
  price: {
    fontSize: 22,
    fontWeight: '800',
    color: '#1D4ED8',
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
    paddingHorizontal: 20,
    lineHeight: 26,
    marginBottom: 20,
  },
  descriptionLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: '#6B7280',
    paddingHorizontal: 20,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginBottom: 8,
  },
  description: {
    fontSize: 15,
    color: '#374151',
    paddingHorizontal: 20,
    lineHeight: 24,
    marginBottom: 32,
  },
  actionsRow: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    gap: 12,
  },
  actionBtn: {
    flex: 1,
    height: 48,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionBtnActive: {
    backgroundColor: '#EF4444',
  },
  actionBtnOutline: {
    borderWidth: 2,
    borderColor: '#EF4444',
  },
  actionBtnSecondary: {
    backgroundColor: '#1D4ED8',
  },
  actionBtnText: {
    fontSize: 15,
    fontWeight: '700',
  },
  actionBtnTextActive: {
    color: '#FFFFFF',
  },
  actionBtnTextOutline: {
    color: '#EF4444',
  },
  actionBtnTextSecondary: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
});

export default ProductDetailScreen;
