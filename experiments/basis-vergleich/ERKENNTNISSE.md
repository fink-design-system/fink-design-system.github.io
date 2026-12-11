# Erkenntnisse aus dem Basisvergleich

Sammlung von Wissen, Messwerten, Methoden und Erfahrungen aus dem Experiment „Fink auf KoliBri, React Aria und Lion“
(November 2026). Ergänzt [README.md](README.md) (Aufbau und Auswertung) und die erzeugten Ergebnisse
([ERGEBNIS.md](ERGEBNIS.md), [SOURCEMAP.md](SOURCEMAP.md), [PERF.md](PERF.md)). Ein Artikelentwurf für Medium liegt
unter [docs/artikel/kolibri-headless-medium.md](../../docs/artikel/kolibri-headless-medium.md).

## Ausgangsfrage

Wäre Fink mit einer Headless-Bibliothek besser umsetzbar gewesen als mit KoliBri? Fink gilt dabei als repräsentatives
Designsystem der Verwaltung. Untersucht wurden zwei Ebenen:

1. **Bau:** zwei Fink-Komponenten (`fink-tag-input`, `fink-file-upload`) auf React Aria 1.22.1 und Lion 0.27.0
   nachgebaut, gleiche Vorgabe, gleiche Tokens, gleiche 17 Prüfungen.
2. **Auslieferung:** was jede Variante lädt, woher die Bytes kommen und was sie zur Laufzeit kosten.

## Verlauf

