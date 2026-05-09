const {getDefaultConfig, mergeConfig} = require('@react-native/metro-config');
const path = require('path');

/**
 * Metro configuration
 * https://reactnative.dev/docs/metro
 *
 * @type {import('@react-native/metro-config').MetroConfig}
 */

// The REAL project path (no junction, no spaces issue for SHA-1).
// Gradle invokes Metro from the junction C:\RNProductExplorer, but Metro
// resolves module paths to the real path via Node's require(). By setting
// projectRoot to the real path, Metro's hasteFS matches what Node resolves.
const REAL_PROJECT_ROOT =
  'C:\\Users\\vishu\\Downloads\\internship project app\\ProductExplorer';

const config = {
  projectRoot: REAL_PROJECT_ROOT,
  watchFolders: [
    REAL_PROJECT_ROOT,
    'C:\\RNProductExplorer',
  ],
  resolver: {
    unstable_enableSymlinks: true,
  },
};

module.exports = mergeConfig(getDefaultConfig(REAL_PROJECT_ROOT), config);
