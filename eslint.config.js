// @ts-check
const eslint = require('@eslint/js');
const eslintPluginPrettierRecommended = require('eslint-plugin-prettier/recommended');
const globals = require('globals');

module.exports = [
    {
        ignores: ['css/**', 'node_modules/**']
    },
    {
        files: ['**/*.{js,mjs,cjs}'],
        ...eslint.configs.recommended,
        languageOptions: {
            ecmaVersion: 2022,
            sourceType: 'commonjs',
            globals: { ...globals.node }
        }
    },
    eslintPluginPrettierRecommended
];
