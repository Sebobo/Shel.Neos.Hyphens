const esbuild = require('esbuild');
const extensibilityMap = require('@neos-project/neos-ui-extensibility/extensibilityMap.json');
const CssModulesPlugin = require('esbuild-css-modules-plugin');
const isWatch = process.argv.includes('--watch');

/** @type {import("esbuild").BuildOptions} */
const options = {
    logLevel: 'info',
    bundle: true,
    minify: !isWatch,
    target: 'es2020',
    entryPoints: { Plugin: 'src/index.js' },
    loader: {
        '.js': 'tsx',
    },
    // Ignore tsconfig.json files in parent directories (e.g. the Neos project root)
    tsconfigRaw: {},
    plugins: [
        // The names of the css classes have to be unique in the backend: the stylesheets of
        // all the plugins are loaded together, and the rule of one plugin would otherwise
        // hit the elements of another one.
        CssModulesPlugin({
            force: true,
            emitDeclarationFile: false,
            localsConvention: 'camelCaseOnly',
            namedExports: true,
            inject: false,
        }),
    ],
    alias: extensibilityMap,
    outdir: '../../../Public/HyphensEditor',
};

if (isWatch) {
    esbuild.context(options).then((ctx) => ctx.watch());
} else {
    esbuild.build(options);
}
