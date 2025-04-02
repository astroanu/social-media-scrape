module.exports = {
    parser: 'babel-ts',
    plugins: ['@trivago/prettier-plugin-sort-imports'],
    trailingComma: 'es5',
    tabWidth: 4,
    semi: false,
    singleQuote: true,
    bracketSpacing: true,
    arrowParens: 'always',
    importOrderSeparation: true,
    importOrderSortSpecifiers: true,
    printWidth: 100,
    overrides: [
        {
            files: './**/*.json',
            options: {
                parser: 'json',
                printWidth: 80,
            },
        },
    ]
}