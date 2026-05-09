import React, {memo} from 'react';
import {ActivityIndicator, StyleSheet, View} from 'react-native';

interface LoadingOverlayProps {
  /** Show as full-screen overlay vs inline centered block */
  fullscreen?: boolean;
}

/**
 * Centered ActivityIndicator used during initial product fetch.
 */
const LoadingOverlay = memo(({fullscreen = true}: LoadingOverlayProps) => (
  <View style={[styles.container, fullscreen && styles.fullscreen]}>
    <ActivityIndicator size="large" color="#1D4ED8" />
  </View>
));

LoadingOverlay.displayName = 'LoadingOverlay';

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32,
  },
  fullscreen: {
    flex: 1,
  },
});

export default LoadingOverlay;
