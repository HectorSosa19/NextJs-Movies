module.exports = {
  preset: 'react-native',
  setupFiles: ['react-native-gesture-handler/jestSetup'],
  transformIgnorePatterns: [
    'node_modules/(?!(@react-native|react-native|@react-navigation|react-native-.*)/)',
  ],
  moduleNameMapper: {
    '/env$': '<rootDir>/src/config/env.example.ts',
  },
};
