module.exports = {
  presets: ['module:@react-native/babel-preset'],
  env: {
    production: {
      plugins: ['closure-elimination', 'transform-remove-console'],
    },
  },
};
