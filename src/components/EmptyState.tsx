import React, {memo} from 'react';
import {StyleSheet, Text, View} from 'react-native';

interface EmptyStateProps {
  title?: string;
  subtitle?: string;
  emoji?: string;
}

/**
 * Generic empty-state placeholder used on both the Product List
 * (when search returns 0 results) and the Favorites screen.
 */
const EmptyState = memo(
  ({
    title = 'Nothing here yet',
    subtitle = 'Check back later.',
    emoji = '📭',
  }: EmptyStateProps) => {
    return (
      <View style={styles.container} accessibilityRole="text">
        <Text style={styles.emoji}>{emoji}</Text>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.subtitle}>{subtitle}</Text>
      </View>
    );
  },
);

EmptyState.displayName = 'EmptyState';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32,
  },
  emoji: {
    fontSize: 52,
    marginBottom: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: '#374151',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    color: '#9CA3AF',
    textAlign: 'center',
    lineHeight: 20,
  },
});

export default EmptyState;
