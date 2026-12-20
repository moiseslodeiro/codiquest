/** @type { import("eslint").Linter.FlatConfig } */
module.exports = {
  root: true,
  extends: ['eslint:recommended', 'plugin:svelte/recommended', 'prettier'],
  parserOptions: {
    sourceType: 'module',
    ecmaVersion: 2022,
    extraFileExtensions: ['.svelte']
  },
  env: {
    browser: true,
    es2017: true,
    node: true
  },
  globals: {
    // Loaded globally by src/lib/third/prism/prism.js
    Prism: 'readonly',
    // Replaced at build time by vite.config.js define
    __COMMIT_HASH__: 'readonly'
  },
  // Vendored third-party library
  ignorePatterns: ['src/lib/third/prism/prism.js'],
  rules: {
    // Rendered HTML is produced by sanitize-html or trusted static markup
    'svelte/no-at-html-tags': 'off',
    'no-unused-vars': ['error', { argsIgnorePattern: '^_', varsIgnorePattern: '^_' }]
  }
};
