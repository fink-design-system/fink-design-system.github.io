# KoliBri-Optimierung: Bundle-Analyse gegen Lion und React Aria

Stand 11.12.2026 · KoliBri 5.0.0-beta.7 (`@public-ui/components`, `@public-ui/theme-default`), Vite 8.4.2 · Messung wie im [Headless-Report](HEADLESS-REPORT.md): eigener Build je Seite, im Chromium geladen, gzip je Antwort.

Prüfseite: die volle Seite des Basisvergleichs (Eingabefeld, Dialog, Tabs, Tabelle; gerendert werden `kol-input-text`, `kol-button`, `kol-dialog`, `kol-tabs`, `kol-table-stateful`).

## Ergebnis

KoliBri pur als Web Components sinkt von **197 auf 117 KB gzip** und liegt damit vor React Aria (139 KB). Lion (43 KB) bleibt deutlich vorn; der Abstand liegt im Kern (KoliBri ca. 90 KB gegen ca. 37 KB Lion samt Lit).

| Schritt (kumulativ)                                      | gzip   | Anfragen | Status   |
| -------------------------------------------------------- | ------ | -------- | -------- |
| Ist: Lazy-Loader, volles Theme                           | 197 KB | 73       | gemessen |
| 1. Custom-Elements-Build statt Lazy-Loader               | 160 KB | 3        | gemessen |
| 2. Codicon-/Font-Awesome-Klassen aus `GLOBAL` des Themes | 136 KB | 3        | gemessen |
| 3. Theme nur für die genutzten Komponenten               | 117 KB | 3        | gemessen |
| Vergleich: React Aria (davon React ca. 60 KB)            | 139 KB | 2        | gemessen |
| Vergleich: Lion                                          | 43 KB  | 3        | gemessen |

Prüfung je Schritt: alle 5 Komponenten gerendert und mit Shadow DOM, keine Konsolenfehler. Schritt 2+3 ist pixelgleich zum vollen Theme; Lazy-Loader und Einzelbundle unterscheiden sich in 7 Pixeln an einer Button-Ecke (Kantenglättung).

Verworfen: Theme-Enums entfernbar machen. Im Quelltext des Themes machen sie 8,5 KB gzip aus, im Produktions-Bundle findet sich keine einzige Enum-IIFE mehr. Rolldown entfernt sie bereits.

## Befunde

