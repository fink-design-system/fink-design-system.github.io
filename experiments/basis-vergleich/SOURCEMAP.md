# Woher die Größe kommt

Stand 2026-11-28. Erzeugt mit `pnpm spike:sourcemap`, nicht von Hand bearbeiten.

Beim Seitenaufruf geladene Skripte, per Source Map ihrer Herkunft zugeordnet. Minifiziert in KB. „gzip“ ist der Anteil an der gzip-Größe des jeweiligen Chunks.
Das npm-Paket `@fink-ui/components` liefert keine Source Maps; seine Chunks sind über die Dateinamen zugeordnet (Fink-Komponenten, KoliBri-Komponenten, übriger Stencil-Kern) und deshalb gröber gruppiert.

## Übersicht

| Herkunft | Fink 0.1.1 (KoliBri 5.0.0-beta.3) (gzip) | React Aria (gzip) | Lion (gzip) |
| --- | ---: | ---: | ---: |
| Fink core | 410 | – | – |
| React Aria library | – | 91 | – |
| React | 59 | 59 | – |
| Lion library | – | – | 42 |
| Fink components | 36 | – | – |
| KoliBri core | 35 | – | – |
| other | 19 | 0,6 | 1,8 |
| KoliBri components | 16 | – | – |
| Lion dependencies | – | – | 13 |
| Lit | 0,3 | – | 5 |
| variant code | 0,8 | 2,3 | 3,7 |
| Fink React layer | 0,6 | – | – |
| **Summe** | **577** | **153** | **66** |

## Fink 0.1.1 (KoliBri 5.0.0-beta.3): Einträge je Herkunft

- **Fink core**: 3.188 KB minifiziert, 410 KB gzip. index-CwRQlPpM.js 243, info-tuXhkPMr-D_FS6tGD.js 44, theme-store-DroJsU6S-CNdF9au3.js 29, index-KQw2tIyE.js 12, p-KQw2tIyE.js 12, behavior-DDo87iUM-BWYM0j39.js 8,2, index-CA3z5eXZ.js 6,4, props-from-config-DqFgiUwD-BlPibITX.js 6,4, index-BCmY273s.js 4,4, api-Ba9FNPRn-rdj2hyjm.js 3,9, p-Ds-2xh8j.js 3,7, index-CUP9kM-6.js 2,8, … (71 Einträge)
- **React**: 188 KB minifiziert, 59 KB gzip. react-dom 55, react 2,5, scheduler 1,1
- **Fink components**: 151 KB minifiziert, 36 KB gzip. fink-app-shell 2, fink-code-block 1,8, fink-file-upload 1,6, fink-calendar 1,6, fink-transfer-list 1,5, fink-carousel 1,3, fink-range-slider 1,2, fink-image-list 1,2, fink-menu 1,2, fink-tour 1,2, fink-consent-banner 1,1, fink-list 1, … (45 Einträge)
- **KoliBri core**: 97 KB minifiziert, 35 KB gzip. index-D1fZ9xFt.js 27, index 3,3, i18n-TlIXBsgS.js 2,5, component-names-DzmdvSkQ.js 0,7, bootstrap-Cz7Iq2I2.js 0,4, events-DdfMb1U7.js 0,3, @stencil/react-output-target 0,2, bem-registry-CrZZQahR.js 0,2, aria-current-service-4eUMzpeO.js 0,1, shared-state-Dn94ivRg.js 0,1, tooltip-open-tracking-CxHWKk8f.js 0, theme-store-DroJsU6S.js 0
- **other**: 44 KB minifiziert, 19 KB gzip. [unmapped] 19
- **KoliBri components**: 55 KB minifiziert, 16 KB gzip. kol-input-file 5,8, kol-input-text 5,6, kol-badge 3,7, kol-icon 1,1
- **variant code**: 1,2 KB minifiziert, 0,8 KB gzip. kolibri/main.tsx 0,4, shared/config.ts 0,3
- **Fink React layer**: 2,4 KB minifiziert, 0,6 KB gzip. index.mjs 0,6
- **Lit**: 1,2 KB minifiziert, 0,3 KB gzip. @lit/react 0,3

## React Aria: Einträge je Herkunft

- **React Aria library**: 325 KB minifiziert, 91 KB gzip. react-aria 76, react-aria-components 8,3, react-stately 5,6, @internationalized/string 0,5, use-sync-external-store 0,2, clsx 0,1
- **React**: 188 KB minifiziert, 59 KB gzip. react-dom 55, react 2,5, scheduler 1,1
- **variant code**: 6,1 KB minifiziert, 2,3 KB gzip. shared/texts.ts 0,7, react-aria/TagInput.tsx 0,6, react-aria/FileUpload.tsx 0,5, shared/config.ts 0,3, react-aria/main.tsx 0,2
- **other**: 1,3 KB minifiziert, 0,6 KB gzip. [unmapped] 0,6

## Lion: Einträge je Herkunft

- **Lion library**: 160 KB minifiziert, 42 KB gzip. form-core 13, overlays 9,5, input-file 6, combobox 4,4, listbox 3,3, localize 2,3, core 2,1, button 1, exports 0
- **Lion dependencies**: 43 KB minifiziert, 13 KB gzip. @popperjs/core 7,4, @bundled-es-modules/message-format 5,6, @open-wc/scoped-elements 0,2, singleton-manager 0,2, @open-wc/dedupe-mixin 0,1
- **Lit**: 19 KB minifiziert, 5 KB gzip. lit-html 2,9, @lit/reactive-element 1,9, lit-element 0,2
- **variant code**: 12 KB minifiziert, 3,7 KB gzip. lion/tag-input.ts 1,5, lion/file-upload.ts 1,1, shared/texts.ts 0,7, shared/config.ts 0,3, lion/main.ts 0,2
- **other**: 4,3 KB minifiziert, 1,8 KB gzip. [unmapped] 1,8

