import js from '@eslint/js'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import { defineConfig, globalIgnores } from 'eslint/config'
import globals from 'globals'
import tseslint from 'typescript-eslint'

export default defineConfig([
    globalIgnores(['dist']),
    {
        files: ['**/*.{ts,tsx}'],
        extends: [
            js.configs.recommended,
            tseslint.configs.recommended,
            reactHooks.configs.flat.recommended,
            reactRefresh.configs.vite,
        ],
        languageOptions: {
            ecmaVersion: 2020,
            globals: globals.browser,
        },
        plugins: {
            reactRefresh,
            reactHooks,
            '@typescript-eslint': tseslint,
        },
        rules: {
            'react-refresh/only-export-components': [
                'warn',
                { allowConstantExport: true },
            ],
            'no-unused-vars': 'warn',
            '@typescript-eslint/no-unused-vars': 'warn',
            /* React / Vite */
            'react-refresh/only-export-components': 'off',
            'react/react-in-jsx-scope': 'off',
            'react/prop-types': 'off',
            /* General rules */
            'no-nested-ternary': 'warn',
            'react/jsx-key': 'error',
            'react/jsx-filename-extension': [1, { extensions: ['ts', '.tsx'] }],
            'react/style-prop-object': 'off',
            'react/no-unstable-nested-components': 'warn', //turn this to "off" if it's fine
        },
    },
])
