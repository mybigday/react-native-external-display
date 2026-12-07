module.exports = {
  root: true,
  extends: [
    '@fugood/eslint-config-react',
    // 'plugin:ft-flow/recommended',
  ],
  parser: 'hermes-eslint',
  plugins: [
    'ft-flow'
  ],
  env: {
    node: true,
    browser: true,
    jest: true,
  },
  rules: {
    'import/order': 0,
    // `defaultProps` of function components is no longer supported in React 19
    'react/require-default-props': 0,
  },
  settings: {
    'import/resolver': {
      node: {
        extensions: ['.js', '.jsx', '.json', '.native.js', '.ios.js', '.android.js'],
      },
    },
  },
}
