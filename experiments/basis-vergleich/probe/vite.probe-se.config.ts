import { resolve } from 'node:path';
import { defineConfig } from 'vite';
const n = process.env.PROBE!;
/**
 * Gegenprobe: Komponentenmodule von KoliBri/Fink (dist/components) als seiteneffektfrei behandeln — so, als
 * stünde in @public-ui/components "sideEffects": false für diese Dateien. Vite übernimmt das package.json-Feld
 * beim Auflösen; der transform-Hook überschreibt es je Modul.
 */
const seiteneffektfrei = { name: 'seiteneffektfrei', transform: (_code: string, id: string) => (/@(public-ui|fink-ui)\/components\/dist\/components\//.test(id) ? { code: _code, moduleSideEffects: false, map: null } : null) };
export default defineConfig({ logLevel: 'warn', plugins: [seiteneffektfrei], build: { outDir: `dist-probe-se/${n}`, emptyOutDir: true, modulePreload: false, rollupOptions: { input: resolve(import.meta.dirname, `${n}.ts`) } } });
