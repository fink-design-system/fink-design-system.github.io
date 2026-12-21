> **Aktueller Messstand: 21.12.2026, Fink 0.9.2 (KoliBri 5.0.0-rc.0), React Aria 1.23.0, Lion 0.29.0,
> Ark UI 5.40.3, Base UI 1.10.0, gebaut mit Vite 8.4.2.** Er steht in [STICHPROBE.md](STICHPROBE.md), in `results/` und im Bericht
> [HEADLESS-REPORT.md](HEADLESS-REPORT.md). Der Bericht ist vorerst nicht auf der Website veröffentlicht; die
> Seite bleibt als `website/src/pages/ReuseHeadless.tsx` ohne Route und Verlinkung erhalten (Daten in
> `website/src/site/headless-ergebnis.ts`, erzeugt mit `scripts/stichprobe-website.mjs`). Die übrigen Berichte ([ERGEBNIS.md](ERGEBNIS.md), [PERF.md](PERF.md),
> [SOURCEMAP.md](SOURCEMAP.md), [VERLAUF.md](VERLAUF.md), [KERN-VERGLEICH.md](KERN-VERGLEICH.md)) sind ältere
> Messstände und nur noch Orientierung, soweit sie nicht unten als neu gemessen genannt sind.
>
> Seit Fink 0.9 liegt die Gestaltung der eigenen Komponenten zum Teil im Theme-Paket (Schlüssel `FINK-<TAG>` in
> `packages/theme-default`). Die Zählung rechnet diesen Theme-Anteil der Komponente zu (`scripts/fink-theme-anteil.mjs`);
> die Tokens für Nachbauten und Seitenrahmen erzeugt `node scripts/fink-tokens.mjs` als `src/shared/fink-tokens.css`.
> Fehlt der Browser der gepinnten Playwright-Version, nimmt der Prüfstand mit `PW_CHROMIUM=<Pfad>` einen anderen Chromium.
>
> Das Experiment gehört nicht zum pnpm-Workspace des Repositorys. Installieren mit
> `pnpm install --ignore-workspace` im Experiment-Verzeichnis. Die gezählten Fink-Quellen liegen im privaten
> Fink-Monorepo und sind hier nicht eingecheckt, nur die gezählten Werte. Die Stichprobe liest sie per
> `git show` am Tag `FINK_TAG` (Vorgabe `v0.9.2`) aus einem Klon unter `FINK_REPO`, die älteren Skripte aus
> `FINK_SRC`; Vorgabe ist jeweils ein Klon des privaten Repositorys `component-library` neben diesem Repository.
>
> Ablauf der Stichprobe: `node scripts/fink-tokens.mjs`, `pnpm stichprobe:build`, drei Prüfläufe `LAUF=1..3 pnpm stichprobe:test`, dann
> `node scripts/je-seite-bauen.mjs` (jede Messseite als eigener Build nach `dist-je-seite`, damit keine Seite Code
> einer anderen mitlädt), `pnpm stichprobe:messen`, `pnpm stichprobe:hochrechnung`, `node scripts/stichprobe-modelle.mjs`,
> `NUR_KOLIBRI=1 node scripts/ein-theme-messen.mjs`, `node scripts/stichprobe-website.mjs` und zuletzt
> `node scripts/headless-report.mjs` (schreibt HEADLESS-REPORT.md aus der Seite). Die Seiten von KoliBri
> pur gibt es dreifach: `ein-theme/` (React-Adapter mit Lazy-Loader, wie empfohlen), `ein-theme-ce/` (React-Adapter
> ohne Lazy-Loader) und `ein-theme-wc/` (Web Components). `results/paar-umfang.json` hält fest, wie viel der
> Fink-Zeilen bei Tag-Eingabe und Datei-Upload über die gemeinsame Vorgabe hinausgeht.

Frage: Wäre Fink mit einer Headless-Bibliothek besser umsetzbar gewesen als mit KoliBri?

Das Experiment baut zwei typische Fink-Komponenten auf React Aria und auf Lion nach und vergleicht sie mit den
echten, unveränderten Fink-Paketen von npm. Alle drei Varianten erfüllen dieselbe Vorgabe und durchlaufen
dieselben automatischen Prüfungen.

Gesammelte Erkenntnisse, Stolpersteine und der Verlauf stehen in [ERKENNTNISSE.md](ERKENNTNISSE.md).

## Stichprobe

| Komponente         | Warum                                                                                                   |
| ------------------ | ------------------------------------------------------------------------------------------------------- |
| `fink-tag-input`   | Eingabe mit Vorschlägen, Tastaturführung, entfernbare Einträge, Fehlermeldungen, Statusmeldungen         |
| `fink-file-upload` | Drop-Zone, Dateiauswahl per Tastatur, Typ- und Größenprüfung, Dateiliste, Entfernen, Statusmeldungen    |

