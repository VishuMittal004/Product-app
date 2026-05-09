import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import type {RootStackParamList} from '../types';
import ProductListScreen from '../screens/ProductListScreen';
import ProductDetailScreen from '../screens/ProductDetailScreen';
import FavoritesScreen from '../screens/FavoritesScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

/**
 * Root navigator for the application.
 *
 * Uses Native Stack for best-in-class performance (native UINavigationController
 * on iOS and Fragment-based navigation on Android) with full TypeScript typing
 * enforced through RootStackParamList.
 */
const AppNavigator: React.FC = () => {
  return (
    <Stack.Navigator
      initialRouteName="ProductList"
      screenOptions={{
        headerStyle: {backgroundColor: '#FFFFFF'},
        headerTitleStyle: {
          fontSize: 17,
          fontWeight: '700',
          color: '#111827',
        },
        headerTintColor: '#1D4ED8',
        headerShadowVisible: false,
        contentStyle: {backgroundColor: '#F9FAFB'},
      }}>
      <Stack.Screen
        name="ProductList"
        component={ProductListScreen}
        options={{
          title: 'Product Explorer',
          headerRight: () => null, // Placeholder for future actions
        }}
      />
      <Stack.Screen
        name="ProductDetail"
        component={ProductDetailScreen}
        options={{
          title: 'Product Details',
          headerBackTitle: 'Back',
        }}
      />
      <Stack.Screen
        name="Favorites"
        component={FavoritesScreen}
        options={{
          title: 'My Favorites',
          headerBackTitle: 'Back',
        }}
      />
    </Stack.Navigator>
  );
};

export default AppNavigator;