## KoliBri-Theme je Komponente

Unkomprimiert in KB. „icons“ ist mitgeliefertes Icon-CSS (Font Awesome, Codicons, Kolicons, @font-face), „styles“ der Rest.

| Komponente | Gesamt | davon icons | styles | styles gzip | nach Kürzung | nach Kürzung gzip |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| (shared) | 184 | 168 | 17 | 4,8 | 19 | 5,2 |
| kol-table-stateful | 69 | 0 | 69 | 8,2 | 69 | 8,2 |
| kol-table-stateless | 69 | 0 | 69 | 8,2 | 69 | 8,2 |
| kol-input-checkbox | 51 | 0 | 51 | 4,9 | 51 | 4,9 |
| kol-single-select | 33 | 0 | 33 | 4,1 | 33 | 4,1 |
| kol-combobox | 33 | 0 | 33 | 4,1 | 33 | 4,1 |
| kol-input-file | 33 | 0 | 33 | 4,1 | 33 | 4,1 |
| kol-pagination | 32 | 0 | 32 | 4,4 | 32 | 4,4 |
| kol-input-radio | 31 | 0 | 31 | 3,7 | 31 | 3,7 |
| kol-select | 29 | 0 | 29 | 4,2 | 29 | 4,2 |
| kol-textarea | 26 | 0 | 26 | 3,8 | 26 | 3,8 |
| kol-input-number | 26 | 0 | 26 | 3,8 | 26 | 3,8 |
| kol-input-date | 26 | 0 | 26 | 3,8 | 26 | 3,8 |
| kol-input-email | 25 | 0 | 25 | 3,7 | 25 | 3,7 |
| kol-input-password | 25 | 0 | 25 | 3,7 | 25 | 3,7 |
| kol-input-text | 25 | 0 | 25 | 3,7 | 25 | 3,7 |
| kol-input-range | 25 | 0 | 25 | 3,7 | 25 | 3,7 |
| kol-input-color | 24 | 0 | 24 | 3,6 | 24 | 3,6 |
| kol-toolbar | 14 | 0 | 14 | 1,9 | 14 | 1,9 |
| kol-form | 13 | 0 | 13 | 2,7 | 13 | 2,7 |
| kol-drawer | 12 | 0 | 12 | 2,5 | 12 | 2,5 |
| kol-toast-container | 12 | 0 | 12 | 2,6 | 12 | 2,6 |
| kol-alert | 11 | 0 | 11 | 2,5 | 11 | 2,5 |
| kol-nav | 11 | 0 | 11 | 2 | 11 | 2 |
| kol-dialog, kol-modal | 11 | 0 | 11 | 2,5 | 11 | 2,5 |
| kol-card | 9,5 | 0 | 9,5 | 2,1 | 9,5 | 2,1 |
| kol-split-button | 9,2 | 0 | 9,2 | 1,7 | 9,2 | 1,7 |
| kol-popover-button | 7,3 | 0 | 7,3 | 1,6 | 7,3 | 1,6 |
| kol-button | 6,8 | 0 | 6,8 | 1,5 | 6,8 | 1,5 |
| kol-link-button | 6,7 | 0 | 6,7 | 1,5 | 6,7 | 1,5 |
| kol-accordion | 3,5 | 0 | 3,5 | 1,4 | 3,5 | 1,4 |
| kol-tabs | 3,1 | 0 | 3,1 | 1 | 3,1 | 1 |
| kol-version | 2,3 | 0 | 2,3 | 0,9 | 2,3 | 0,9 |
| kol-badge | 2,2 | 0 | 2,2 | 0,8 | 2,2 | 0,8 |
| kol-button-link | 2 | 0 | 2 | 0,6 | 2 | 0,6 |
| kol-details | 1,8 | 0 | 1,8 | 0,7 | 1,8 | 0,7 |
| kol-tree-item | 1,8 | 0 | 1,8 | 0,7 | 1,8 | 0,7 |
| kol-meter | 1,8 | 0 | 1,8 | 0,7 | 1,8 | 0,7 |
| kol-breadcrumb | 1,7 | 0 | 1,7 | 0,6 | 1,7 | 0,6 |
| kol-progress | 1,6 | 0 | 1,6 | 0,6 | 1,6 | 0,6 |
| kol-link | 1,4 | 0 | 1,4 | 0,6 | 1,4 | 0,6 |
| kol-heading | 1,1 | 0 | 1,1 | 0,5 | 1,1 | 0,5 |
| kol-skip-nav | 1,1 | 0 | 1,1 | 0,5 | 1,1 | 0,5 |
| kol-tree | 0,8 | 0 | 0,8 | 0,4 | 0,8 | 0,4 |
| kol-abbr | 0,7 | 0 | 0,7 | 0,4 | 0,7 | 0,4 |
| kol-quote | 0,6 | 0 | 0,6 | 0,4 | 0,6 | 0,4 |
| **Summe** | **917** | **168** | **750** | **117** | **752** | **117** |