| Datum | Schritt |
| --- | --- |
| 09.03.2026 | (nachgetragen am 24.11.2026) PR public-ui/kolibri#9320 bindet das Icon-CSS des Default-Themes als Mixin in 38 Komponentenstile ein; veröffentlicht mit 4.1.2. Der PR war als intern eingestuft, die Größe wurde nicht gemessen |
| 15.11.2026 | Wirtschaftlichkeitsbetrachtung („KoliBri-Dividende“) mit Kostenmodell für Eigenbau, Headless und KoliBri |
| 17.11.2026 | Experiment mit React Aria und Lion aufgesetzt; Prüfseite mit KoliBri 4.6.0-rc.2: 2.174 KB gzip |
| 17.11.2026 | Ursachenanalyse per Source Map und Treemap: Icon-CSS 40-mal im Theme, markdown-it im gemeinsamen Chunk |
| 17.11.2026 | Nachbauten per Build-Schritt: Icons kürzen, Icon-CSS in GLOBAL, markdown-it nur bei Bedarf |
| 18.11.2026 | Issues eingereicht: public-ui/kolibri#11623 (Icon-CSS), #11627 (markdown-it), dazu #11624 (Size-Gate) |
| 18.11.2026 | #11623 umgesetzt (#11629, #11631) und mit KoliBri 4.6.0 veröffentlicht, rund vier Stunden nach der Meldung. Meldung, Umsetzung und das vorausgegangene Refactoring #9320 stammen vom selben Account; jeder der PRs hatte vor dem Merge eine Freigabe |
| 19.11.2026 | #11627 durch eigenen Inline-Renderer gelöst (#11637), keine 24 Stunden nach der Meldung, erscheint mit 4.7 |
| 20.11.2026 | Fink auf 4.6.0 gehoben, Experiment neu gemessen, Versionsvergleich 4.5 / 4.6 / 4.7, Vergleich mit gleichem Umfang |
| 20.11.2026 | Fink auf 4.7.0-rc.0 gehoben; alle Komponenten-Hosts per Theme auf `background: transparent` |
| 21.11.2026 | bwst/desy als amtliche Themes aufgenommen und von `registerFink()` standardmäßig mitregistriert; Marken-Tokens für 14 Marken — wächst seitdem auf jeder Seite mit, auch ohne Nutzung |
| 24.11.2026 | Fink auf 4.7.0-rc.1 gehoben, Experiment neu gemessen; Auswertung trennt erstmals den KoliBri-Anteil der Seite von den externen Themes |
| 24.11.2026 | Versionsmatrix gemessen (4.0.3 bis 4.7.0-rc.1, [VERLAUF.md](VERLAUF.md) mit Diagramm): KoliBri allein wuchs 4.0→4.5 auf das Dreizehnfache (Icon-CSS 40fach), 4.6/4.7 fallen darunter; neue Integrationsseite `kolibri-core.html` misst KoliBri ohne Fink. Lion auf 0.27.0 gehoben (Tests unverändert grün). React 19.3.1 probiert und zurückgesetzt: bricht die Stencil-React-Brücke (`Cannot read properties of null (reading 'useState')`, keine Fink-Seite rendert mehr) — Fink bleibt bei 19.2.0, bis der Adapter 19.3 unterstützt. Kandidat für einen Befund an public-ui/kolibri (react-v19-Adapter) |
| 24.11.2026 | Chart auf „nur KoliBri selbst“ umgestellt — die Prüfseite liegt 364 bis 422 KB gzip über der Integrationsseite — kein reiner Fink-Anteil: vier genutzte Komponenten, React-Schicht, Fink-Komponenten, Tokens, Icon-Schriften, bwst/desy — und drückte nur die Skala. Kern-Vergleich 4.0.3 gegen 4.7.0-rc.1 (`pnpm spike:kern`, [KERN-VERGLEICH.md](KERN-VERGLEICH.md), Quellen-Attribution in `scripts/quellen.mjs`): die +10 KB gzip von rc.1 sind **theme-default +43 KB** minus **Core −35 KB** (markdown-it-Chunk −53 KB gzip; `markdown-it` nur in den Dependencies von 4.0.3, entpackter components-Tarball 16.449 → 10.066 KB), dazu neue Kern-Module behavior (+8,1 KB) und props-from-config (+6,3 KB). Im Theme wachsen gzip 38 → 79 KB; **23 KB davon sind CSS-Kommentare, die das Paket ausliefert** (139 KB unkomprimiert, 29 % des gzip-Themes; 4.0.3: 0,4 KB) — offener, einfacher Hebel. Gestaltung ohne Icons und Kommentare 375 → 611 KB (Faktor 1,6, am stärksten Checkbox 2,3× und Radio 2,7×); meter, modal, quote, version kommen neu dazu. Korrektur einer früheren Aussage: In 4.0.3 lag das Icon-CSS einmal im Stil von `kol-icon` (nicht in GLOBAL); seit 4.6.0 liegt es in `GLOBAL`; die 40-fach-Kopie kam erst 4.1–4.5 in die Serie |
| 28.11.2026 | Experiment auf die veröffentlichten npm-Pakete umgebaut: Fink-Variante ist jetzt `@fink-ui/react` und `@fink-ui/components` 0.1.1 (KoliBri 5.0.0-beta.3 eingebündelt, Themes über `data-theme` + Tokens statt `register`). Prüfungen alle grün (50 bestanden, 2 nicht simulierbar). Verlaufsmatrix auf 14 Versionen erweitert (4.7-rc.0 bis rc.3, 5.0-beta.2 bis beta.4). Einmalig gemessen und bewusst **nicht** in der Matrix: die früheren 5.x-Schnappschüsse — **5.0.0-alpha.0 (Okt. 2025) war mit 121 KB die kleinste gemessene Fassung** (vor dem Icon-CSS-Refactoring #9320), beta.0/beta.1 lagen danach auf Höchststand-Niveau (1.939/1.940 KB), und 5.1.0-rc.0 erschien schon am 07.11.2026 (vor 4.6.0, noch mit markdown-it) und lädt daher 1.940 KB trotz höchster Versionsnummer. Versionsnummer und Veröffentlichungsdatum laufen bei diesen auseinander; die Matrix bildet die Linie ab, nicht Einzelzustände. Neuester Stand in der Matrix: 5.0.0-beta.4 (27.11., 160 KB). Kern-Vergleich: 4.0.3 gegen 5.0.0-beta.4 (+9,2 KB Skripte: theme-default +42 KB, Kern −35 KB, markdown-Chunk −53 KB). Perf-Messung jetzt auf purer KoliBri-Basis (Kern und Default-Theme, ohne Fink), Versionen 4.5/4.6/4.7-rc.1/rc.3/5.0-beta.4: Renderzeit gleich, JS-Speicher ab 4.6.0 bei 7,6–13 MB statt 50 MB. Fink-Prüfseite lädt als npm-Fassung 681 KB gzip (+118 gegenüber dem Workspace-Stand rc.1); der große Block „Fink core“ (410 KB gzip) ist das Stencil-Bundle mit Theme und Tokens aller 14 Marken — das npm-Paket liefert keine Source Maps, die Zuordnung läuft über Chunk-Namen. Neu: Dashboard (`pnpm dashboard`, results/dashboard.html) mit allen Ergebnisblöcken als Diagramme |
| 11.12.2026 | Headless-Stichprobe neu gemessen: Fink 0.1.12 (KoliBri 5.0.0-beta.7), Lion 0.28.1, Ark UI 5.40.3, Playwright 1.65.2, Vite 8.4.2, TypeScript 7.0.2. Drei Läufe je 251 von 251 stabil bestanden (14 ohne Baustein). Volle Fink-Seite **488 → 340 KB gzip**: Fink 0.1.10 lädt KoliBri nur noch einmal (native React-Wrapper, F1 umgesetzt); KoliBri pur als Web Components 227 → 193 KB, das Default-Theme allein 88 → 59 KB (Probe `h-theme-default`, beta.6 gegen beta.7). Code-Zählung unverändert (7.542 Zeilen), Overrides 178 → 181 Zeilen (+3 in `GLOBAL`, `probe/overrides-zaehlen.mjs`). Einzelimport `FinkBadge` 56 → 22 KB ohne Komponentenklasse; Adapter-Probe weiter mit Vite 7.3.8 gebaut, weil `probe/statisch.cjs` Klassen in Rolldown-Ausgabe anders zählt. Vite 8 brauchte zwei Korrekturen: `--bypass-lock` plus `bereit()` in `scripts/server.mjs` (sonst startet nur ein `vite preview` je Projekt) und die Zuordnung mehrzeiliger Template-Strings in `scripts/quellen.mjs`. Neu: `scripts/headless-report.mjs` erzeugt HEADLESS-REPORT.md aus `ReuseHeadless.tsx`; mit den Daten vom 07.12. reproduziert es den alten Bericht zeichengenau. Texte zu F1, Fink-Schicht (jetzt gegen KoliBri pur mit einmal geladenem KoliBri) und Theme-Größe an den neuen Stand angepasst |

## Ergebnisse in Kürze

### Bau

| | KoliBri | React Aria | Lion |
| --- | ---: | ---: | ---: |
| Prüfungen bestanden (von 17) | 16, eine nicht simulierbar | 16, eine nicht simulierbar | 17 |
| Eigener Code (Zeilen) | 592 | 455 | 472 |
| davon CSS | 175 | 225 | 269 |
| Hochkontrastmodus (Zeilen CSS) | in KoliBri enthalten | 23 | 36 |

- Funktional gleichwertig. Für diese beiden Kompositionen kein Codevorteil durch KoliBri.
- Mehrcode bei Fink: Zusatzfunktionen (Sprachumschaltung, JSON-Attribute, `reset()`), 37 Zeilen Farbauflösung für
  `kol-badge` (nimmt keine CSS-Variablen an), 144 Zeilen CSS für die Drop-Zone um `kol-input-file`.
- Ohne Zusatzfunktionen geschätzt rund 520 Zeilen.

### Auslieferung, Versionsvergleich (gleicher Fink-Code)

Stand 24.11.2026. Alle Spalten enthalten seit dem 21.11.2026 die externen Themes bwst/desy (+154 KB gzip, +24 MB
JS-Speicher) — der Anstieg gegenüber älteren Messungen ist Fink-Arbeit, kein KoliBri-Regress.

| | 4.5.0 | 4.6.0 | 4.7.0-rc.1 |
| --- | ---: | ---: | ---: |
| Prüfseite (gzip) | 2.351 KB | 618 KB | 565 KB |
| Seite ohne Badge (gzip) | 2.329 KB | 603 KB | 549 KB |
| KoliBri-Theme (gzip, geschätzt) | 1.761 KB | 98 KB | 98 KB |
| KoliBri-Kern (gzip, geschätzt) | 112 KB | 109 KB | 55 KB |
| Vier genutzte KoliBri-Komponenten (gzip) | 25 KB | 15 KB | 15 KB |
| KoliBri ohne Theme (minifiziert) | 435 KB | 421 KB | 286 KB |
| KoliBri gesamt (minifiziert, exakt) | 13.583 KB | 1.373 KB | 1.239 KB |
| JS-Speicher nach 900 Komponenten | 349 MB | 38 MB | 38 MB |

### Bibliothek gegen Bibliothek (minifiziert, ohne Theme, Fink und Wrapper)

| | KoliBri 4.6 | KoliBri 4.7.0-rc.1 | Lion | React Aria |
| --- | ---: | ---: | ---: | ---: |
| Eigener Code | 158 KB | 158 KB | 159 KB | 322 KB |
| Basis-CSS (Layout, Hochkontrast) | 35 KB | 35 KB | – | – |
| Abhängigkeiten | 136 KB | 1 KB | 43 KB | 3 KB |
| Laufzeit | 92 KB (Stencil) | 92 KB | 19 KB (Lit) | 188 KB (React) |
| Summe | 421 KB | 286 KB | 221 KB | 325 KB (+188 KB React) |

### Zwei Komponenten mit Gestaltung, gleicher Umfang (gzip)

| | KoliBri 4.5 | KoliBri 4.6 | KoliBri 4.7.0-rc.1 | React Aria | Lion |
| --- | ---: | ---: | ---: | ---: | ---: |
| Bibliothek mit Abhängigkeiten | 137 | 124 | 70 | 91 | 56 |
| Laufzeit der Komponenten | 22 (Stencil, Fink) | 22 | 21 | 59 (React) | 5 (Lit) |
| Theme bzw. eigenes CSS | 1.761 | 98 | 98 | 1 | 0,4 |
| Code der Komponenten und der Seite | 7 | 6 | 7 | 4 | 7 |
| Summe | 1.927 | 250 | 196 | 155 | 68 |
| Summe mit Theme nur für genutzte Komponenten und Icons (geschätzt) | – | 167 | 112 | 155 | 68 |

## Technische Befunde

### Icon-CSS im Default-Theme (bis 4.5 und 4.6.0-rc.2)

- Jede Komponentendatei in `packages/themes/default/src/components/*.scss` band `@include kol-icon-theme` ein. Sass
  fügt ein Mixin bei jedem `@include` vollständig ein: Font Awesome und Codicons in 40 von 47 Komponentenstilen.
- 11.965 KB von 12,9 MB CSS-Strings waren Icon-CSS. Dedupliziert 616 KB (Font Awesome 497 KB, Codicons 124 KB).
  Eingabefelder hatten zusätzlich eine auf `.kol-form-field__label` beschränkte Kopie.
- `adopted-style-sheets` setzt `[PROPERTIES, GLOBAL, Komponentenstil]` in jeden Shadow Root und cached jedes CSS nach
  seinem String als geteiltes `CSSStyleSheet`. Jede Kopie war also auch im Speicher eine eigene Instanz.
- `@font-face` in Shadow-Root-Stylesheets registriert keine Schriften. Schriften muss die Anwendung auf Dokumentebene
  laden (Fink: `fink-sync-icons`).
- **Nachbau 1, Icons kürzen** (`scripts/kolibri-icon-prune.mjs`): nur Icons, die KoliBri intern und Fink nutzen.
  2.174 → 460 KB gzip, pixelgleich.
- **Nachbau 2, Icon-CSS in GLOBAL** (inzwischen entfernt, siehe Git-Historie): 2.174 → 492 KB gzip, JS-Speicher 73 →
  16 MB. Aber Stilberechnung für 450 Komponenten ohne Icons 37 → 118 ms, weil jeder Shadow Root 600 KB Icon-Regeln
  bekam. Mit gekürzten Icons 416 KB und 40 ms.
- **Lösung in KoliBri 4.6.0** (#11629, #11631): Icon-CSS einmal in `global.scss`, Doppelkopien entfernt, `kol-icon` ohne
  eigenen Eintrag. `GLOBAL` wiegt 187 KB. Für die Laufzeit gilt seit dem 24.11.2026: Die Tabelle in PERF.md (feste Reihenfolge, nur
  Median) reproduziert sich nicht. Die Gegenmessung mit rotierender Reihenfolge (`pnpm spike:perf:gegen`) zeigt über
  zwei Läufe keinen Unterschied zwischen den Versionen über die Streuung hinaus, beide unter Last. Die früher
  genannten 29 bis 41 ms stammen aus der nicht reproduzierbaren Messung.
- Offen: nur genutzte Icon-Sets ausliefern (rund 25 KB gzip), Theme-Stile nur für genutzte Komponenten (rund 72 KB
  gzip: das ganze Theme 79 KB gegenüber 6,5 KB für GLOBAL und drei genutzte Stile), CSS-Kommentare im Theme nicht
  ausliefern (23 KB gzip).

### markdown-it im gemeinsamen Chunk (bis 4.6)

- `utils/markdown.ts` legte beim Laden `new MarkdownIt()` an, `SpanFC` (Beschriftung fast aller Komponenten) importierte
  es statisch. 44 von 53 Komponenten-Einträgen luden den Chunk.
- 136 KB minifiziert, 55 KB gzip. Anteile: entities 43 %, markdown-it 41 %, linkify-it 6 %, mdurl 4 %, uc.micro,
  punycode und KoliBri-Code je 2 %.
- Genutzt nur von `BadgeFC` (`allowMarkdown`).
- **Nachbau, Nachladen bei Bedarf:** Bibliotheken aus dem Chunk entfernt, dynamischer Import beim ersten `md()`,
  danach `forceUpdate` auf alle `kol-badge`. −54 KB gzip, aber nur auf Seiten ohne Badge.
- **Lösung in KoliBri 4.7** (#11637): eigener Inline-Renderer, der die gesamte Eingabe zuerst HTML-maskiert und dann
  fett, kursiv, durchgestrichen, Inline-Code und harte Zeilenumbrüche erzeugt. Links und Bilder bleiben sichtbarer Text.
  Spart auf allen Seiten. Kern 111 → 57 KB gzip.

### Weitere Befunde an KoliBri

| Issue | Befund | Stand |
| --- | --- | --- |
| #11601 | Standardtexte `filename-text` und `action-running` enden auf „...“ | in 4.7.0-rc.1 behoben; der Fink-Generator bleibt als Sicherung |
| #11602 | `register({ translations })` ersetzte alle Standardtexte | in 4.6.0 behoben |
| #11603 | `kol-input-file` kürzt den Dateinamen mit `text-overflow: ellipsis` | offen, Fink überschreibt im Theme |
| – | `kol-combobox`: Aufklapp-Button ohne zugänglichen Namen | in 4.6.0 behoben |
| – | `kol-badge` nimmt keine CSS-Variablen für Farben an | Fink löst Farben zur Laufzeit auf |

## Transparente Hosts

KoliBris Basis-Stil setzt in allen 50 Komponenten `:host { background-color: var(--kol-a11y-background-color) }`
(Notfall-Stil, falls kein Theme greift). Das Default-Theme setzt die Variable auf die aktuelle Fläche und färbt
`kol-nav` zusätzlich ein. Fink setzt in seinem Theme `:host { background: transparent }` in `kol-theme-component`, in
`GLOBAL` und erneut für `KOL-NAV`, weil dessen Komponentenstil nach `GLOBAL` greift. Dasselbe gilt für das zum
Vergleich registrierte Default-Theme. `fink-app-shell` und die Lightbox von `fink-image-list` malen ebenfalls keinen
Host-Hintergrund mehr. Geprüft auf allen 164 Routen der Showcase in hell und dunkel: 96 Host-Typen, alle transparent.
Alle 1.067 Barrierefreiheitstests bestehen.

## Methoden und Werkzeuge

- **Prüfstand:** Playwright 1.63 mit axe-core 4.14 (WCAG 2.2 AA, EN 301 549, Best Practices). Elemente über Rollen und
  zugängliche Namen, Fokus im Hochkontrastmodus per Screenshot-Vergleich, Reflow bei 320 px, Sprachprüfung über alle
  Texte inklusive Shadow DOM.
- **Ladegröße:** `scripts/measure.mjs` lädt jede Seite und summiert Skripte, Stylesheets und Schriften.
- **Herkunft je Byte:** Build mit Source Maps, `scripts/sourcemap.mjs` ordnet minifizierte Bytes exakt zu, gzip anteilig
  je Chunk.
- **Treemaps:** `rollup-plugin-visualizer`, dazu `scripts/kolibri-analyse-split.mjs`, das das Theme je Stil in Icon-CSS
  und übrige Stile zerlegt (Analyse-Builds sind nicht lauffähig).
- **Laufzeit:** `scripts/perf.mjs` mit Chrome-DevTools-Protokoll (`Performance.getMetrics`, `HeapProfiler`), 150
  Elemente je Komponententyp, Median aus 7 Läufen.
- **Versionen:** `KOLIBRI_BUILD=4.5|4.7` bindet KoliBri aus `.kolibri/<version>` per Vite-Alias ein;
  `scripts/kolibri-versions.mjs` legt 4.5.0 von npm und 4.7 aus einem gebauten `release/4`-Checkout an.

## Stolpersteine und wie sie gelöst wurden

- **Synthetische Ereignisse:** React Aria prüft beim Ablegen `dataTransfer.effectAllowed`, das bei synthetischen
  Ereignissen „none“ ist. Die native `datalist` öffnet Chromium headless nicht. Beide als nicht simulierbar markiert,
  nicht übersprungen.
- **`aria-hidden` durch offene Listen:** Ein offenes React-Aria-Popover blendet den Rest der Seite für Hilfstechnik
  aus. Lösung im Design, nicht im Test: Vorschläge erst beim Tippen.
- **Source-Map-Zuordnung:** Pfade mit mehreren `node_modules` zuerst falsch zugeordnet; richtig ist das letzte
  `node_modules`-Segment.
- **Erzeugte Dateien im Lint:** Build-Ausgaben und Analysen des Experiments müssen in den ESLint-Ignores stehen,
  sonst scheitert `pnpm lint`.
- **Messstreuung:** Laufzeitwerte schwanken zwischen Läufen spürbar (etwa 29 gegenüber 41 ms). Immer mehrere Läufe,
  Spannen statt Einzelwerte berichten, Absolutwerte nur innerhalb eines Laufs vergleichen.
- **KoliBri aus dem Quellcode bauen:** Der Stencil-Build braucht die ganze Workspace-Installation (Svelte-Output-Target),
  vorher `pnpm --filter @public-ui/icons build` (Kolicons) und einen Ordner `doc`.
- **Gemergte PRs:** Nach dem Merge eines PRs den Branch auf den aktuellen `main` neu aufsetzen und neue Arbeit in einem
  neuen PR führen.

## Was ein fairer Vergleich braucht

1. Nur Bibliotheken ab den Web Components vergleichen. Framework-Wrapper sind bei allen gleich.
2. Fink selbst gehört nicht in den Bibliotheksvergleich.
3. Schriften kosten in jedem Stack, wenn man Icon-Schriften nutzt.
4. Das Theme getrennt betrachten: Headless-Bibliotheken haben keins, KoliBri trennt Gestaltung vollständig vom
   Verhalten. Das Basis-Styling der Komponenten enthält nur Layout, Hochkontrastmodus und einen Notfall-Stil.
5. Seiten nur mit gleichem Umfang vergleichen. Die KoliBri-Prüfseite lädt zusätzlich Icon-Schriften (69 KB), alle 44
   Fink-Komponenten (43 KB) und React mit Finks React-Schicht (60 KB).
6. Messen, was gemessen wird: gzip-Anteile aus Source Maps sind Schätzungen, minifizierte Bytes exakt.

## Einordnung

- **Für Headless:** reiferes Verhalten komplexer Widgets (React Aria: Datum, Zeitzonen, Tabellen, Drag & Drop, über 30
  Sprachen), freie innere Struktur, größere Gemeinden, zusätzliche Bausteine (Zag.js, Ark UI).
- **Für KoliBri:** Breite (49 von 49 benötigten Bausteinen, React Aria 36), Layout und Hochkontrastmodus in jeder
  Komponente, Web Components für alle Frameworks, öffentlicher Träger mit EUPL-Lizenz, BITV-orientiertes Prüfverfahren
  und kurze Wege von der Meldung bis zur Umsetzung — bei den beiden Größenbefunden meldete und setzte dieselbe
  Person um, das belegt keine Reaktionszeit auf Meldungen von außen.
- **Barrierefreiheit per Lint:** ESLint-Regeln prüfen nur Quelltext. Laufzeitverhalten (Fokus, Tastatur,
  Bildschirmleser, Vergrößerung) und das Innere fremder Komponenten erfassen sie nicht. Dafür braucht es Prüfungen im
  Browser.
- **Kostenmodell:** Die Annahme, Headless spare je Baustein 15 bis 60 % gegenüber dem Eigenbau, ließ sich für die beiden
  gebauten Komponenten nicht bestätigen. Beträge aus dem Modell sind Obergrenzen, keine belegten Ersparnisse.

## Grenzen

- Zwei von 46 Fink-Komponenten. Komplexe Bausteine wie Tabelle, Datumswahl oder Baum sind nicht geprüft.
- Aufwand nur als Codezeilen. Alle Varianten KI-gestützt, React Aria und Lion mit Fink als Vorlage.
- Nur Chromium, keine Prüfung von Hand mit Screenreadern.
- Pflege, Updates und BITV-Prüfungen über Jahre sind nicht erfasst.
- 4.7 wurde zuerst aus `release/4` (Commit 794c476) gebaut, danach mit der Vorabversion 4.7.0-rc.0 gemessen; die Werte
  stimmen bis auf 1 bis 2 KB überein.

## Nächste Schritte

1. Derselbe Vergleich für einen komplexen Baustein (sortierbare Tabelle oder Datumswahl).
2. In Fink nur die genutzten Komponenten registrieren statt aller 44 (43 KB gzip auf der Prüfseite).
3. In Fink die externen Themes bwst/desy und die Marken-Tokens nur bei Bedarf laden (zusammen 187 KB gzip je Seite,
   Stand 24.11.2026).
4. Font-Awesome-CSS in Fink streichen, Fink nutzt nur Codicons (20 KB gzip).
5. In KoliBri vorschlagen: Icon-Sets wählbar machen und Theme-Stile je Komponente nachladen.
6. Nach Erscheinen von 4.7.0 stabil von 4.7.0-rc.1 wechseln.