Zusammen nutzen sie sieben KoliBri-Bausteine: `kol-input-text`, `kol-badge` und `kol-input-checkbox` (über `fink-chip`),
`kol-input-file`, `kol-button`, `kol-alert` und `kol-icon`. Das Fink-npm-Paket registriert die KoliBri-Komponenten
unter `fink-*`-Tags (KoliBri 5 bringt dafür `registerTagNameTransformer` mit).

## Varianten

| Variante   | Basis                                                    | Was gezählt wird                                                                    |
| ---------- | -------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| Fink 0.1.1 | `@fink-ui/react` und `@fink-ui/components` 0.1.1 von npm, KoliBri 5.0.0-beta.3 darin eingebündelt | Fink-Quellen beider Komponenten, `fink-chip`, Hilfsfunktionen, deutsche Texte (aus dem privaten Monorepo, `FINK_SRC`) |
| KoliBri 4.0 bis 5.0.0-beta.4 | Integrationsseite (`kolibri-core.html`): Kern, Default-Theme, ein Badge, ohne Fink und React, je Version gebaut (`KOLIBRI_BUILD`), siehe [VERLAUF.md](VERLAUF.md) | – |
| React Aria | `react-aria-components` 1.22.1 (ComboBox, TagGroup, DropZone, FileTrigger) | `src/react-aria/*`, `src/shared/texts.ts`                         |
| Lion       | `@lion/ui` 0.27.0 (lion-combobox, lion-input-file, lion-button) | `src/lion/*`, `src/shared/texts.ts`                                          |

Gegenüber dem Messstand vom 24.11.2026 entfallen: die Fink-Prüfseite auf älteren KoliBri-Versionen (im npm-Paket
ist KoliBri eingebündelt und nicht austauschbar) und die Variante „schlank“ (das Fink-Theme liegt im
Stencil-Bundle, der Icon-Prune griff nur beim getrennten theme-default). Die historischen Zahlen stehen im
Git-Stand vom 24.11.2026.

## Spielregeln

- Gleiche Vorgabe: Funktionsumfang, Tastaturbedienung und deutsche Texte von `fink-tag-input` und `fink-file-upload`.
- Gleiche Gestaltung: alle Varianten nutzen die Fink-Tokens und sehen gleichwertig aus. React Aria und Lion bringen
  dafür eigenes CSS mit, einschließlich Fokus und Hochkontrastmodus.
- Keine Zusatzfunktionen über die Vorgabe hinaus.
- Gleiche Prüfungen (`tests/basis.spec.ts`): Elemente werden über Rollen und zugängliche Namen gefunden. Nur die
  Ablagestelle für Ziehen und Ablegen ist je Variante angegeben. `tests/markdown.spec.ts` prüft für die Fink-Fassung
  zusätzlich, dass Markdown in Badge-Beschriftungen gerendert wird.
- Prüfstand-Dateien (`src/*/main.*`, `src/shared/config.ts`, `src/shared/page.css`) zählen nicht zum Aufwand.

## Ausführen

```bash
pnpm install --ignore-workspace
pnpm kolibri:versions            # KoliBri-Versionen (4.0 bis 4.7.0-rc.3, 5.0-Betas ab beta.2) von npm nach .kolibri/
pnpm spike                       # bauen, prüfen, messen; schreibt ERGEBNIS.md und results/ergebnis.json
pnpm spike:verlauf               # Integrationsseite je Version messen; schreibt VERLAUF.md und results/chart.html
pnpm spike:kern                  # Integrationsseite 4.0.3 gegen 5.0.0-beta.4 attribuieren; schreibt KERN-VERGLEICH.md
pnpm spike:sourcemap             # Herkunft der geladenen Bytes; schreibt SOURCEMAP.md
pnpm spike:perf                  # Renderzeit und Speicher je Version (baut die Seiten selbst); schreibt PERF.md
pnpm spike:perf:gegen            # Gegenmessung mit rotierender Reihenfolge
pnpm dashboard                   # alle Ergebnisse als Diagramme; schreibt results/dashboard.html
pnpm dev                         # Varianten im Browser ansehen
```

Gemessen wurde zunächst mit 4.7 aus `release/4` (Commit `794c476` vom 19.11.2026), dann mit den Vorabversionen
4.7.0-rc.0 (20.11.2026), 4.7.0-rc.1 (24.11.2026, Workspace-Stand) und seit dem 28.11.2026 mit den
veröffentlichten npm-Paketen Fink 0.1.1 (KoliBri 5.0.0-beta.3) gegen KoliBri bis 5.0.0-beta.4.

