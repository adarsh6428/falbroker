module.exports = {
    root: true,
    env: { browser: true, es2020: true },
    extends: [
        'eslint:recommended',
        'plugin:@typescript-eslint/recommended',
        'plugin:react/recommended',
        'airbnb',
        'airbnb/hooks',
        'prettier',
        'plugin:import/typescript',
        'plugin:@typescript-eslint/recommended',
    ],
    ignorePatterns: ['dist', '.eslintrc.cjs'],
    parser: '@typescript-eslint/parser',
    plugins: ['react-refresh', 'react', '@typescript-eslint'],
    rules: {
        'react-refresh/only-export-components': [
            'warn',
            { allowConstantExport: true },
        ],
        'no-unused-vars': 'off',
        '@typescript-eslint/no-unused-vars': 'warn',
        '@typescript-eslint/no-explicit-any': 'warn',

        /* React / Vite */
        'react-refresh/only-export-components': 'off',
        'react/react-in-jsx-scope': 'off',
        'react/prop-types': 'off',

        /* Airbnb relaxations */
        'import/extensions': 'off',
        'import/prefer-default-export': 'off',
        'react/function-component-definition': 'off',
        'react/jsx-props-no-spreading': 'off',
        'react/require-default-props': 'off',
        'react/destructuring-assignment': 'off',
        'import/no-cycle': 'off',

        /* General rules */
        'no-use-before-define': 'off',
        'no-shadow': 'off',
        'consistent-return': 'off',
        'no-nested-ternary': 'warn',
        'react/jsx-key': 'error',

        'react/jsx-filename-extension': [1, { extensions: ['ts', '.tsx'] }],
        'react/style-prop-object': 'off',
        'react/no-unstable-nested-components': 'warn', //turn this to "off" if it's fine
    },
    settings: {
        'import/resolver': {
            typescript: {}, // this loads <rootdir>/tsconfig.json to eslint
        },
    },
}
