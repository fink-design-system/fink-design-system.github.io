import { resolve } from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
const se = process.env.SE === '1';
const seiteneffektfrei = { name: 'seiteneffektfrei', transform: (code: string, id: string) => (se && /@(public-ui|fink-ui)\/components\/dist\/components\//.test(id) ? { code, moduleSideEffects: false, map: null } : null) };
export default defineConfig({ root: resolve(import.meta.dirname), base: './', logLevel: 'warn', plugins: [react(), seiteneffektfrei], build: { outDir: resolve(import.meta.dirname, `../dist-render-${se ? 'se' : 'orig'}`), emptyOutDir: true, rollupOptions: { input: resolve(import.meta.dirname, 'g-render.html') } } });
