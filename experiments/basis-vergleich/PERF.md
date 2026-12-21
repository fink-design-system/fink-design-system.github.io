# Renderzeit mit vielen Komponenten

Stand 2026-12-21. Erzeugt mit `pnpm spike:perf`, nicht von Hand bearbeiten.

KoliBri pur (Kern, Default-Theme, ohne Fink), je Komponententyp 150 Elemente, Median aus 7 Läufen,
Chromium ohne Drosselung. „Rendern“ ist die Zeit vom Einfügen bis alle Elemente fertig gezeichnet sind.
„Stilberechnung“ und „Layout“ stammen aus dem Chrome-DevTools-Protokoll. „JS-Speicher“ ist der belegte
JavaScript-Heap nach dem Rendern; darin liegen auch die CSS-Strings des Themes.
Die Werte sind Medians aus fester Reihenfolge und anfällig für Reihenfolge- und Last-Effekte; die Gegenmessung
mit rotierender Reihenfolge (`pnpm spike:perf:gegen`, results/perf-gegenmessung.json) zeigt Einzelwerte mit
Streuspanne. Alle Diagramme: [results/dashboard.html](results/dashboard.html).

## Nur Komponenten ohne Icons (450 Elemente: kol-heading, kol-progress, kol-quote)

| | 4.5.0 | 4.6.0 | 4.7.0 | 5.0.0-beta.4 | 5.0.0-rc.0 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Rendern | 384 ms | 379 ms | 363 ms | 379 ms | 361 ms |
| Stilberechnung | 43 ms | 41 ms | 38 ms | 35 ms | 44 ms |
| Layout | 56 ms | 46 ms | 47 ms | 50 ms | 43 ms |
| JS-Speicher | 50,4 MB | 8,5 MB | 6,3 MB | 7,8 MB | 6,2 MB |

## Gemischt, mit und ohne Icons (900 Elemente: kol-heading, kol-progress, kol-quote, kol-button, kol-badge, kol-input-text)

| | 4.5.0 | 4.6.0 | 4.7.0 | 5.0.0-beta.4 | 5.0.0-rc.0 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Rendern | 993 ms | 1.012 ms | 879 ms | 822 ms | 1.036 ms |
| Stilberechnung | 81 ms | 86 ms | 76 ms | 74 ms | 90 ms |
| Layout | 104 ms | 91 ms | 86 ms | 88 ms | 98 ms |
| JS-Speicher | 54,2 MB | 13,5 MB | 11,3 MB | 12,8 MB | 11,2 MB |
