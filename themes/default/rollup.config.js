import commonjs from '@rollup/plugin-commonjs';
import nodeResolve from '@rollup/plugin-node-resolve';
import typescript from '@rollup/plugin-typescript';

export default {
	// index: FINK_DEFAULT_THEME für registerFinkTheme; info: Theme-Namen, Tokens und defineFinkTheme ohne KoliBri-Styles;
	// auto: meldet das Theme beim Import an.
	input: { index: 'src/index.ts', info: 'src/info.ts', auto: 'src/auto.ts' },
	// Peer-Abhängigkeiten: Die App liefert die eine Instanz von KoliBri und der Theme-Registry (@fink-ui/components).
	external: (id) => /^@(public-ui|fink-ui)\/components(\/|$)/.test(id),
	output: [
		{ dir: 'dist', format: 'cjs', sourcemap: true, entryFileNames: '[name].cjs', chunkFileNames: '[name]-[hash].cjs' },
		{ dir: 'dist', format: 'es', sourcemap: true, entryFileNames: '[name].mjs', chunkFileNames: '[name]-[hash].mjs' },
	],
	plugins: [typescript(), nodeResolve(), commonjs()],
};
