# Auftrag: Vergleich mit vollem Funktionsumfang (10 Komponenten)

Stand 2026-12-28. Freigegeben: 10 Komponenten, 4 Basen, Hochrechnung auf 97. Noch nichts gebaut oder gemessen.

## Ziel
Fink auf React Aria, Lion, Ark UI und Base UI mit demselben Funktions- und Verhaltensumfang wie auf KoliBri.
Je Basis: eigene Codezeilen, geladene KB (gzip), Prüfergebnis; danach Hochrechnung auf 97 Komponenten.

## Voraussetzungen (auf macOS)
- Aktuellen Stand holen: Der lokale Branch feat/kolibri-powered steht bei 0563f56 (27.12.), GitHub-Hauptstand bei ccb0f3a (28.12.).
- `corepack pnpm@10.34.5 install`: node_modules ist veraltet (KoliBri 5.0.0-beta.7, Fink 0.1.12; package.json verlangt 5.0.0 und 0.10.1).
- Fink-Quellen: fink/component-library (0.10.1, 38456a9), als FINK_REPO setzen. Lokal fehlt der Tag v0.10.1.
- KoliBri-Vorgabe: public-ui/kolibri, Tag 5.0.0.

## Umfang
Maßgeblich sind Quellcode, Tests (*.e2e.ts, *.spec.*) und Theme der genannten Version, inklusive Tastatur,
ARIA, Meldungen, Hochkontrastmodus und deutscher Texte. Die Listen unten nennen Eigenschaften und Methoden.

| Komponente | Art | Eigenschaften | Methoden / Ereignisse |
|---|---|---|---|
| input-text | einfach | accessKey ariaDetails autoComplete disabled hasCounter hideLabel hideMsg hint icons infoPopover label maxLength maxLengthBehavior msg name on pattern placeholder readOnly required shortKey smartButton spellCheck suggestions syncValueBySelector tooltipAlign touched type value variant | getValidity getValue selectionStart selectionEnd setRangeText setSelectionRange setSelectionStart click focus |
| combobox | eingabe | accessKey ariaDetails disabled hasClearButton hideLabel hideMsg hint icons infoPopover label msg name on placeholder required shortKey suggestions syncValueBySelector tooltipAlign touched value variant | getValue click focus |
| tag-input (Fink) | eingabe | label value options allowCustom max hint placeholder disabled | finkChange; Enter und Komma fügen hinzu, Backspace im leeren Feld entfernt; Statusansage |
| dialog | overlay | label level on variant width | openModal showModal show close closeModal |
| tabs | struktur | align behavior hasCreateButton label on selected tabs variant | click focus |
| pagination | struktur | boundaryCount hasButtons label max on page pageSize pageSizeOptions siblingCount tooltipAlign | Ereignisse über on |
| table-stateful | sammlung | allowMultiSort ariaLabelledby data dataFoot fixedCols hasSettingsMenu headers label loading on pagination paginationPosition selection variant | getSelection resetSort; Sortierung und Einstellungen bleiben erhalten (Persistenz-Tests) |
| calendar (Fink) | datum | label value min max disableWeekends markers markerLabel | finkChange; Raster mit Pfeiltasten, Pos1, Ende, Bild auf/ab, Enter, Leertaste |
| alert | anzeige | alert hasCloser label level on type variant | Ereignisse über on |
| card | anzeige | hasCloser href image label level on target | click focus |

## Regeln
- Fehlt einer Basis ein Baustein, wird er gebaut und mitgezählt. Kein "Baustein fehlt" mehr.
- Jede Eigenschaft ist umgesetzt oder mit Grund als Abweichung dokumentiert.
- Prüfungen je Komponente um den neuen Umfang erweitern, für alle Basen gleich; 3 Läufe ohne Wiederholungen.
- Zeilenzählung wie bisher (scripts/zeilen.mjs). KoliBri-Seite zählt bei übernommenen Bausteinen 0.
- KB: React-Adapter ohne Lazy-Loader als zusätzliche KoliBri-Referenz mitmessen.

## Hochrechnung
Mittelwert und Spanne je Art. Arten mit nur einem Messwert (einfach, overlay, sammlung, datum) als schwach markieren.
KB linear aus dem Zuwachs je Baustein, als Schätzung markiert.

## Ablauf und Ende
Erst input-text auf allen 4 Basen, Zwischenstand melden, dann Freigabe für die übrigen 9 abwarten.
Keine Hintergrund-Wächter. Ende: Bericht liegt vor, keine weitere Arbeit ohne Auftrag.
