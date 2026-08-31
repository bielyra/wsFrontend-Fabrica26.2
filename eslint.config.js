import js from '@eslint/js';
import globals from 'globals';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';

// Flat config, o unico formato que o ESLint 10 aceita. O arquivo antigo era um
// .eslintrc (env / extends: ['plugin:react/recommended'] / parserOptions) salvo
// com module.exports, entao nem carregava: num projeto "type": "module" o Node
// le este .js como ESM e module nao existe ali.
export default [
  { ignores: ['dist'] },
  js.configs.recommended,
  reactHooks.configs.flat['recommended-latest'],
  reactRefresh.configs.vite,
  {
    files: ['**/*.{js,jsx}'],
    languageOptions: {
      ecmaVersion: 'latest',
      globals: globals.browser,
      parserOptions: { ecmaFeatures: { jsx: true }, sourceType: 'module' },
    },
    rules: {
      // varsIgnorePattern deixa passar constante em CAPS declarada para
      // documentar um valor; o resto de variavel sem uso vira erro -- era o
      // no-unused-vars desligado do config antigo que escondia o import morto
      // do mapa.png no Contato.
      'no-unused-vars': ['error', { varsIgnorePattern: '^[A-Z_]' }],
    },
  },
];
