import terser from '@rollup/plugin-terser';
import { babel } from '@rollup/plugin-babel';

export default {
    input: './src/index.js',
    output: [
        { dir: './dist', entryFileNames: 'dom-images-extractor.min.js', format: 'umd', name: 'findImagesFrom' }
    ],
    plugins: [
        babel({
            babelHelpers: 'bundled',
            exclude: 'node_modules/**',
            babelrc: false,
            configFile: false,
            presets: [['@babel/preset-env', { modules: false }]],
        }),
        terser()
    ]
};
