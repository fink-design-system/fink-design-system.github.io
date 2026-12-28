# Renderzeit mit vielen Komponenten

Stand 2026-12-28. Erzeugt mit `pnpm spike:perf`, nicht von Hand bearbeiten.

KoliBri pur (Kern, Default-Theme, ohne Fink), je Komponententyp 150 Elemente, Median aus 7 Läufen,
Chromium ohne Drosselung. „Rendern“ ist die Zeit vom Einfügen bis alle Elemente fertig gezeichnet sind.
„Stilberechnung“ und „Layout“ stammen aus dem Chrome-DevTools-Protokoll. „JS-Speicher“ ist der belegte
JavaScript-Heap nach dem Rendern; darin liegen auch die CSS-Strings des Themes.
Die Werte sind Medians aus fester Reihenfolge und anfällig für Reihenfolge- und Last-Effekte; die Gegenmessung
mit rotierender Reihenfolge (`pnpm spike:perf:gegen`, results/perf-gegenmessung.json) zeigt Einzelwerte mit
Streuspanne. Alle Diagramme: [results/dashboard.html](results/dashboard.html).

## Nur Komponenten ohne Icons (450 Elemente: kol-heading, kol-progress, kol-quote)

| | 4.5.0 | 4.6.0 | 4.8.0 | 5.0.0-beta.4 | 5.0.0 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Rendern | 284 ms | 281 ms | 248 ms | 253 ms | 264 ms |
| Stilberechnung | 33 ms | 27 ms | 24 ms | 25 ms | 25 ms |
| Layout | 40 ms | 30 ms | 30 ms | 30 ms | 31 ms |
| JS-Speicher | 50,4 MB | 8,5 MB | 6,3 MB | 7,8 MB | 6,3 MB |

## Gemischt, mit und ohne Icons (900 Elemente: kol-heading, kol-progress, kol-quote, kol-button, kol-badge, kol-input-text)

| | 4.5.0 | 4.6.0 | 4.8.0 | 5.0.0-beta.4 | 5.0.0 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Rendern | 588 ms | 677 ms | 660 ms | 696 ms | 703 ms |
| Stilberechnung | 50 ms | 55 ms | 53 ms | 56 ms | 60 ms |
| Layout | 56 ms | 61 ms | 61 ms | 71 ms | 66 ms |
| JS-Speicher | 54,2 MB | 13,5 MB | 11,3 MB | 12,8 MB | 11,2 MB |
