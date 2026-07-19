import { tanstackConfig } from '@tanstack/eslint-config'

export default [
  {
    ignores: [
      'dist/**',
      'node_modules/**',
      'coverage/**',
      'storybook-static/**',
      'eslint.config.js',
      'prettier.config.js',
      'vite.config.js',
      'vite.config.ts',
    ],
  },

  ...tanstackConfig,

  // Relax rules for test files
  {
    files: ['**/*.test.ts', '**/*.test.tsx'],
    rules: {
      '@typescript-eslint/no-explicit-any': 'off',
      '@typescript-eslint/no-non-null-assertion': 'off',
      '@typescript-eslint/no-unnecessary-condition': 'off',
      'no-console': 'off',
    },
  },
]
