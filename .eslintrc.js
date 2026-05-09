module.exports = {
  root: true,
  extends: [
    '@react-native',
    'eslint:recommended',
  ],
  parser: '@typescript-eslint/parser',
  plugins: ['@typescript-eslint'],
  rules: {
    // Enforce consistent return types in async functions
    '@typescript-eslint/explicit-function-return-type': 'off',
    // Allow underscore-prefixed unused vars (common in RN codebases)
    '@typescript-eslint/no-unused-vars': [
      'warn',
      {argsIgnorePattern: '^_', varsIgnorePattern: '^_'},
    ],
    // Prefer const
    'prefer-const': 'error',
    // No console.log in production code — warn only so dev logs are allowed
    'no-console': ['warn', {allow: ['warn', 'log', 'error']}],
    // Require explicit access modifiers on class members
    'react/react-in-jsx-scope': 'off',
  },
  overrides: [
    {
      files: ['**/__tests__/**/*.{ts,tsx}', '**/*.test.{ts,tsx}'],
      env: {
        jest: true,
      },
      rules: {
        // Relax some rules in test files
        '@typescript-eslint/no-explicit-any': 'off',
      },
    },
  ],
};
