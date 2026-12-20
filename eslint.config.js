import js from '@eslint/js';
import svelte from 'eslint-plugin-svelte';
import prettier from 'eslint-config-prettier/flat';
import globals from 'globals';

export default [
  {
    ignores: [
      'src/lib/third/prism/prism.js',
      '.opencode/**',
      'node_modules/**',
      'build/**',
      '.svelte-kit/**'
    ]
  },
  js.configs.recommended,
  ...svelte.configs['flat/recommended'],
  prettier,
  {
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: 'module',
      globals: {
        ...globals.browser,
        ...globals.node,
        // Loaded globally by src/lib/third/prism/prism.js
        Prism: 'readonly',
        // Replaced at build time by vite.config.js define
        __COMMIT_HASH__: 'readonly'
      }
    },
    rules: {
      // Rendered HTML is produced by sanitize-html or trusted static markup
      'svelte/no-at-html-tags': 'off',
      // New plugin-svelte v3 rules kept off during the toolchain migration:
      // navigation uses manual base paths, route pages derive params from $page,
      // and existing each blocks are indexed; migrate them in a focused follow-up.
      'svelte/no-navigation-without-resolve': 'off',
      'svelte/require-each-key': 'off',
      'svelte/valid-prop-names-in-kit-pages': 'off',
      'no-unused-vars': [
        'error',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_', caughtErrors: 'none' }
      ]
    }
  }
];
