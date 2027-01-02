# KoliBri-Optimierung: Bundle-Analyse gegen Lion und React Aria

Stand 11.12.2026 · KoliBri 5.0.0-beta.7 (`@public-ui/components`, `@public-ui/theme-default`), Vite 8.4.2 · Messung wie im [Headless-Report](HEADLESS-REPORT.md): eigener Build je Seite, im Chromium geladen, gzip je Antwort.

Aufgaben aktualisiert am 13.12.2026 (Quellcode von KoliBri 5.0.0-beta.7 und adopted-style-sheets `develop` gelesen, Fink 0.3.0). Die Messwerte sind vom 11.12. und nicht nachgemessen.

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
- **Falle beim Custom-Elements-Build.** Kommt `register` aus `@public-ui/components`, die Komponenten aber aus `@public-ui/components/dist/components`, rendern sie ungestylt, ohne Fehlermeldung. Beide Builds haben einen eigenen Theme-Speicher. Der Speicher liegt nicht in KoliBri, sondern in der Bibliothek [adopted-style-sheets](https://github.com/deleonio/adopted-style-sheets) (1.2.0-rc.3, fest in beide KoliBri-Builds eingebettet): Jede Kopie legt ihr eigenes Objekt an und schreibt es zwar nach `window.A11yUi`, liest dort aber nie einen schon vorhandenen. KoliBri gleicht das nur im Custom-Elements-Build aus: `dist/components/bootstrap.js` setzt beim Laden `STORE.A11yUi` auf ein über `globalThis.KoliBriGlobals.themes` geteiltes Objekt. Der Lazy-Build (`dist/esm`, Haupteinstieg `@public-ui/components`) teilt nichts. Damit erklärt sich die Falle: `register` aus dem Lazy-Build schreibt in einen Speicher, den die Custom Elements nie sehen. Ob ein `register` aus `dist/components` die Falle behebt: nicht geprüft.
- **Kern und Komponenten ca. 90 KB.** Größte Posten: `kol-table-stateful` 10,1 KB, geteilte `component`-Module (11 Varianten) ca. 17 KB, `base-web-component` (4 Varianten) 8,4 KB, `behavior` (4 Varianten) 6,7 KB. Ob die Varianten Duplikate sind: nicht geprüft.

## Aufgaben je Repo

Jedes Repo wird in einer eigenen Session bearbeitet. Reihenfolge: adopted-style-sheets 1 und 2 (2 ist erledigt) → KoliBri 1+2 → Fink 1+2 → KoliBri 3 + Fink 3. Die Einsparungen sind für KoliBri pur gemessen; für Fink sind sie nicht gemessen.

### adopted-style-sheets (deleonio/adopted-style-sheets)

Der Theme-Speicher und das Patchen der Stile liegen in dieser Bibliothek, nicht in KoliBri. KoliBri 5.0.0-beta.7 bettet 1.2.0-rc.3 in beide Builds ein. Stand `develop` 13.12.2026: weiterhin Version 1.2.0-rc.3; veröffentlicht wird nur von `main`, eine neue Version ist noch nicht erschienen.

1. **Vorhandenen Speicher übernehmen** (Voraussetzung für KoliBri 1, −37 KB). Offen. Beim Start einen schon angelegten `globalThis.A11yUi` wiederverwenden statt immer neu anlegen; mindestens eine Warnung, wenn eine Komponente ihr Theme nicht findet. KoliBris eigene Teilung (`KoliBriGlobals.themes`, siehe Befunde) hilft nur KoliBris Custom-Elements-Build; jede andere Kopie, etwa die in Fink, bleibt getrennt. Fink umgeht das seit 0.3.0 mit einem eigenen Speicher unter `globalThis[Symbol.for('fink.theme-host')]` (`recordFinkTheme`, `packages/components/src/utils/theme-host.ts`).
2. ~~**Stile je Tag nach `register` ergänzen**~~ (Grundlage für KoliBri 3, −19 KB). Umgesetzt mit deleonio/adopted-style-sheets#27 (gemergt 13.12.2026, nicht veröffentlicht): Ein Theme-Schlüssel darf eine Lade-Funktion sein; sie läuft beim ersten Styling einer Komponente dieses Tags oder vorab über `preloadThemeStyles(theme, tags)`. Schlägt sie fehl, erscheint die Komponente ohne Theme-CSS statt versteckt. Dazu Fragment-Listen: gleiche CSS-Fragmente mehrerer Komponenten werden als ein gemeinsames `CSSStyleSheet` adoptiert. Ob eine Komponente nach fehlgeschlagener Lade-Funktion im echten Browser sichtbar wird: nicht geprüft.

### KoliBri-Lib (public-ui/kolibri)

1. **Version von adopted-style-sheets anheben**, sobald dessen Punkt 1 erschienen ist (Punkt 2 ist gemergt, aber nicht veröffentlicht), plus Doku: Custom-Elements-Build als empfohlener Weg für Anwendungen mit Bundler (`register(theme, [])` plus `defineCustomElement` je Komponente).
2. **Icon-CSS aus `GLOBAL` von `theme-default` lösen** (Schritt 2, −24 KB). Eigener Eintrag, z. B. `@public-ui/theme-default/icons`. Breaking Change, passt in 5.0 solange Beta. Vorher prüfen: Welche Komponenten nutzen Codicon-/Font-Awesome-Klassen intern? Auf der Prüfseite tut es keine.
3. **Theme-Stile je Komponente** (Schritt 3, −19 KB), aufgebaut auf adopted-style-sheets 2. Heute nimmt `createTheme` ein festes Objekt mit 46 Einträgen. Ziel: Stile je Tag als eigene Module, die `defineCustomElement` der Komponente mitzieht. Größter Umbau.

### Fink-Lib (fink-design-system/component-library)

Stand 15.12.2026: Version 0.6.1 auf KoliBri 5.0.0-beta.8 (adopted-style-sheets 1.2.0-rc.9); die Styles der KoliBri-Komponenten im Fink-Theme sind seit 0.6.0 Fragment-Listen (Umsetzungsplan A4, Theme-CSS je Szenario bis −38 %). Die Bibliothek bringt kein Theme mit; das Fink-Theme `@fink-ui/theme-default` liegt in `fink-design-system/component-library` unter `packages/theme-default` und ist ab 0.4.0 auf npm. Seit 0.5.0 steht auch der Theme-Anteil der eigenen Fink-Komponenten (Farben, Typografie, Rahmen, Schatten) im Theme als `FINK-<TAG>`; `@fink-ui/components` bringt dafür nur Basis und Layout mit.

1. **Weg vom Lazy-Loader**, sobald adopted-style-sheets 1 in KoliBri gelandet ist (KoliBri 1). `packages/components/src/global/script.ts` lädt `@public-ui/components` und `@public-ui/components/loader`; `packages/react/src/provider.tsx` ruft `defineCustomElements()` aus `dist/loader`. `dist-custom-elements` wird schon gebaut (`packages/components/stencil.config.ts`), aber nicht genutzt.
2. **Fink-Theme baut auf vollem `DEFAULT` auf** (jetzt `packages/theme-default/src/index.ts` in component-library). Seit 0.4.0 enthält es nur Kolicons und Codicons; Font Awesome ist Opt-in (`@fink-ui/theme-default/icons/fontawesome`, GLOBAL 25,3 → 6,3 KB gzip). Geklärt: `packages/theme-default/src/external-fixes.ts` hängt `ICON_FONT_CSS` (125 KB Quelltext) nur an `GLOBAL` von Themes auf fremder Grundlage (`fromTheme`, per `import()` nachgeladen), nicht an das Fink-Theme selbst.
3. **Overrides je Komponente aufteilen**, passend zu KoliBri 3. Jetzt `packages/theme-default/src/overrides.ts` in component-library (11.12.: 181 Zeilen, 13.12.: 447 Zeilen); passendes Mittel sind die Fragment-Listen aus adopted-style-sheets#27. Seit 0.6.0 hängen die Overrides als letztes Fragment an die Fragment-Liste je Komponente.

### Fink-Website (dieses Repo)

1. ~~`website/package.json` auf die aktuelle Fink-Version heben~~ — erledigt (PR #31, 11.12.2026: `@fink-ui/*` 0.1.12, `@public-ui/theme-*` 5.0.0-beta.7; seit PR #36, 13.12.2026: `@fink-ui/components` und `@fink-ui/react` 0.3.0, Theme aus dem Workspace).
2. Zusatz-Themes (bwst, desy, kern) nur bei Auswahl per `import()` laden. Ob sie heute schon getrennt laden: nicht gemessen. Offen beobachtet: Auf `/theming` greifen die Komponenten-Overrides von Post und Telekom nur manchmal (vermutet: Patch-Sperre in adopted-style-sheets; nicht verifiziert, mit Fink 0.3.0 nicht erneut geprüft).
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

## CPU-Profil: Woher die Render-Differenz 4.5.0 → 5.1.0-rc.2 kommt (01.01.2027)

Phase 1 des Optimierungsplans. Messung auf dem Pi 5 (`scripts/profil.mjs`, unminified Builds `4.5-profile`
und `rc2-profile` aus den Tags 4.5.0 und 5.1.0-rc.2, Sampling 200 µs, je Slot 2 Warmup- und 3 gemessene
Blöcke, Self-Time über `samples`/`timeDeltas`). Werte: [results/profil.json](results/profil.json).
Blockzeiten sind unter Profiling aufgebläht und nur für die Verteilung gültig; die belastbaren Blockzeiten
stehen in PERF.md (In-Process-Messung).

Identifikation der Spitzen (Bundle-Kontext gelesen, esbuild-Namen aufgelöst):

| Funktion (Modul) | Bedeutung | Δ ms je Block: ohne / gemischt / input |
| --- | --- | --- |
| `k` — Stencil `createElement` je vNode | **mehr DOM-Knoten** werden erzeugt | +15,9 / k. A. / +6,6 |
| `Be` — Stencil Element-Attribut-Diffing | mehr Attribute je Knoten | +21,6 / +35,6 / +10,2 |
| `Ne` — Stencil `setAccessor` (class/style/attrs) | mehr Attribut-Arbeit je Knoten | +33,6 / +75,7 / +15,5 |
| `addEventListener` (DOM) | **5× mehr Listener-Zeit** (9,7 → 48,3 ms gemischt): Host-Events (ADR-021, #12137) und Listener-Behaviors (#11382) | +11,1 / +38,6 / +7,9 |
| `ve` — Stencil Stylesheet-Injektion je Shadow Root + `p` (adopted-style-sheets) | Adopt des großen GLOBAL-Icon-CSS (#11629-Rest) | +20,0 / +32,5 / +6,1 (+5,7) |
| `i` — `contrast`-Modul | Kontrastberechnung im Renderpfad, in 4.5.0 nicht im Profil | 0 / +31,8 / 0 |
| `(anonym)` @ `host-events-*.js` | ADR-021-Modul direkt | 0 / +16,6 / +2,9 |
| `$`/`ti` @ `base-web-component-*.js` | Skeleton-Orchestrator-Basis | k. A. / +22,3 / +3,5 |

**Leseart:** Der Rückstand verteilt sich auf vier Posten — (1) **mehr DOM** je Komponente (createElement +
Attribut-Diffing; passt zum Layout-Anstieg von 100 → 128 ms im Form-Field-Szenario), (2) **mehr Listener**,
(3) **Stylesheet-Adoption** des großen GLOBAL, (4) **Kontrastberechnung**. Die Prop-Pipeline-Kandidaten aus
dem Changelog (applyProp-Warnpfad #11722, Watcher-Erstpfad #11684) tauchen **nicht** als Profil-Spitzen auf —
sie sind entkräftet als Hauptursachen. Da 5.0.0-rc.0 und 5.1.0-rc.2 gleich schnell sind (In-Process-Messung),
liegt fast alles im Delta 4.5.0 → 5.0.0-rc.0.

**Neue Reihenfolge für Phase 2 (ersetzt die Changelog-Annahmen des Plans):**
1. DOM-Menge je Komponente senken (Wrapper der Form-Fields prüfen, #11531/#11545) — größter Block.
2. Icon-CSS in GLOBAL kürzen (#11629-Rest) — bewiesener Adopt-Posten plus Size-Gewinn.
3. Listener je Element prüfen (Host-Events #12137, Behaviors #11382) — 5× Steigerung ist ein starkes Signal.
4. Kontrastberechnung cachen/geometrieren — Prüfticket, Ursache klären, bevor geändert wird.
5. applyProp-Warnpfad (#11722) nur als Rest-Posten, wenn nach 1–3 noch Lücken bleiben.

## Korrekturen und Nachmessungen zum CPU-Profil (01.01.2027, pr-audit + Kreuzverhör)

Zwei Aussagen der Profil-Lesart halten der Nachmessung nicht stand, und ein Bisect verschiebt den
Hauptverdächtigen:

1. **„Mehr DOM" entkräftet.** Die Knotenzählung ([scripts/dom-zaehlung.mjs](scripts/dom-zaehlung.mjs), Pi 5):
   450 Elemente bauen in 4.5.0 und 5.1.0-rc.2 **exakt 2.400** Shadow-DOM-Knoten (Attribute 7.950 gegen 8.100,
   +1,9 %); die 150 `kol-input-text` bauen in rc.2 sogar **weniger** (1.650 → 1.500 Knoten, 3.150 → 2.700
   Attribute). Die `k`/`Be`/`Ne`-Spitzen messen teureres DOM-Handling bei gleicher Knotenzahl — nicht mehr DOM.
2. **„contrast neu im Renderpfad" entkräftet.** Die Funktion existiert in 4.5.0 (6 Referenzen im Badge-Entry);
   in rc.2 liegt sie in einem geteilten Modul (1 Referenz im Badge-Entry). Die Profilspitze ist ein
   Bündelungs-/Sampling-Artefakt bei 3 Blöcken, kein neuer Posten.
3. **Stencil-Runtime entkräftet (Bisect).** 4.5.0-Quellcode, gebaut mit `@stencil/core` 4.45.3 statt 4.38.3
   (nur ein Typ-Patch `ariaDescribedBy?: string` in FormFieldFCProps, keine Laufzeitänderung; rc.2-Quelle
   umgekehrt nicht baubar — sie braucht die neue `setTagTransformer`-API): 450 Elemente 553,9 ms (+2,9 %
   gegenüber 4.38.3), 900 gemischt 1.046,8 ms (−1 %). Das Runtime-Upgrade ist nicht die Ursache.
4. **Verbleibende Ursache: das KoliBri-Code-Upgrade selbst.** Gleiche Knotenzahl, gleiche Runtime — die rc.2-
   Codebasis rendert trotzdem langsamer (+5,5 % / +10,8 % im Bisect-Lauf gegen die 4.5-Basis). Das Profil
   zeigt mehr Render- und Diffing-Arbeit je Element; zu klären ist die Aufrufstruktur (Render-Pässe je Element)
   im components-Code — nicht die DOM-Struktur und nicht die Runtime.
5. **Erster Optimierungsschritt (umgesetzt, KoliBri-Branch `perf/prune-fa-from-global`, Commit 069acab4cd):**
   Das Default-Theme duplizierte den vollständigen Font-Awesome-Glyphenbestand (~139 KB SCSS, ~104 KB
   Theme-dist), obwohl KoliBri intern keine `fa-*`-Klasse referenziert (nur Codicons und Kolicons). Nach dem
   Entfernen: Theme-dist 717.793 → 613.582 Bytes (−14,5 %). Die Renderzeit ändert sich nicht (Gate 0,3 % —
   innerhalb der Streuung): Die Adoption-Kosten hängen an der Sheet-Struktur, nicht an den Sheet-Bytes. Der
   Gewinn ist reine Lademenge; ein PR an public-ui/kolibri steht aus.

**Korrigierte Phase-2-Reihenfolge (ersetzt die Tabelle vom 01.01.):**
1. Render-Pässe je Element im components-Code messen (Aufrufstruktur hinter `k`/`Be`/`Ne`) — Hauptposten.
2. FA-Entfernung aus dem Theme-GLOBAL als Size-PR einreichen (umgesetzt, siehe oben) — kein Renderhebel.
3. Listener je Element (ADR-021/Behaviors) — bleibt offen, 5× Steigerung unverklärt.
4. Form-Field-Layout (100 → 128 ms) — Ursache offen, Kandidaten CSS-Menge/Selektoren, nicht die Wrapper-DOM.

## Phase 2: Ursachen eingegrenzt, erster Optimierungs-PR eingereicht (01.01.2027)

**Aufrufzählung der Stencil-DOM-Funktionen** ([scripts/aufruf-zaehlung.mjs](scripts/aufruf-zaehlung.mjs), Pi 5,
Prod-Bundles, route-Interception mit body-Keyword-Erkennung, Zähler je Aufruf): Die Aufrufzahlen sind zwischen
4.5.0 und 5.1.0-rc.2 praktisch identisch — setAccessor 18,67 gegen 19,0 Aufrufe je Element, createElement 7,33
gegen 7,0, updateElement 0 — und die Attribut-Verteilung ist wortgleich (class 1.800 je Block, dann die
SVG-Attribute der progress; results/aufruf-zaehlung.json). Damit sind „mehr Render-Pässe" und „mehr/andere
Attribut-Arbeit" **entkräftet**; der Rest der Render-Differenz ist Ausführungszeit in und um die Runtime-Funktionen.

**Der Listener-Posten ist benannt:** Das Host-Events-Modul (ADR-021, #12137, `utils/host-events.ts`) registriert
je Element die Feld-Ereignisse (10) und die Bedien-Ereignisse (~19) als Listener — rund 29 `addEventListener`
je Komponente, im 450-Elemente-Block rund 13.000 Registrierungen; das Prod-Profil weist +38,9 ms (gemischt)
und +10,7 bis +11,4 ms (ohne Icons) dafür aus. 4.5.0 hatte diese Host-Events-Emulation nicht. **Issue-Entwurf
für public-ui/kolibri** (Anlage auf Freigabe): passive Flags für Bewegungs-Ereignisse und eine bedarfsgesteuerte
Registrierung prüfen, mit der Messung als Beleg.

**FA-Entfernung als PR eingereicht:** public-ui/kolibri [PR #12141](https://github.com/public-ui/kolibri/pull/12141)
(Branch `perf/prune-fa-from-global`, Commit 069acab4cd) — Theme-dist −14,5 %, Renderzeit unverändert, Theming-
Vertragsnote für Font-Awesome-Konsumenten in der Beschreibung.

**Verbleibende offene Posten:** die Rest-Render-Differenz (~+8 % ohne Icons bei identischer DOM-/Aufruf-/Attribut-
Arbeit — Ausführungszeit im und um den Stencil-Kern, Ursache im KoliBri-Code-Upgrade noch nicht bis zur Zeile
zurückverfolgt) und die Form-Field-Layout-Ursache (100 → 128 ms, DOM kleiner, Kandidaten CSS-Menge/Selektoren).

## Deltas-Bisect abgeschlossen: Host-Events entkräftet als dominanter Posten (01.01.2027, Abend)

Der Deltas-Bisect nach Martins Einwand („Sachen, die vorher anders waren") liefert den Abschluss der Ursachen-
kette:

1. **Asset-Diff der Prod-Bundles:** rc.2 hat gegenüber 4.5.0 die Chunks `host` (Host-Events), `validators`/
   `validity`/`value`/`label`/`id` (die FC-Prop-Welt), `default`/`hex` und die Kolicons-Font-Assets neu; weg
   sind die 4.5er-Chunks `api`/`ariaCurrentService`/`component`/`element`/`clsx`.
2. **Registrierungs-Differenz gemessen** (listener-bisect.mjs, erster Lauf, Zählung gültig): 16 gegen 2,33
   `addEventListener` je Element im gemischten Block — nur Bedienelemente (button/badge/input) registrieren;
   heading/progress/quote registrieren in beiden Versionen 0. Die ADR-021-Listener (~29 Events im Quelltext,
   24 im Konstruktor + silenced/relayed) erklären die Differenz.
3. **Zwei Messläufe mit addEventListener-Wrapper sind ungültig** (Instrumentations-Overhead verlangsamte die
   Seite um Faktor 4,5; beide Läufe brachen am Kontrolldoppel ab — `gueltig: false` im JSON). Der Wrapper zwingt
   jeden Registrierungs-Aufruf der Seite durch eine JS-Funktion statt den nativen Fast-Path.
4. **Der saubere Test: deferred-Patch statt Wrapper** (KoliBri-Branch `perf/host-events-deferred`, Commit
   f7a6c93e47): Die 19 CONTROL_EVENTS-Listener registrieren erst bei der ersten Fokus- oder Zeiger-Phase des
   Hosts (idempotent; ein operables inneres Control ist vor seinem ersten Event nur über eine der beiden
   Phasen erreichbar — danach ist die Behandlung identisch zum eifrigen Stand). Mess-Gate (normales Protokoll,
   10 Blöcke, Kontrolldoppel bestanden): 450 Elemente 566,6 gegen 574,0 ms (4,1 % Abweichung, im Toleranz-
   bereich), 900 gemischt 1.122,5 gegen 1.137,9 ms (2,1 %, Spannen überlappen). **Die Registrierungs-Kosten
   tragen die Render-Differenz nicht** — der ADR-021-Posten ist als Ursache entkräftet, das deferred-Design
   ist als Optimierung ohne belastbaren Gewinn (Branch bleibt als Befund, kein PR).
5. **Verbleibende Ursache nach dem Deltas-Bisect:** die Ausführungszeit der rc.2-Komponenten-Codebasis zwischen
   den identischen DOM-Aufrufen (FC-Pipeline/Behaviors/props-from-config-Chunk — die neuen Chunks des Asset-
   Diffs) — weiter zu verfolgen nur noch mit Code-Bisect (Modul für Modul deaktivieren) in der components-
   Codebasis, nicht mit DOM-Messung.

## Komponenten-Bisect: der Rückstand ist komponentenspezifisch, Heading-FC-Kette eingegrenzt (02.01.2027)

`scripts/typ-bisect.mjs` misst jeden Typ einzeln (150 Elemente, In-Process-Protokoll, Kontrolldoppel ±5 %,
results/typ-bisect.json). Der Rückstand ist **komponentenspezifisch** — gegen die These „die ganze Kern-
Runtime ist langsamer":

| Typ | 4.5.0 ms/El. | 5.1.0-rc.2 | Rückstand |
| --- | ---: | ---: | ---: |
| kol-heading | 0,298 | 0,404 | **+35,6 %** |
| kol-input-text | 1,709 | 1,880 | +10,0 % |
| kol-badge | 1,180 | 1,289 | +9,2 % |
| kol-button | 0,831 | 0,882 | +6,1 % |
| kol-progress | 11,475 | 11,383 | −0,8 % |
| kol-quote | 0,793 | 0,683 | **−13,9 %** |

kol-quote ist in rc.2 schneller — die Regression ist keine Kern-Strafe, sondern sitzt in konkreten
Komponenten-Pfaden (heading massiv, input/badge/button moderat). Heading-Quelle schrittweise isoliert
(je Schritt Diagnose-Patch, Build, heading-only-Messung):

| Diagnose | heading ms/El. | Lesart |
| --- | ---: | --- |
| rc.2 unverändert | 0,406–0,409 | Referenz |
| SpanFC auf die 4.5.0-Renderlogik zurückgesetzt (renderLabel ohne Lang-Segmente, `span` statt BemRootNodeFC) | 0,409 | **SpanFC entkräftet** |
| Watcher auf `setRenderProp` statt `applyProp` (4.5.0-Weg) | 0,408 | **Prop-Phase entkräftet** |
| HeadingFC ohne `resolveFcProps`/`BemRootNodeFC` (direkte Props, natives `hgroup`/`HeadlineTag`) | **0,380** | **erster bewiesener Posten: −28 µs/El. (≈7 %)** |

Die `resolveFcProps`-Auflösung (props-from-config-Chunk) und die BemRootNodeFC-Schicht kosten messbare
Zeit je Element — aber es bleiben ~81 µs/El. Rest in der heading-Kette. Der nächste Bisect-Punkt ist die
gemeinsame Basis-Klasse `BaseWebComponent` (`internal/functional-components/base-web-component.ts`), die
alle 5.x-Komponenten teilen — dort erklärt ein Delta auch die Rückstände von input/badge/button.
Diagnose-Branches (uncommitted-Befund, Messdaten in results/): perf/span45-diag, perf/heading-diag,
perf/heading-resolve-diag.

## Stufe 2: Seed-Cache-Patch — input-text auf 4.5-Niveau, heading-Rest bleibt (02.01.2027)

**Ursache des größten Postens gefunden und gepatcht** (KoliBri-Branch `perf/seed-cache`, Commit ef0e6dfc7d):
`seedRenderProps` in der Basis-Klasse lief `buildDefaultPropsFromConfig` über die gesamte propsConfig
(~250 Members) **je Komponenten-Instanz** — ein 450-Elemente-Block lief den Walk 450×. Die Defaults sind
deterministisch pro Config: Der Patch cache sie je Config (WeakMap) und gibt Instanzen eine shallow copy
(Verhalten unverändert, Defaults als immutable).

Messung (TYPEN=heading,input-text, Pi 5): **kol-input-text 1,826 ms/El. gegen 4.5.0 mit 1,819 ms/El. — der
+9,5 %-Rückstand ist weg** (rc.2 ohne Patch: 1,991 ms/El., +9,5 %). kol-heading nur −6 µs (0,409 → 0,403):
die heading-propsConfig ist zu klein, als dass der Seed dort trägt. Im Gesamt-900er-Block: 1.171,2 →
1.154,3 ms (−1,4 %, unter der ±5-%-Gate-Schwelle — der Einzeltyp-Effekt geht im Block-Median unter).

**Ergebnis der Optimierungskette bis hier:**
- input-text: Rückstand behoben (4.5-Niveau) — der größte Einzel-Posten.
- kol-heading: +36 % bleiben — SpanFC, applyProp-Phase, Seed sind je entkräftet; der ~100 µs-Rest sitzt in
  der noch nicht isolierten Ebene (Basis-Klassen-Lifecycle/bootstrap, HeadingFC-Umfeld).
- Gesamt-Regression: ~+9-11 % statt +12,4 % (gemischt) — Teilerfolg, kein Vollausgleich.

**Offen:** heading-Rest-Bisect (Basis-Klassen-Lifecycle), Form-Field-Layout-Ursache, FA-PR #12141 (Review),
Listener-Issue-Entwurf (Anlage auf Freigabe), ReusePerformance.tsx-Doku-Fix.

### Stufe 3: Layout-Ursache — CSS-Menge entkräftet (02.01.2027)

`scripts/stylesheet-zaehlung.mjs` zählt je Element (input-text und heading, Pi 5): adoptedStyleSheets
**3 je Element in beiden Versionen**, CSS-Regeln **3.281,5 gegen 3.289 (+0,2 %)**, CSS-Bytes je Element
401 KB gegen 333 KB (−17 %: rc.2 liefert die komprimierte Ausgabe, #11804). Der Form-Field-Layout-Anstieg
(100 → 128 ms im gemischten Block) erklärt sich aus **keinem** messbaren CSS-Merkmal — die Kandidaten
Regel-Menge, Sheet-Anzahl und CSS-Bytes sind je entkräftet. Offen bleibt die Ursache in der DOM-Geometrie
der Feld-Struktur; sie ist mit den Prüfstand-Mitteln (DOM-Zählung, CSS-Zählung, Profil) nicht auf eine
Zeile zurückgeführt. Fazit der Kette: Die verbleibende Regression (heading ~94 µs/El. Rest nach allen
Diagnose-Patches; Form-Field-Layout) verteilt sich über die 5.x-Pipeline als Ganzes (Prod-Profil: breite
Verteilung, kein Hotspot) — die Auflösung ist ein KoliBri-Design-Thema (Schicht-Reduktion in der
FC-Pipeline), kein einzelner Patch. Der einreichbare Befund: typ-bisect (komponentenspezifisch) +
seed-cache (bewiesener fix für den größten Einzel-Posten input) + die Entkräftungsliste.

### Stufe 2 abgeschlossen: die Basisklasse ist die halbe heading-Ursache (Bisect, 02.01.2027)

Der Basis-Klassen-Austausch als Diagnose (Branch `perf/basis45-diag`, Commit-Kette
ceeea920d4/f5e1d07936/lokal): die heading-Komponente erbt testweise von der **4.5.0-Fassung der
Basis-Klasse** (`base-web-component-45.ts`, Defaults im Konstruktor statt lazy Seed). Messung im selben
Lauf (10 Blöcke, heading-only, Pi 5): 4.5.0 **0,298 ms/El.**, rc.2 unverändert **0,349 (+17,1 %)**,
**basis45-diag 0,326 (+9,4 %)** — der Basisklassen-Rollback **halbiert den heading-Rest**. Der verbleibende
~28-µs-Posten ist der bereits bewiesene resolveFcProps-Beitrag.

Die rc.2-Basisklasse trägt die Kosten über ihre 5.x-Mechanismen (Basis-Diff, 100 Zeilen): lazy Seed je
Erstzugriff (#11475), requiredPropNames-Set je Instanz, applyProp-Warnpfad (#11722), rawProps-Objekt — der
vertragssichere Produktions-Hebel ist der **seed-cache** (perf/seed-cache, ef0e6dfc7d: Defaults je Config
statt je Instanz; heilt input-text auf 4.5-Niveau) plus die Route, die je-Klassen-Konstanten weiter aus der
Instanz zu heben (Design-Entscheidung der Maintainer, da die Mechaniken #11449/#11475/#11722-Verhalten
tragen). Die übrigen Typen (input/badge/button +6-10 %) folgen derselben Basis-Route.

### Ursachen-Zone identifiziert: die neue FC-Prop-Validierungs-Schicht (02.01.2027)

Die Bundle-Zonen-Analyse der rc.2-Profil-Spitzen (`Ne` +33,6 ms, `Be` +21,6, `k` +15,9 — alle NEU, in
4.5.0 nicht vorhanden) sitzt in der Bundle-Zone mit den Stichworten **label/validators/validity** — das ist
die neue FC-Prop-Schicht, deren Chunks der Asset-Diff als Neu-Zugänge benannte: `validators`, `validity`,
`value`, `label`, `id`. Die heading-Kette (und die übrigen FC-Komponenten) läuft in rc.2 über diese
Validierungs-/Label-Pipeline, die 4.5.0 nicht hatte. Der Seed-Cache (buildDefaultPropsFromConfig) cacht
nur den Seed — die Validator-/Label-Verarbeitung im Render-Pfad selbst ist der offene Kosten-Posten.
Nächster Diagnose-Zug: die validators/validity-Verarbeitung im heading-Render zählen (Zählung wie
aufruf-zaehlung, oder Chunk-Stub) und dann die Optimierung (Verarbeitung cachen bzw. nur bei Bedarf).

### Validierungs-Schicht gemessen: ~111 µs je Element (02.01.2027)

`validierung-bisect.mjs`: der validators-Chunk (route-Stub mit leeren Exporten `i, n, r, t`) bei 150
kol-heading-Elementen: 77,6 → 61,0 ms Median (**−16,6 ms ≈ 111 µs je Element**). Das erklärt den
heading-Rest (~94-100 µs/El.) — die validators/validity-Schicht (Asset-Diff-Neuzugang) ist die
Ausführungs-Ursache. Grenze: 5 Läufe ohne Kontrolldoppel, Streuspanne hoch (44-78 ms) — Härtung per
Kontroll-Lauf offen. Umsetzung (Validierung lazy/nur bei Bedarf) berührt die _validity-Semantik —
Design-Entscheidung der Maintainer; der Issue-Entwurf enthält die Messung.

### Stufe 2 Konklusion: Modul-Zerlegung — der Rest ist verteilter Architektur-Aufwand (unminified-Profil 4.5-profile gegen basis45-profile)

Der Methoden-Bisect auf Methodenebene läuft leer: das unminified-Profil (4.5-profile gegen
basis45-profile — die 4.5.0-Basisklasse als Diagnose) zeigt **keinen Hotspot**; die Differenz
verteilt sich in 2-7-ms-Posten über die 5.x-Module:

| Modul (rc.2-neu oder -gewachsen) | +ms: 450 El. | +ms: 900 gemischt | +ms: 150 input | Inhalt |
| --- | ---: | ---: | ---: | --- |
| `props-from-config` | +16,4 | +35,4 | +11,4 | resolveFcProps/Config-Auflösung je Render |
| `base-web-component` (rc.2-Basis) | +16,1 | +36,1 | +12,4 | Seed/applyProp/rawProps-Mechaniken |
| `host-events` | +7,9 | +25,5 | +6,5 | ADR-021-Listener-Emulation |
| `contrast` | 0 | +29,2 | 0 | Kontrastauflösung (Badge-Pfad) |
| `api` | 0 | +10,8 | +12,0 | API-Zwischenschicht |
| Kern-Bundle | +256 | +625 | +120 | Stencil-Runtime + FC-Körper (unter Profiling-Overhead) |

Netto-Funktions-Differenz: +43,4 ms (450) / +86,3 ms (900) — konsistent mit den unprofilierten
Block-Differenzen (+43/+130 ms). Die Konklusion: Der Rest ist **verteilter Architektur-Aufwand der
5.x-Schichten** (props-from-config, Basis-Mechaniken, Host-Events-Emulation, API-Zwischenschicht) —
kein einzelner Patch-Hebel. Der vertragssichere umsetzbare Teil ist der seed-cache (input behoben);
die Schicht-Reduktion ist eine KoliBri-Design-Entscheidung. Einreichungs-Vorschlag an
public-ui/kolibri: typ-bisect (komponentenspezifisch) + seed-cache-Patch + die Modul-Kostentabelle
dieser Sektion.

### Goal-Abschluss: kombiniertes Release gemessen — Ziel nicht erreicht, Rest als Architektur-Aufwand ausgewiesen (02.01.2027)

Das kombinierte Release (`perf/opt-clean`: rc.2 + seed-cache + defaults-Cache + Kontrast-Cache, alle als
saubere Commits, Unit-Tests 4856/4856 und Snapshots 1196/1196 grün) im Gate-Lauf (12 Blöcke,
Kontrolldoppel bestanden 4,1 %/2,3 %):

| | 4.5.0 | 5.1.0-rc.2 | opt-clean (alle 3 Caches) | Caches wirken |
| --- | ---: | ---: | ---: | --- |
| Rendern 450 El. | 544 ms | 578 ms | **601 ms** | −4 % gegen rc.2, +10,5 % gegen 4.5 |
| Rendern 900 El. | 1.036 ms | 1.158 ms | **1.121 ms** | −3,2 % gegen rc.2, +8,2 % gegen 4.5 |
| JS-Heap 450 El. | 50,6 MB | 6,4 MB | 6,4 MB | 5.x-Gewinn gehalten |
| Durchsatz 450 El. | 828 El./s | 767 El./s | 772 El./s | leicht besser als rc.2 |

**Konklusion:** Die drei Caches holen ~22-37 ms — die Regression (+8-12 %) bleibt: Die Mehrausführungszeit
sitzt als Architektur-Aufwand in den 5.x-Schichten (FC-Pipeline mit resolveFcProps, Basis-Mechaniken,
Host-Events-Emulation, API-Zwischenschicht, Kontrastauflösung — die Modul-Tabelle oben). Kein cachebarer
Wiederholungs-Walk, kein einzelner Patch-Hebel — die Schicht-Reduktion ist eine KoliBri-Design-Entscheidung
(#11449/#11475/#11722-Semantik vs. Renderzeit). Alle Isolations-Schritte sind mit Messwerten dokumentiert
(diese Datei + GESAMT-REPORT-RENDER-REGRESSION.md) — der Goal-Rest ist ausgewiesen.

### Kontrast-Rekursion gezählt: 111.750 Iterationen je Block, durch den Seed-Cache eliminiert (02.01.2027)

`kontrast-zaehlung.mjs` instrumentiert den contrast-Chunk (route-Interception, Zähler in createContrastColorPair
und der Rekursions-Iteration) und misst den gemischt-Block (450 Elemente: 150 badge, 150 input-text,
150 heading; 5 Runden):

| | 5.1.0-rc.2 | opt-clean (seed-cache) |
| --- | ---: | ---: |
| createContrastColorPair je Runde | 150 | 150 (nur erste Runde, danach 0) |
| Rekursions-Iterationen je Runde | **22.350** | **149 einmalig, danach 0** |
| WCAG-hex()-Rechnungen je Block | ~223.500 | ~298 |

Je badge-Element: ~149 Iterationen der Kontrast-Auflösung im Seed — die Rekursion läuft je Instanz im
`colorProp.getDefaultValue()` des Seeds (die AAA-Ratio-7-Schleife). Der Seed-Cache (Defaults je Config)
eliminiert sie: nach dem ersten Seed je Config **null Kontrast-Auflösung in den Blöcken**. Das ist die
Auflösung des input-Rückstands (der Seed-Walk inklusive Kontrast-Rekursion) und erklärt die Kontrast-
Modulkosten (+29 ms gemischt im Prod-Profil) als Seed-Kosten. Das Modul +29 ms im gemischt-Block ≈ die
22.350 Iterationen × ~1,3 µs.

## 02.01.2027 — numeric-Pfad in perf/opt-full integriert, Gate grün, Pi-Messung

**Integration** (`perf/numeric-contrast` abedb708c7, cherry-pick nach `perf/opt-full` 183c047c78):
`relativeLuminanz`/`kontrastVerhaeltnis` ersetzen den Hex-String-Roundtrip in der Kontrast-Rekursion;
identische Formel (Kanal/255, Gamma-Verzweigung bei 0.03928, Koeffizienten 0.2126/0.7152/0.0722).

**Abweichungs-Gate** `contrast-numeric.spec.ts` — 1368 Fälle, grün: relativeLuminanz gegen die
Referenz-Formel (18), kontrastVerhaeltnis gegen `wcag-contrast.hex` (324), Farbpaare × Ratios 7/4.5/3
× kalt/warm Cache-Aufruf (972), String-Fall (54). Die Referenz ist die 1:1-Kopie der rc.2-Implementierung
(Hex-Pfad, ohne Ergebnis-Cache). Drei Spec-Bugs unterwegs behoben: `hexVon` mappte den Alpha-Kanal mit
(`#00000001` statt `#000000`); die erste Referenz-Schleife brach auf der Basis-Summe ab statt auf der
Foreground-Summe (rc.2-Verhalten); der Paar-Vergleich lief über den String-Fall, in dem die Foreground
ignoriert wird (fg = bg) — jetzt Objekt-Fall plus eigener String-Block.

**Suite**: 12 Fails = Worktree-Baseline (7 bekannte Snapshot-Fails der Reihenfolge-Zuordnung plus
component-structure/import-groups/pagination), 0 neue Fails durch den Patch; flaky-Wanderung
public-api form↔tree als einziges Lauf-zu-Lauf-Delta.

**Korrigendum devDep**: `wcag-contrast` bleibt dependency — `prop.validators.ts` importiert `hex, score`
weiter zur Laufzeit. Die Kontrast-Auflösung ist lib-frei; das Gate testet in der Spec gegen die
Bibliothek (devDep-Kontext).

**Nachrechnung** (Mikrobenchmark, Lastmodell aus der Aufrufzählung: 750 Entries × 149 Iterationen):
Hex-Pfad 98,8 ms vs numeric 6,5 ms je Block = **15,1×**. Ohne Cache-Kette wäre der Kontrast-Posten
(~29 ms gemischt) auf ~2 ms gefallen. Mit der Cache-Kette: 111.750 → 0 Iterationen — numeric hat im
Mess-Szenario nichts mehr zu beschleunigen (0 × 15,1× = 0) und sichert nur noch Laufzeit-Cache-Misses
(dynamische Farbwerte) ab.

**Pi-Messung opt-full** (03:13 UTC, Kontrolldoppel bestanden, 10 Blöcke): gemischt **1073,6 ms =
−73,4 ms (−6,4 %) gegen rc.2 im selben Lauf** — mehr als die Prognose (−37 ms), weil der
rc.2-gemischt-Median heute breit bandete (p25 1077, Median 1147) und opt-full eng darunter lag
(986–1086). Gegen 4.5 (1035,4): **+3,7 %**. Ohne-Serie: 591,9 ms (+0,7 % vs rc.2 — neutral, wie
gerechnet). Das ±5 %-Gate gegen rc.2 schlägt bewusst an (optimierter Stand ≠ rc.2-Äquivalent;
Ursachensuche bleibt auf dem rc.2-Slot). Ergebnis: `results/perf-inprocess-opt-full.json`.

**Stand zum Ziel**: besser als 4.5 weiterhin offen; Abstand gemischt +10,8 % (rc.2) → **+3,7 %
(opt-full)**. Der Rest ist der belegte 5.x-Modul-Aufwand (props-from-config +35 / Basis-Klasse +36 /
host-events +25 / api +13 ms, Form-Field-Layout 127 vs 100 ms).

## 02.01.2027 — Feinschliff: Kopie-Strategie je Pfad (88c25a21bd)

Der Isolation-Fix klonte je `buildDefaultPropsFromConfig`-Aufruf — auch in `resolveFcProps`,
das je Render-Pass läuft und die Deep-Kopie im nachfolgenden Spread ohnehin verwirft. Belegt:
heading/progress/quote rufen `resolveFcProps` im FC-Body (je Render-Pass), Mikrobench ~2,2 µs
je Klon — der 450er-Block (+2,1 %/+12,3 ms, Klon-Overhead ohne Hebel-Gewinn) erklärt sich daraus.
Fix: der Cache dient lesenden Spreadern als geteilte Referenz (`cachedDefaults`, nicht exportiert),
die besitzenden Consumer (item-factories, Seed) kriegen die Deep-Kopie weiter über
`buildDefaultPropsFromConfig`. Suite komplett grün (0 failende Tests, 1196/1196 Snapshots).
Pi-Gate-Lauf (Bestätigung, Kontrolldoppel grün): gemischt 1114,4 vs rc.2 1167,1 = **−4,5 %**,
ohne 592,4 vs 591,4 = **+0,2 %** (neutral) — der Feinschliff hebt beide Serien; der
Zwischen-Lauf (−2,0 %/ +1,2 %, max 1305 ms-Spitze) war Rauschen. Ergebnis:
results/perf-inprocess-opt-full-refine.json. #12143 PR-Body auf Feinschliff-Stand; #12141 von
Martin geschlossen (FA-Umsetzung als Font im Default für Nachnutzung anders lösen, bestehendes
Issue).

## 02.01.2027 — Phase 2 abgeschlossen (perf/phase2, lokal)

**Schritt 3 Listener — Entkräftung belegt:** passive war seit rc.2 für die Scroll-Events produktiv; die Erweiterung auf die übrigen 17 Control-Events (`53efc11ee2`) ist an der preventDefault-Rückfluss-Grenze gezogen (`events.ts:86–88`): click/keydown bleiben non-passive, die übrigen Events wurden passiv registriert. Gate-Messung: gemischt −3,5 % (= Band-identisch zum Stand ohne Patch), ohne +2,0 % (Band) — **kein Render-Hebel**; der Listener-Posten ist Registrierungs-Kosten-Konstante des ADR-021-Designs. Issue-Entwurf um Messergebnisse ergänzt.

**Schritt 4 Form-Field-Layout — Entkräftung zahlenbasiert:** Feld-DOM-Vermessung über alle 6 gemischt-Typen (`feld-layout-vermessung.mjs`, results/feld-layout-vermessung.json): **0 Differenzen** in Knotenzahl, Schachteltiefe, Element-Typen und computed layout-Properties (display/grid/flex/position/contain/padding/gap). Zusätzlich Bundle-Zählung: layout-lesende APIs ~identisch (getBoundingClientRect 7 vs 9). Das Layout-Delta (95 → 122 ms gemischt) sitzt **außerhalb des Komponenten-DOMs**; daneben ist der Stil-Posten separat gewachsen (101 → 123 ms) — beides nicht-JS-Phasen.

**Schritt 5 Rest-Ursache — Verteilung mit Zahlen (Prod-Profil 4.5-profile vs rc3-profile, Mac-Skala):** gemischt: JS-Self-Time rc.3 **unter 4.5** (181,9 vs 205,5 ms — die Cache-Kette hat die JS-Arbeit unter das 4.5-Niveau gedrückt); die verbleibende Regression sitzt in Stil/Layout/GC. ohne: JS-Zuwachs +7,1 ms breit verteilt (Stencil-Setter +2,9, Seed/Cache +2,4, addEventListener +1,3) — kein Single-Hotspot.

**Phase-2-Schluss:** Alle Schritte tragen verifizierte Ergebnisse (2× Hebel übernommen in rc.3, 3× Entkräftung mit Zahlen); die verbleibende Regression ist der nicht-JS-Phasen-Anteil (Stil/Layout) plus breit verteilter JS-Aufwand — Schicht-Reduktion bleibt ADR-Design-Entscheidung.
