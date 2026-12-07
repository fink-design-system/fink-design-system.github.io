import { resolve } from 'node:path';
import { defineConfig } from 'vite';
const n = process.env.PROBE!;
export default defineConfig({ logLevel: 'warn', build: { outDir: `dist-probe/${n}`, emptyOutDir: true, modulePreload: false, rollupOptions: { input: resolve(import.meta.dirname, `${n}.ts`) } } });
