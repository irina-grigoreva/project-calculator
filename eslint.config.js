// eslint.config.cjs
const js = require('@eslint/js');
const pluginVue = require('eslint-plugin-vue');
const globals = require('globals');
const eslintConfigPrettier = require('eslint-config-prettier');

module.exports = [
    { ignores: ['dist/**', 'node_modules/**'] },

    js.configs.recommended,
    ...pluginVue.configs['flat/recommended'],

    {
        files: ['src/**/*.{js,jsx,vue}'],
        languageOptions: {
            ecmaVersion: 'latest',
            sourceType: 'module',
            globals: {
                ...globals.browser,
                import.meta: 'readonly',
            },
        },
        rules: {
            // твои правила
        },
    },

    {
        files: [
            'vite.config.*',
            'vitest.config.*',
            '**/*.config.*',
            'scripts/**/*.{js,ts}',
        ],
        languageOptions: { globals: globals.node },
    },

    eslintConfigPrettier,
];
