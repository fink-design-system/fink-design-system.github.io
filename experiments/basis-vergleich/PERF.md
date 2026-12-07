# Renderzeit mit vielen Komponenten

Stand 2026-11-28. Erzeugt mit `pnpm spike:perf`, nicht von Hand bearbeiten.

KoliBri pur (Kern, Default-Theme, ohne Fink), je Komponententyp 150 Elemente, Median aus 7 Läufen,
Chromium ohne Drosselung. „Rendern“ ist die Zeit vom Einfügen bis alle Elemente fertig gezeichnet sind.
„Stilberechnung“ und „Layout“ stammen aus dem Chrome-DevTools-Protokoll. „JS-Speicher“ ist der belegte
JavaScript-Heap nach dem Rendern; darin liegen auch die CSS-Strings des Themes.
Die Werte sind Medians aus fester Reihenfolge und anfällig für Reihenfolge- und Last-Effekte; die Gegenmessung
mit rotierender Reihenfolge (`pnpm spike:perf:gegen`, results/perf-gegenmessung.json) zeigt Einzelwerte mit
Streuspanne. Alle Diagramme: [results/dashboard.html](results/dashboard.html).

## Nur Komponenten ohne Icons (450 Elemente: kol-heading, kol-progress, kol-quote)

| | 4.5.0 | 4.6.0 | 4.7.0-rc.1 | 4.7.0-rc.3 | 5.0.0-beta.4 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Rendern | 96 ms | 94 ms | 98 ms | 110 ms | 111 ms |
| Stilberechnung | 11 ms | 12 ms | 11 ms | 11 ms | 11 ms |
| Layout | 14 ms | 15 ms | 14 ms | 14 ms | 14 ms |
| JS-Speicher | 50,3 MB | 8,5 MB | 7,8 MB | 7,6 MB | 7,7 MB |

## Gemischt, mit und ohne Icons (900 Elemente: kol-heading, kol-progress, kol-quote, kol-button, kol-badge, kol-input-text)

| | 4.5.0 | 4.6.0 | 4.7.0-rc.1 | 4.7.0-rc.3 | 5.0.0-beta.4 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Rendern | 196 ms | 195 ms | 193 ms | 193 ms | 195 ms |
| Stilberechnung | 21 ms | 19 ms | 19 ms | 20 ms | 19 ms |
| Layout | 22 ms | 24 ms | 21 ms | 21 ms | 22 ms |
| JS-Speicher | 54,0 MB | 13,3 MB | 12,6 MB | 12,5 MB | 12,5 MB |
