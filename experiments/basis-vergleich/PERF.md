# Renderzeit mit vielen Komponenten

Stand 2026-12-31. Erzeugt mit `pnpm spike:perf`, nicht von Hand bearbeiten.

KoliBri pur (Kern, Default-Theme, ohne Fink), je Komponententyp 150 Elemente, Median aus 7 Läufen,
Chromium ohne Drosselung. „Rendern“ ist die Zeit vom Einfügen bis alle Elemente fertig gezeichnet sind.
„Stilberechnung“ und „Layout“ stammen aus dem Chrome-DevTools-Protokoll. „JS-Speicher“ ist der belegte
JavaScript-Heap nach dem Rendern; darin liegen auch die CSS-Strings des Themes.
Die Werte sind Medians aus fester Reihenfolge und anfällig für Reihenfolge- und Last-Effekte; die Gegenmessung
mit rotierender Reihenfolge (`pnpm spike:perf:gegen`, results/perf-gegenmessung.json) zeigt Einzelwerte mit
Streuspanne. Alle Diagramme: [results/dashboard.html](results/dashboard.html).

## Nur Komponenten ohne Icons (450 Elemente: kol-heading, kol-progress, kol-quote)

| | 4.5.0 | 4.6.0 | 4.8.0 | 5.0.0 | 5.1.0-rc.1 | 5.1.0-rc.2 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Rendern | 271 ms | 326 ms | 303 ms | 314 ms | 316 ms | 320 ms |
| Stilberechnung | 25 ms | 34 ms | 28 ms | 31 ms | 30 ms | 29 ms |
| Layout | 35 ms | 40 ms | 42 ms | 43 ms | 45 ms | 40 ms |
| JS-Speicher | 50,4 MB | 8,5 MB | 6,3 MB | 6,3 MB | 6,2 MB | 6,3 MB |

## Gemischt, mit und ohne Icons (900 Elemente: kol-heading, kol-progress, kol-quote, kol-button, kol-badge, kol-input-text)

| | 4.5.0 | 4.6.0 | 4.8.0 | 5.0.0 | 5.1.0-rc.1 | 5.1.0-rc.2 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Rendern | 705 ms | 747 ms | 740 ms | 766 ms | 746 ms | 782 ms |
| Stilberechnung | 63 ms | 57 ms | 51 ms | 60 ms | 54 ms | 64 ms |
| Layout | 62 ms | 78 ms | 75 ms | 79 ms | 75 ms | 75 ms |
| JS-Speicher | 54,2 MB | 13,6 MB | 11,3 MB | 11,2 MB | 11,2 MB | 11,4 MB |
