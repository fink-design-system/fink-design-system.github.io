# Fink Design System (*)

Fink basiert wie [KoliBri](https://public-ui.github.io/) vollständig auf dem Web-Components-Standard. In jedem
webbasierten Ansatz sind alle Komponenten robust wiederverwendbar: semantisch, im Verhalten und im Corporate Design.

Dieses Repository enthält die Doku-Website ([fink-design-system.github.io](https://fink-design-system.github.io/)).
Die Komponenten kommen aus npm. Die Starter-Galerie der Website baut die acht Vorlagen von
[`@fink-ui/create-app`](https://github.com/fink-design-system/component-library/tree/develop/packages/create-app)
(`website/scripts/build-samples.mjs`).

| Ordner                 | Inhalt                                                                                                      |
| ---------------------- | ----------------------------------------------------------------------------------------------------------- |
| [`website`](./website) | Doku-Website: Grundlagen, Theming, Katalog, Patterns, Kompositionen, a11y-Tests                             |
| [`themes`](./themes)   | Themes der Website, je Design-System ein privates Paket `@fink-website/theme-<name>` (nicht veröffentlicht) |

## Fink nutzen

Am schnellsten mit einer fertigen App (React, Vue, Angular, HTML, Next.js, React Router mit Server-Rendering, Nuxt,
Astro):

```bash
npm create @fink-ui/app@latest my-app -- --template react
```

Von Hand:

Apps installieren den Adapter ihres Frameworks (oder `@fink-ui/components`) und das Theme `@fink-ui/theme-default`
(die Bibliothek bringt keins mit). Alle Elemente heißen `fink-*`, in React, Vue und Angular heißen die Komponenten
`Fink*` (`FinkButton`, `FinkStepper` …).

```bash
pnpm add @fink-ui/react @fink-ui/theme-default
```

```tsx
import '@fink-ui/react/fink.css';
import '@fink-ui/theme-default/fink.css';
import '@fink-ui/theme-default/auto'; // meldet das Fink-Theme an
import { defineCustomElements, FinkButton, FinkTaskList } from '@fink-ui/react';

await defineCustomElements();
```

Schritt für Schritt für HTML, React, Vue und Angular:
[Getting Started](https://fink-design-system.github.io/#/getting-started).

## Lokal starten

```bash
pnpm install
pnpm --filter @fink-ui/website start      # Website unter http://localhost:5173
pnpm --filter @fink-ui/website test:a11y  # axe über alle Seiten, Sprachen, Farbschemata, Marken und Zustände
pnpm build:pages                          # Website und Starter-Galerie wie auf GitHub Pages (npm, Netz nötig)
```

## Lizenz

[EUPL-1.2](LICENSE)
