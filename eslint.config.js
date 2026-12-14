import js from '@eslint/js';
import prettier from 'eslint-config-prettier';
import jsxA11y from 'eslint-plugin-jsx-a11y';
import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import globals from 'globals';

export default [
  { ignores: ['dist', 'dist-api', 'coverage', '.audit-mail'] },
  js.configs.recommended,
  {
    files: ['**/*.{js,jsx}'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: globals.browser,
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    settings: { react: { version: 'detect' } },
    plugins: {
      react,
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
      'jsx-a11y': jsxA11y,
    },
    rules: {
      ...react.configs.flat.recommended.rules,
      ...react.configs.flat['jsx-runtime'].rules,
      ...reactHooks.configs.flat.recommended.rules,
      ...jsxA11y.flatConfigs.strict.rules,
      'react/prop-types': 'off',
      'react-refresh/only-export-components': ['error', { allowConstantExport: true }],
      // ობიექტიდან ველის „ამოგდება“ rest-ით (`const { body, ...summary } = article`)
      'no-unused-vars': ['error', { ignoreRestSiblings: true }],
      // useContent / useLoadMore-ის deps იგივე წესით მოწმდება, რაც useEffect-ის
      'react-hooks/exhaustive-deps': ['error', { additionalHooks: '^(useContent|useLoadMore)$' }],
      // F7: Safari / VoiceOver `list-style: none`-იან სიას სიის როლს აცლის — `role="list"` იქ
      // განზრახ წერია (F6 ღია საკითხი 2); სხვა ზედმეტი როლი კვლავ შეცდომაა
      'jsx-a11y/no-redundant-roles': ['error', { nav: ['navigation'], ul: ['list'], ol: ['list'] }],
      // F8: სქროლვადი ცხრილი (`role="region"`, 1.4.10) კლავიატურით უნდა სქროლავდეს — tabindex="0"
      'jsx-a11y/no-noninteractive-tabindex': [
        'error',
        { tags: [], roles: ['tabpanel', 'region'], allowExpressionValues: true },
      ],
    },
  },
  {
    files: [
      '*.config.js',
      'scripts/**/*.{js,mjs}',
      'src/**/*.test.{js,jsx}',
      'src/test/**',
      'src/**/__tests__/**',
    ],
    languageOptions: { globals: { ...globals.browser, ...globals.node } },
  },
  {
    // ტესტის დამხმარე ფაილები (fixtures) კომპონენტებს არ ექსპორტებს — fast refresh აქ არ არის
    files: ['src/**/__tests__/**'],
    rules: { 'react-refresh/only-export-components': 'off' },
  },
  {
    files: ['scripts/**/*.mjs'],
    languageOptions: { sourceType: 'module', globals: globals.node },
  },
  {
    // B1: server/ — Node 22 (ESM); frontend-ის იგივე წესები, ბრაუზერის გლობალების გარეშე
    files: ['server/**/*.{js,mjs}'],
    languageOptions: { sourceType: 'module', globals: globals.node },
  },
  prettier,
];
