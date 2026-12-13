# Fink-Theme

Theme-Paket `@fink-ui/theme-default`: gestaltet die KoliBri-Komponenten und die eigenen Komponenten von
`@fink-ui/components`. Die Bibliothek bringt kein Theme mit; dieses Paket ist **privat**, liegt nur in diesem Repository
und wird nicht veröffentlicht. Die Website meldet es vor `defineCustomElements()` an:

```js
import '@fink-ui/theme-default/fink.css'; // Icon-Fonts (Seitenschrift und Tokens im Dokument setzt die App)
import '@fink-ui/theme-default/auto'; // = registerFinkTheme(FINK_DEFAULT_THEME)
```

**Stand:** Umgezogen aus fink-design-system/component-library (`packages/theme-default`, Stand Commit `a796a44`). Der
Code braucht `@fink-ui/components` ab 0.2.0 (Theme-Registry, `dist/themes.mjs`). Bis dieses Release auf npm liegt, ist
das Paket nicht im pnpm-Workspace und wird weder gebaut noch getestet. Danach: in `pnpm-workspace.yaml` aufnehmen, den
Patch für `@public-ui/visual-tests` (`patches/`) unter `patchedDependencies` eintragen, die Website darauf umstellen und
den Workflow „Update snapshots“ für die Referenzbilder in `snapshots/` ergänzen.

```bash
pnpm build   # Tokens, Icon-Font-CSS, dann dist/ mit FINK_DEFAULT_THEME (rollup); braucht den Build von @fink-ui/components
pnpm start   # Vorschau aller KoliBri-Komponenten mit diesem Theme
pnpm test    # Theme-Schnittstelle (scripts/themes.test.mjs), dann Screenshot-Tests gegen snapshots/ (nur unter Linux, siehe CI)
```

| Ort                        | Inhalt                                                                                                                                                     |
| -------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/tokens/tokens.json`   | Design Tokens (Farben mit hell/dunkel, Schrift, Abstände, Radien)                                                                                          |
| `scripts/build-tokens.mjs` | erzeugt `src/tokens/generated.ts`: Tokens als Daten (`tokens`, `tokenDeclarations`) und den `:host`-Block `hostCss` (PROPERTIES-Sheet)                     |
| `src/index.ts`             | Theme `FINK` = `@public-ui/theme-default` + `src/overrides.ts`; `buildFinkTheme()` für eigene Themes; `FINK_DEFAULT_THEME` für `registerFinkTheme`         |
| `src/info.ts`              | Theme-Namen, Tokens und eigene Themes (`defineFinkTheme`) ohne KoliBri-Styles (`@fink-ui/theme-default/info`); die Registry liegt in `@fink-ui/components` |
| `src/auto.ts`              | `@fink-ui/theme-default/auto`: meldet `FINK_DEFAULT_THEME` beim Import an                                                                                  |
| `fink.css`                 | Dokument-Stylesheet für Apps: nur `inject-assets.css` (Icon-Fonts)                                                                                         |
| `inject-assets.css`        | Icon-Fonts für Apps, Vorschau und Screenshot-Tests                                                                                                         |
| `assets/icon-fonts`        | Kolicons, Codicons, Font Awesome der installierten Versionen (`pnpm prepare`)                                                                              |

Overrides referenzieren nur Tokens; was sich über Tokens ausdrücken lässt, gehört in `tokens.json`.

Custom Properties sind im Theming nicht empfohlen, aber möglich (ADR-15 in component-library): möglichst SCSS-Variablen
oder feste Werte, wo sinnvoll mit Begründung (`/* stylelint-disable-next-line fink/no-custom-properties */`). Das Theme
definiert nichts auf `:root`, höchstens auf `:host`. `pnpm lint:styles` meldet Custom Properties als Warnung
(`scripts/stylelint-fink.mjs`); nur Fehler brechen ab. Die Tokens stehen als `:host`-Block im PROPERTIES-Sheet des
KoliBri-Themes, also in jedem Shadow Root; `fink.css` lädt nur die Icon-Fonts (`@font-face` greift im Shadow DOM
nicht). Braucht eine Anwendung Tokens im Dokument, setzt sie `tokenDeclarations` selbst auf `:root` (App-Layer).

Das Paket liefert das Fink-Theme. Weitere Themes (Stil-Adaptionen, KoliBri-Default, externe KoliBri-Themes) sind Module
der Anwendung bzw. der Website: `defineFinkTheme({ …, base })` beschreibt sie, `addFinkThemes()` meldet sie an, auch
nach der Registrierung. Die Korrekturen für externe KoliBri-Themes (`src/external-fixes.ts`, mit den Icon-Schriften)
sind ein eigener Chunk, den nur solche Themes laden.