## Ergebnis

Die Zahlen stehen in [ERGEBNIS.md](ERGEBNIS.md). Kurzfassung (Stand 28.11.2026):

| | Fink 0.1.1 (KoliBri 5.0.0-beta.3) | React Aria | Lion |
| --- | ---: | ---: | ---: |
| Prüfungen bestanden (von 18) | 17, eine nicht simulierbar | 16, eine nicht simulierbar | 17 |
| Eigener Code (Zeilen) | 615 | 455 | 472 |
| davon Gestaltung (CSS) | 177 | 225 | 269 |
| Geladen, Prüfseite (gzip) | 681 KB | 158 KB | 71 KB |

KoliBri selbst lädt auf der Integrationsseite 160 KB gzip im neuesten Stand 5.0.0-beta.4, 92 Prozent unter dem
Höchststand von 4.5.0 (1.941 KB). Der komplette Verlauf über alle KoliBri-Versionen von 4.0 bis 5.0.0-beta.4 zeigt
[VERLAUF.md](VERLAUF.md) mit Diagramm ([results/chart.html](results/chart.html)) und alle Blöcke grafisch im
[Dashboard](results/dashboard.html).

## Auswertung

**Funktion und Barrierefreiheit.** Alle drei Varianten erfüllen die Vorgabe und bestehen die Prüfungen: Tastatur,
Fehlermeldungen, Statusmeldungen, axe-core (WCAG 2.2 AA, EN 301 549), sichtbarer Fokus im Hochkontrastmodus, kein
seitliches Scrollen bei 320 Pixeln, deutsche Texte, keine Konsolenfehler. Zwei Fälle sind im Prüfstand nicht
simulierbar und deshalb ausgenommen: die native Vorschlagsliste (`datalist`) von `fink-tag-input` und das Ablegen bei
React Aria, das `dataTransfer.effectAllowed` prüft. Die Markdown-Prüfung des Badges läuft nur auf der
KoliBri-Fassung.

**Codeumfang.** Mit KoliBri war der Code für diese beiden Komponenten nicht kleiner, sondern größer. Ein Teil davon
sind Funktionen, die nur Fink hat: Sprachumschaltung zur Laufzeit, die Umschaltvariante von `fink-chip`, Werte als
JSON-Attribute, `reset()` und `_disabled`. Ohne sie wären es geschätzt rund 520 Zeilen, immer noch mehr als bei React
Aria und Lion. Ein weiterer Teil ist Anpassungsarbeit an KoliBri: `resolve-color.ts` (37 Zeilen), weil `kol-badge`
keine CSS-Variablen annimmt, und 144 Zeilen CSS für die Drop-Zone um `kol-input-file`.

**Gestaltung.** React Aria und Lion brauchen mehr CSS, weil Eingabefeld, Vorschlagsliste, Tags, Knöpfe und Drop-Zone
selbst gestaltet werden. Der Unterschied ist kleiner als erwartet: 48 bis 92 Zeilen mehr.

**Ladegröße.** Die veröffentlichten npm-Pakete laden mit 681 KB gzip mehr als die alte Workspace-Fassung auf
KoliBri 4.7.0-rc.1 (563 KB). Der Anstieg ist Fink-Arbeit, kein KoliBri-Regress: KoliBri selbst bleibt auf der
Integrationsseite bei 159 bis 160 KB gzip (Messstreuung). Die Herkunft zeigt
[SOURCEMAP.md](SOURCEMAP.md); die großen Blöcke sind die Tokens aller 14 Marken, das Icon-Font-CSS und die
ungenuzten externen Themes, die jede Registrierung mitbringt. Die alten Hebel gelten weiter: nur die genutzten
Komponenten registrieren, Tokens und externe Themes nur bei Bedarf laden, Icon-Sets beschränken.

## Woher die Größe kommt

`pnpm spike:sourcemap` baut alle Varianten mit Source Maps und ordnet jedes beim Seitenaufruf geladene Byte seiner
Quelle zu. Die vollständige Aufstellung steht in [SOURCEMAP.md](SOURCEMAP.md). Das npm-Paket
`@fink-ui/components` liefert keine Source Maps; seine Anteile sind über die Chunk-Namen zugeordnet
(Fink-Komponenten, KoliBri-Komponenten, übriger Stencil-Kern) und deshalb gröber gruppiert.

Als interaktive Treemap: `pnpm spike:treemap` schreibt je Variante eine Karte nach `analyse/`
(rollup-plugin-visualizer).

## KoliBri 4.0 bis 5.0 im Vergleich

