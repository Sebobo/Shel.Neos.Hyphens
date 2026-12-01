const esbuild = require('esbuild');
const extensibilityMap = require('@neos-project/neos-ui-extensibility/extensibilityMap.json');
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
    alias: extensibilityMap,
    outdir: '../../../Public/HyphensEditor',
};

if (isWatch) {
    esbuild.context(options).then((ctx) => ctx.watch());
} else {
    esbuild.build(options);
}
