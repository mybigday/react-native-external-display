const path = require('path')
// eslint-disable-next-line import/no-unresolved
const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config')

/**
 * Metro configuration
 * https://reactnative.dev/docs/metro
 *
 * @type {import('@react-native/metro-config').MetroConfig}
 */
const config = {
  resolver: {
    // Make the linked package (file:../react-native-external-display)
    // resolve `react` / `react-native` from this app
    nodeModulesPaths: [path.resolve(__dirname, 'node_modules')],
  },
  watchFolders: [path.resolve(__dirname, '../react-native-external-display')],
}

module.exports = mergeConfig(getDefaultConfig(__dirname), config)
