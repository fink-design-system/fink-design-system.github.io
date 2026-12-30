# Woher die Größe kommt

Stand 2026-12-30. Erzeugt mit `pnpm spike:sourcemap`, nicht von Hand bearbeiten.

Beim Seitenaufruf geladene Skripte, per Source Map ihrer Herkunft zugeordnet. Minifiziert in KB. „gzip“ ist der Anteil an der gzip-Größe des jeweiligen Chunks.
Das npm-Paket `@fink-ui/components` liefert keine Source Maps; seine Chunks sind über die Dateinamen zugeordnet (Fink-Komponenten, KoliBri-Komponenten, übriger Stencil-Kern) und deshalb gröber gruppiert.

## Übersicht

| Herkunft | Fink 0.11.0 (KoliBri 5.1.0-rc.1) (gzip) | React Aria (gzip) | Lion (gzip) |
| --- | ---: | ---: | ---: |
| Fink core | 96 | – | – |
| React Aria library | – | 92 | – |
| React | 66 | 66 | – |
| Fink theme | 53 | – | – |
| Lion library | – | – | 41 |
| other | 18 | 1 | 1,2 |
| KoliBri components | 16 | – | – |
| Lion dependencies | – | – | 13 |
| Lit | – | – | 4,8 |
| Fink components | 4,4 | – | – |
| variant code | 0,8 | 2,2 | 3,6 |
| Vite runtime | 0,9 | – | 0,9 |
| Fink React layer | 0,9 | – | – |
| **Summe** | **256** | **161** | **65** |

## Fink 0.11.0 (KoliBri 5.1.0-rc.1): Einträge je Herkunft

- **Fink core**: 344 KB minifiziert, 96 KB gzip. theme-store-BTWhIysp-cjznk0AK.js 21, behavior-BSMtZILm-D6FEaq3a.js 7,8, index-KQw2tIyE.js 7,4, base-web-component-CdfOMd3a-CZL8wd4h.js 6,6, index-4ksx57np.js 5,1, index-WVQy0zsO.js 4,4, api--MH_DzJC-DNgAWnb_.js 3,9, index-BR-3wy25.js 3,8, bem-registry-D-s84g04-CwiI6FJ1.js 2,5, i18n-CyzeDxXi-CLSDMd6s.js 2,5, theme-host-C0xhvwgg.js 1,7, base-web-component-BbDrJWxK-zzmkQ2ol.js 1,7, … (72 Einträge)
- **React**: 213 KB minifiziert, 66 KB gzip. react-dom 62, react 2,5, scheduler 1,1
- **Fink theme**: 364 KB minifiziert, 53 KB gzip. index.mjs 46, info-loGZURL1.mjs 7,1, auto.mjs 0
- **other**: 41 KB minifiziert, 18 KB gzip. [unmapped] 17, assets/modulepreload-polyfill-P2Xu9kJm.js 0,4, assets/rolldown-runtime-Dl_DZoUm.js 0,3
- **KoliBri components**: 58 KB minifiziert, 16 KB gzip. kol-input-file 5,8, kol-input-text 5,7, kol-badge 3,8, kol-icon 0,9
- **Fink components**: 9,6 KB minifiziert, 4,4 KB gzip. fink-file-upload 2,2, fink-tag-input 1,4, fink-chip 0,7
- **Vite runtime**: 1,7 KB minifiziert, 0,9 KB gzip. preload-helper-DdBB-4Xk.js 0,9
- **Fink React layer**: 5,9 KB minifiziert, 0,9 KB gzip. index.mjs 0,9
- **variant code**: 1,2 KB minifiziert, 0,8 KB gzip. kolibri/main.tsx 0,5, shared/config.ts 0,3

## React Aria: Einträge je Herkunft

- **React Aria library**: 346 KB minifiziert, 92 KB gzip. react-aria 76, react-aria-components 9,3, react-stately 5,3, @internationalized/string 0,5, use-sync-external-store 0,2, clsx 0,1
- **React**: 213 KB minifiziert, 66 KB gzip. react-dom 62, react 2,5, scheduler 1,1
- **variant code**: 6,2 KB minifiziert, 2,2 KB gzip. shared/texts.ts 0,6, react-aria/TagInput.tsx 0,6, react-aria/FileUpload.tsx 0,5, shared/config.ts 0,3, react-aria/main.tsx 0,2
- **other**: 2 KB minifiziert, 1 KB gzip. assets/modulepreload-polyfill-P2Xu9kJm.js 0,4, assets/rolldown-runtime-Dl_DZoUm.js 0,3, [unmapped] 0,3

## Lion: Einträge je Herkunft

- **Lion library**: 160 KB minifiziert, 41 KB gzip. form-core 13, overlays 9,4, input-file 5,9, combobox 4,3, listbox 3,2, localize 2,4, core 2,1, button 1, exports 0
- **Lion dependencies**: 42 KB minifiziert, 13 KB gzip. @popperjs/core 7, @bundled-es-modules/message-format 5,5, @open-wc/scoped-elements 0,2, singleton-manager 0,2, @open-wc/dedupe-mixin 0
- **Lit**: 19 KB minifiziert, 4,8 KB gzip. lit-html 2,8, @lit/reactive-element 1,8, lit-element 0,2
- **variant code**: 12 KB minifiziert, 3,6 KB gzip. lion/tag-input.ts 1,4, lion/file-upload.ts 1,1, shared/texts.ts 0,6, shared/config.ts 0,3, lion/main.ts 0,2
- **other**: 3,3 KB minifiziert, 1,2 KB gzip. [unmapped] 0,9, assets/modulepreload-polyfill-P2Xu9kJm.js 0,4
- **Vite runtime**: 1,7 KB minifiziert, 0,9 KB gzip. preload-helper-DdBB-4Xk.js 0,9