Gemessen als reale Seitenaufrufe (`pnpm spike:verlauf`, Details und Zahlen in [VERLAUF.md](VERLAUF.md), Diagramm in
[results/chart.html](results/chart.html), alle Blöcke im [Dashboard](results/dashboard.html)). Je Minor die neueste
Veröffentlichung, für die components und theme-default beide erschienen sind (theme-default fehlt für 4.0.4, 4.1.5
und 4.3.1), dazu alle 4.7-Release-Kandidaten und die 5.0-Betas ab beta.2. Frühere 5.x-Schnappschüsse (alpha.0,
beta.0, beta.1, 5.1.0-rc.0) wurden einmal gemessen und sind nicht Teil der Matrix — Versionsnummer und
Erscheinungsdatum laufen bei ihnen auseinander, das Ergebnis steht in [ERKENNTNISSE.md](ERKENNTNISSE.md).
Die Fink-Integrationsseite hat in allen Versionen die Ausgabeprüfung bestanden, ohne Konsolenfehler.

| | 4.0.3 | 4.5.0 | 4.6.0 | 4.7.0-rc.3 | 5.0.0-beta.2 | 5.0.0-beta.4 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Nur KoliBri selbst (gzip) | 151 KB | 1.941 KB | 213 KB | 159 KB | 159 KB | 160 KB |
| dieselbe Seite (Brotli, nachgerechnet) | 130 KB | 198 KB | 164 KB | 114 KB | 114 KB | 114 KB |
| Veröffentlicht | Feb. 2026 | Okt. 2026 | 18.11.2026 | 27.11.2026 | 20.11.2026 | 27.11.2026 |

**Verlauf.** KoliBri selbst wuchs von 4.0 bis zum Höchststand 4.5.0 auf das Dreizehnfache (151 → 1.941 KB gzip).
Ursache war das Icon-CSS: Ein Refactoring vom 09.03.2026 (public-ui/kolibri#9320, veröffentlicht mit 4.1.2) band es
als Mixin in 38 Komponentenstile ein, später 40. Mit 4.6.0 sank die Einbindungsgröße um 92 Prozent (gzip)
beziehungsweise 18 Prozent (Brotli), weil das Icon-CSS einmal in `GLOBAL` liegt (public-ui/kolibri#11623). Seit 4.7
lädt KoliBri ohne markdown-it (#11627, #11637) und bleibt bis 5.0.0-beta.4 bei 159 bis 160 KB gzip — 6 Prozent über
4.0.3. In der 5.x-Linie greift derselbe Fix seit beta.2; sie lädt wie 4.7. Warum 5.0 mehr lädt als 4.0.3, zeigt der
[Kern-Vergleich](KERN-VERGLEICH.md).

**Laufzeit.** [PERF.md](PERF.md) vergleicht KoliBri 4.5.0, 4.6.0, 4.7.0-rc.1, 4.7.0-rc.3 und 5.0.0-beta.4 pur
(Kern und Default-Theme, ohne Fink): Renderzeit, Stilberechnung, Layout und JS-Speicher bei 450 und 900 Komponenten.
Die Gegenmessung mit rotierender Reihenfolge (`pnpm spike:perf:gegen`) prüft, was über die Streuung hinaus haltbar ist.

## Grenzen

- Aufwand ist nur als Codezeilen gemessen. Arbeitszeit lässt sich nicht vergleichen, alle Varianten sind mit
  KI-Unterstützung entstanden, React Aria und Lion mit Fink als Vorlage.
- Zwei von 46 Fink-Komponenten. Komplexe Bausteine wie Tabelle, Datumswahl oder Baum sind nicht geprüft. Gerade dort
  könnte der Abstand anders ausfallen.
- Keine Prüfung von Hand mit Screenreadern, nur Chromium.
- Pflege über Jahre, Updates der Basis und BITV-Prüfungen sind nicht erfasst.

## Folgerung

Für Kompositionen wie diese beiden stützt das Experiment die Annahme nicht, dass Fink mit einer Headless-Bibliothek
deutlich mehr Aufwand gehabt hätte. KoliBris Vorteil liegt woanders: in der Breite von 49 fertigen Bausteinen, in der
Pflege durch das ITZBund und im BITV-orientierten Prüfverfahren. Sein messbarer Nachteil war die Ladegröße. Mit 4.6
sank sie auf ein Fünftel, mit 4.7 entfällt markdown-it, 5.0 hält das Niveau; beides nach Meldungen aus diesem
Experiment. Der nächste aufschlussreiche Schritt wäre derselbe Vergleich für einen komplexen Baustein,
etwa eine sortierbare Tabelle oder eine Datumswahl.