- **Theme-Default 59 KB gzip.** Davon 23,2 KB Icon-Klassen (576 Codicons, 462 Font Awesome) im `GLOBAL`-Eintrag; die echten globalen Stile sind 1,9 KB. Die Seite nutzt genau eine Icon-Klasse (`kolicon-sort-neutral`). Die 45 Komponenten-Einträge zusammen sind 24 KB, die fünf genutzten davon 5,8 KB.
- **Lazy-Loader: 73 Anfragen.** Jeder Chunk wird einzeln komprimiert; das kostet gegenüber einem Bundle 37 KB.
- **Falle beim Custom-Elements-Build.** Kommt `register` aus `@public-ui/components`, die Komponenten aber aus `@public-ui/components/dist/components`, rendern sie ungestylt, ohne Fehlermeldung. Beide Builds haben einen eigenen Theme-Speicher. Der Speicher liegt nicht in KoliBri, sondern in der Bibliothek [adopted-style-sheets](https://github.com/deleonio/adopted-style-sheets) (1.2.0-rc.3, fest in beide KoliBri-Builds eingebettet): Jede Kopie legt ihr eigenes Objekt an und schreibt es zwar nach `window.A11yUi`, liest dort aber nie einen schon vorhandenen.
- **Kern und Komponenten ca. 90 KB.** Größte Posten: `kol-table-stateful` 10,1 KB, geteilte `component`-Module (11 Varianten) ca. 17 KB, `base-web-component` (4 Varianten) 8,4 KB, `behavior` (4 Varianten) 6,7 KB. Ob die Varianten Duplikate sind: nicht geprüft.

## Aufgaben je Repo

Jedes Repo wird in einer eigenen Session bearbeitet. Reihenfolge: adopted-style-sheets 1 (+ Grundlage für 3) → KoliBri 1+2 → Fink 1+2 → KoliBri 3 + Fink 3. Die Einsparungen sind für KoliBri pur gemessen; für Fink sind sie nicht gemessen.

### adopted-style-sheets (deleonio/adopted-style-sheets)

Der Theme-Speicher und das Patchen der Stile liegen in dieser Bibliothek, nicht in KoliBri. KoliBri 5.0.0-beta.7 bettet 1.2.0-rc.3 in beide Builds ein.

1. **Vorhandenen Speicher übernehmen** (Voraussetzung für KoliBri 1, −37 KB). Beim Start einen schon angelegten `globalThis.A11yUi` wiederverwenden statt immer neu anlegen; mindestens eine Warnung, wenn eine Komponente ihr Theme nicht findet.
2. **Stile je Tag nach `register` ergänzen** (Grundlage für KoliBri 3, −19 KB). Der Theme-Prozess ist heute nach `register` gesperrt; späteres Patchen löst nur eine Warnung aus. Ziel: Stile je Tag nachträglich ergänzen zu dürfen, mit einer asynchronen Lade-Funktion je Tag, auf die die Komponente wartet.

### KoliBri-Lib (public-ui/kolibri)

1. **Version von adopted-style-sheets anheben**, sobald dessen Punkt 1 erschienen ist, plus Doku: Custom-Elements-Build als empfohlener Weg für Anwendungen mit Bundler (`register(theme, [])` plus `defineCustomElement` je Komponente).
2. **Icon-CSS aus `GLOBAL` von `theme-default` lösen** (Schritt 2, −24 KB). Eigener Eintrag, z. B. `@public-ui/theme-default/icons`. Breaking Change, passt in 5.0 solange Beta. Vorher prüfen: Welche Komponenten nutzen Codicon-/Font-Awesome-Klassen intern? Auf der Prüfseite tut es keine.
3. **Theme-Stile je Komponente** (Schritt 3, −19 KB), aufgebaut auf adopted-style-sheets 2. Heute nimmt `createTheme` ein festes Objekt mit 46 Einträgen. Ziel: Stile je Tag als eigene Module, die `defineCustomElement` der Komponente mitzieht. Größter Umbau.

### Fink-Lib (github-private)

1. **Weg vom Lazy-Loader**, sobald adopted-style-sheets 1 in KoliBri gelandet ist (KoliBri 1). `packages/components/src/global/script.ts` lädt `@public-ui/components` und `@public-ui/components/loader`; `packages/react/src/provider.tsx` ruft `defineCustomElements()` aus `dist/loader`. `dist-custom-elements` wird schon gebaut (`packages/components/stencil.config.ts`), aber nicht genutzt.
2. **Fink-Theme baut auf vollem `DEFAULT` auf** (`packages/theme/src/index.ts`) und erbt alle Icon-Klassen. Nach KoliBri 2 nur die genutzten Icon-Sätze einbinden. Zu prüfen: `packages/theme/src/external-fixes.ts` hängt `ICON_FONT_CSS` (ca. 125 KB Quelltext) an `GLOBAL`; ob das im Fink-Theme selbst landet, ist nicht geprüft.
3. **Overrides (181 Zeilen) je Komponente aufteilen**, passend zu KoliBri 3.

### Fink-Website (dieses Repo)

1. ~~`website/package.json` auf die aktuelle Fink-Version heben~~ — erledigt (PR #31, 11.12.2026: `@fink-ui/*` 0.1.12, `@public-ui/theme-*` 5.0.0-beta.7).
2. Zusatz-Themes (bwst, desy, kern) nur bei Auswahl per `import()` laden. Ob sie heute schon getrennt laden: nicht gemessen. Offen beobachtet: Auf `/theming` greifen die Komponenten-Overrides von Post und Telekom nur manchmal (vermutet: Patch-Sperre in adopted-style-sheets; nicht verifiziert).
3. Die Schritte 1–3 als feste Referenzseiten in den Headless-Report aufnehmen, damit jedes KoliBri- und Fink-Release den Fortschritt zeigt.

## Nachmessen

Aufbau in [`probe/kolibri-optimierung/`](probe/kolibri-optimierung/). Aus `experiments/basis-vergleich`:

```sh
# Schritt 1 (Einzelbundle, volles Theme)
SEITE=probe/kolibri-optimierung/alle NAME=k-ce node node_modules/vite/bin/vite.js build --config probe/kolibri-optimierung/vite.config.ts
# Schritt 2 (ohne Icon-Klassen)
THEME_ALLE=1 THEME_SCHLANK=x SEITE=probe/kolibri-optimierung/alle NAME=k-icons node node_modules/vite/bin/vite.js build --config probe/kolibri-optimierung/vite.config.ts
# Schritt 3 (nur genutzte Komponenten)
THEME_SCHLANK=KOL-BUTTON,KOL-DIALOG,KOL-INPUT-TEXT,KOL-TABS,KOL-TABLE-STATEFUL SEITE=probe/kolibri-optimierung/alle NAME=k-schlank node node_modules/vite/bin/vite.js build --config probe/kolibri-optimierung/vite.config.ts
# Messen (gzip, Anfragen, Fehler, gerenderte Tags)
node probe/kolibri-optimierung/messen.mjs . dist-treemap/k-schlank probe/kolibri-optimierung/alle 4485
```

Ausgabe nach `dist-treemap/<NAME>/` samt Treemap `dist-treemap/<NAME>.html` (nicht eingecheckt). Das Theme-Plugin in `vite.config.ts` kürzt `theme-default` nur im Build; es simuliert die Wirkung von KoliBri 2 und 3, ist keine Umsetzung.