## KoliBri-Theme je Komponente

Unkomprimiert in KB. „icons“ ist mitgeliefertes Icon-CSS (Font Awesome, Codicons, Kolicons, @font-face), „styles“ der Rest.

| Komponente | Gesamt | davon icons | styles | styles gzip | nach Kürzung | nach Kürzung gzip |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| (shared) | 126 | 119 | 7,6 | 1,8 | 9,2 | 2,3 |
| kol-table-stateful | 50 | 0 | 50 | 4,4 | 50 | 4,4 |
| kol-table-stateless | 50 | 0 | 50 | 4,4 | 50 | 4,4 |
| kol-input-checkbox | 39 | 0 | 39 | 3,2 | 39 | 3,2 |
| kol-single-select | 26 | 0 | 26 | 2,7 | 26 | 2,7 |
| kol-combobox | 24 | 0 | 24 | 2,6 | 24 | 2,6 |
| kol-input-file | 24 | 0 | 24 | 2,5 | 24 | 2,5 |
| kol-pagination | 23 | 0 | 23 | 2,7 | 23 | 2,7 |
| kol-input-radio | 23 | 0 | 23 | 2,2 | 23 | 2,2 |
| kol-select | 21 | 0 | 21 | 2,4 | 21 | 2,4 |
| kol-textarea | 19 | 0 | 19 | 2,3 | 19 | 2,3 |
| kol-input-number | 19 | 0 | 19 | 2,3 | 19 | 2,3 |
| kol-input-date | 19 | 0 | 19 | 2,3 | 19 | 2,3 |
| kol-input-email | 19 | 0 | 19 | 2,2 | 19 | 2,2 |
| kol-input-password | 19 | 0 | 19 | 2,2 | 19 | 2,2 |
| kol-input-text | 19 | 0 | 19 | 2,2 | 19 | 2,2 |
| kol-input-range | 18 | 0 | 18 | 2,2 | 18 | 2,2 |
| kol-input-color | 17 | 0 | 17 | 2,1 | 17 | 2,1 |
| kol-toolbar | 10 | 0 | 10 | 1,1 | 10 | 1,1 |
| kol-form | 8,5 | 0 | 8,5 | 1,4 | 8,5 | 1,4 |
| kol-drawer | 8 | 0 | 8 | 1,2 | 8 | 1,2 |
| kol-nav | 7,8 | 0 | 7,8 | 1,1 | 7,8 | 1,1 |
| kol-alert | 7,5 | 0 | 7,5 | 1,2 | 7,5 | 1,2 |
| kol-dialog, kol-modal | 6,6 | 0 | 6,6 | 1 | 6,6 | 1 |
| kol-split-button | 6,6 | 0 | 6,6 | 0,9 | 6,6 | 0,9 |
| kol-card | 6,3 | 0 | 6,3 | 1 | 6,3 | 1 |
| kol-popover-button | 5 | 0 | 5 | 0,8 | 5 | 0,8 |
| kol-button | 4,6 | 0 | 4,6 | 0,7 | 4,6 | 0,7 |
| kol-link-button | 4,5 | 0 | 4,5 | 0,7 | 4,5 | 0,7 |
| kol-tabs | 2,4 | 0 | 2,4 | 0,7 | 2,4 | 0,7 |
| kol-accordion | 1,4 | 0 | 1,4 | 0,5 | 1,4 | 0,5 |
| kol-button-link | 1,2 | 0 | 1,2 | 0,4 | 1,2 | 0,4 |
| kol-details | 1,1 | 0 | 1,1 | 0,4 | 1,1 | 0,4 |
| kol-badge | 1 | 0 | 1 | 0,3 | 1 | 0,3 |
| kol-version | 1 | 0 | 1 | 0,3 | 1 | 0,3 |
| kol-tree-item | 1 | 0 | 1 | 0,4 | 1 | 0,4 |
| kol-breadcrumb | 1 | 0 | 1 | 0,4 | 1 | 0,4 |
| kol-meter | 0,8 | 0 | 0,8 | 0,3 | 0,8 | 0,3 |
| kol-progress | 0,7 | 0 | 0,7 | 0,2 | 0,7 | 0,2 |
| kol-link | 0,7 | 0 | 0,7 | 0,3 | 0,7 | 0,3 |
| kol-heading | 0,5 | 0 | 0,5 | 0,2 | 0,5 | 0,2 |
| kol-skip-nav | 0,5 | 0 | 0,5 | 0,3 | 0,5 | 0,3 |
| kol-tree | 0,2 | 0 | 0,2 | 0,2 | 0,2 | 0,2 |
| kol-abbr | 0,1 | 0 | 0,1 | 0,1 | 0,1 | 0,1 |
| kol-quote | 0,1 | 0 | 0,1 | 0,1 | 0,1 | 0,1 |
| **Summe** | **643** | **119** | **525** | **63** | **526** | **64** |
