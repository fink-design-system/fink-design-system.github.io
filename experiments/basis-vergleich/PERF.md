# Renderzeit mit vielen Komponenten

Stand 2026-12-30. Erzeugt mit `pnpm spike:perf`, nicht von Hand bearbeiten.

KoliBri pur (Kern, Default-Theme, ohne Fink), je Komponententyp 150 Elemente, Median aus 7 Läufen,
Chromium ohne Drosselung. „Rendern“ ist die Zeit vom Einfügen bis alle Elemente fertig gezeichnet sind.
„Stilberechnung“ und „Layout“ stammen aus dem Chrome-DevTools-Protokoll. „JS-Speicher“ ist der belegte
JavaScript-Heap nach dem Rendern; darin liegen auch die CSS-Strings des Themes.
Die Werte sind Medians aus fester Reihenfolge und anfällig für Reihenfolge- und Last-Effekte; die Gegenmessung
mit rotierender Reihenfolge (`pnpm spike:perf:gegen`, results/perf-gegenmessung.json) zeigt Einzelwerte mit
Streuspanne. Alle Diagramme: [results/dashboard.html](results/dashboard.html).

## Nur Komponenten ohne Icons (450 Elemente: kol-heading, kol-progress, kol-quote)

| | 4.5.0 | 4.6.0 | 4.8.0 | 5.0.0 | 5.1.0-rc.1 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Rendern | 216 ms | 236 ms | 227 ms | 221 ms | 222 ms |
| Stilberechnung | 21 ms | 22 ms | 21 ms | 21 ms | 21 ms |
| Layout | 26 ms | 26 ms | 27 ms | 26 ms | 27 ms |
| JS-Speicher | 50,4 MB | 8,5 MB | 6,3 MB | 6,3 MB | 6,2 MB |

## Gemischt, mit und ohne Icons (900 Elemente: kol-heading, kol-progress, kol-quote, kol-button, kol-badge, kol-input-text)

| | 4.5.0 | 4.6.0 | 4.8.0 | 5.0.0 | 5.1.0-rc.1 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Rendern | 520 ms | 561 ms | 546 ms | 539 ms | 536 ms |
| Stilberechnung | 40 ms | 47 ms | 41 ms | 41 ms | 44 ms |
| Layout | 44 ms | 56 ms | 49 ms | 52 ms | 52 ms |
| JS-Speicher | 54,2 MB | 13,5 MB | 11,3 MB | 11,3 MB | 11,2 MB |
