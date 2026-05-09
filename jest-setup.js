/**
 * jest-setup.js
 *
 * Global setup file executed before each Jest test suite.
 * Mocks native modules that are unavailable in the JS-only test environment.
 */

// Mock AsyncStorage — the real module requires a native bridge
jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock'),
);
