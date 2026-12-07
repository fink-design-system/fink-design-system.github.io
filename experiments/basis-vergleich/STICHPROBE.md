# Stichprobe: fünf Komponenten auf fünf Basen

Stand 2026-12-06, Fink-Quellen am Tag v0.1.8 (npm 0.1.8, KoliBri 5.0.0-beta.6). Erzeugt mit `pnpm stichprobe:messen`, nicht von Hand bearbeiten.

## Eigener Code je Komponente und Variante

Zeilen ohne Leerzeilen und Kommentare, erst nach einheitlicher Formatierung (prettier) gezählt — sonst misst die Zeilenzahl, wer wie formatiert hat. Gezählt wird der Baustein (Logik, Gestaltung, eigene Bedienwörter), nicht die Prüfseite: Die Anwendung übergibt Beschriftungen, Daten und Meldungen als Eigenschaften. Fink zählt bei 1:1-Komponenten 0 (Baustein von KoliBri, unter dem Fink-Präfix registriert), bei eigenen Komponenten die Fink-Quellen samt deutscher Texte. Ein Bindestrich: Die Bibliothek hat keinen Baustein dafür, ein Nachbau wäre kein Messwert, sondern eine Neuentwicklung.

| Komponente | Art | Fink | React Aria | Lion | Ark UI | Base UI |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| Pflichtfeld (fink-input-text) | einfach | 0 | 86 | 88 | 78 | 78 |
| Modaler Dialog (fink-dialog) | overlay | 0 | 37 | 50 | 46 | 48 |
| Tabs (fink-tabs) | struktur | 0 | 77 | 96 | 78 | 78 |
| Sortierbare Tabelle (fink-table-stateful) | sammlung | 0 | 102 | 131 | 132 | 132 |
| Monatskalender (fink-calendar) | datum | 314 | 205 | 195 | 228 | – |
| Tag-Eingabe und Datei-Upload (zusammen) | eingabe | 615 | 458 | 477 | – | – |

## Beim Seitenaufruf geladen (gzip)

Grundlast ist die leere Seite derselben Variante (Framework, Tokens, Prüfstand). Die Komponentenzeile zeigt die Differenz zur Grundlast ohne Schriften; Schriften stehen extra, denn nur die Fink-Seiten laden die Fink-Schriften. „Alle“ ist die Seite, die alle fünf Komponenten gleichzeitig zeigt — dort teilen sich die Komponenten die Grundlast.

| Seite | Fink | React Aria | Lion | Ark UI | Base UI |
| --- | ---: | ---: | ---: | ---: | ---: |
| Grundlast (leere Seite) | 310 KB + 0 KB Schriften | 71 KB + 0 KB Schriften | 8 KB + 0 KB Schriften | 71 KB + 0 KB Schriften | 70 KB + 0 KB Schriften |
| Pflichtfeld | 155 KB | 101 KB | 45 KB | 62 KB | 34 KB |
| Modaler Dialog | 147 KB | 101 KB | 45 KB | 62 KB | 34 KB |
| Tabs | 136 KB | 101 KB | 45 KB | 62 KB | 34 KB |
| Sortierbare Tabelle | 179 KB | 101 KB | 45 KB | 62 KB | 34 KB |
| Monatskalender | 137 KB | 101 KB | 45 KB | 62 KB | 34 KB |
| Alle fünf | 208 KB | 101 KB | 45 KB | 62 KB | 34 KB |
| Tag-Eingabe und Datei-Upload | 65 KB | 97 KB | 61 KB | – | – |

## Prüfungen (drei Läufe ohne Retries)

„Bestanden“ heißt: in allen drei Läufen erfolgreich. „Schwankend“ heißt: nicht in jedem Lauf — für die Hochrechnung nicht als erfüllt gezählt. „Abweichung“ heißt: Der Nachbau erfüllt die Vorgabe nicht, die Prüfung läuft und muss scheitern.

| Variante | bestanden | abweichung | schwankend | fehlgeschlagen | Baustein fehlt | Prüfstandsgrenze |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Fink | 53 | 0 | 0 | 0 | 0 | 0 |
| React Aria | 53 | 0 | 0 | 0 | 0 | 0 |
| Lion | 53 | 0 | 0 | 0 | 0 | 0 |
| Ark UI | 53 | 0 | 0 | 0 | 0 | 0 |
| Base UI | 39 | 0 | 0 | 0 | 14 | 0 |

Nicht stabile Prüfungen und Ausnahmen im Einzelnen:

- Base UI, calendar, „Aufbau: Raster mit sieben Wochentagen, Monatstitel, Monatsknöpfen und Legende“: baustein-fehlt — [baustein-fehlt] Base UI 1.9.0 liefert keinen Kalender; die Datumswahl wäre vollständig selbst zu bauen.
- Base UI, calendar, „Das gewählte Datum ist ausgewählt und der Einstieg per Tab“: baustein-fehlt — [baustein-fehlt] Base UI 1.9.0 liefert keinen Kalender; die Datumswahl wäre vollständig selbst zu bauen.
- Base UI, calendar, „Markierte Tage tragen ihre Erklärung im Namen oder in der Beschreibung“: baustein-fehlt — [baustein-fehlt] Base UI 1.9.0 liefert keinen Kalender; die Datumswahl wäre vollständig selbst zu bauen.
- Base UI, calendar, „Pfeiltasten bewegen den Fokus, ohne zu wählen“: baustein-fehlt — [baustein-fehlt] Base UI 1.9.0 liefert keinen Kalender; die Datumswahl wäre vollständig selbst zu bauen.
- Base UI, calendar, „Pos1 und Ende führen an den Wochenanfang und das Wochenende“: baustein-fehlt — [baustein-fehlt] Base UI 1.9.0 liefert keinen Kalender; die Datumswahl wäre vollständig selbst zu bauen.
- Base UI, calendar, „Bild auf und Bild ab wechseln den Monat“: baustein-fehlt — [baustein-fehlt] Base UI 1.9.0 liefert keinen Kalender; die Datumswahl wäre vollständig selbst zu bauen.
- Base UI, calendar, „Enter wählt das fokussierte Datum und meldet es“: baustein-fehlt — [baustein-fehlt] Base UI 1.9.0 liefert keinen Kalender; die Datumswahl wäre vollständig selbst zu bauen.
- Base UI, calendar, „Gesperrte Tage sind nicht wählbar, weder per Klick noch per Enter“: baustein-fehlt — [baustein-fehlt] Base UI 1.9.0 liefert keinen Kalender; die Datumswahl wäre vollständig selbst zu bauen.
- Base UI, calendar, „Die Monatsknöpfe blättern“: baustein-fehlt — [baustein-fehlt] Base UI 1.9.0 liefert keinen Kalender; die Datumswahl wäre vollständig selbst zu bauen.
- Base UI, calendar, „Fokus ist im Hochkontrastmodus sichtbar“: baustein-fehlt — [baustein-fehlt] Base UI 1.9.0 liefert keinen Kalender; die Datumswahl wäre vollständig selbst zu bauen.
- Base UI, calendar, „Keine axe-Funde (geladen, nach der Wahl, nach dem Monatswechsel)“: baustein-fehlt — [baustein-fehlt] Base UI 1.9.0 liefert keinen Kalender; die Datumswahl wäre vollständig selbst zu bauen.
- Base UI, calendar, „Alle Texte deutsch“: baustein-fehlt — [baustein-fehlt] Base UI 1.9.0 liefert keinen Kalender; die Datumswahl wäre vollständig selbst zu bauen.
- Base UI, calendar, „Kein seitliches Scrollen bei 320 Pixeln“: baustein-fehlt — [baustein-fehlt] Base UI 1.9.0 liefert keinen Kalender; die Datumswahl wäre vollständig selbst zu bauen.
- Base UI, calendar, „Keine Konsolenfehler“: baustein-fehlt — [baustein-fehlt] Base UI 1.9.0 liefert keinen Kalender; die Datumswahl wäre vollständig selbst zu bauen.

## Bestand je Art (Grundlage der Hochrechnung)

| Art | 1:1 von KoliBri | eigene Fink-Komponenten | Summe |
| --- | ---: | ---: | ---: |
| einfach | 14 | 4 | 18 |
| eingabe | 4 | 6 | 10 |
| overlay | 5 | 4 | 9 |
| struktur | 9 | 3 | 12 |
| sammlung | 2 | 7 | 9 |
| datum | 1 | 1 | 2 |
| ruhe | 15 | 22 | 37 |

## Hochrechnung auf die Gesamtbibliothek (97 Komponenten)

Je Art der Mittelwert der Stichprobe mal die Zahl der Komponenten der Art; gerundet wird erst am Schluss. Die Bandbreite der Stichprobe steht in der Tabelle „Eigener Code“: Eine Art mit einer Komponente hat keine Bandbreite, die Schätzung erbt sie. „≥“ heißt: Es gibt offene Posten — Arten, für die diese Basis keinen Messwert hat (fehlender Baustein, nicht gestichprobte Anzeige-Bausteine). Sie sind unten je Spalte benannt. Fink steht als Gegenprobe: die Spalte zählt die Quellen des privaten Monorepos am Tag v0.1.8; gemeinsame Helfer und deutsche Texte sind nach tatsächlichen Importen verteilt. Die Art „Zusammengesetzte Eingaben“ rechnet mit dem gemeinsamen Messwert von Tag-Eingabe und Datei-Upload (nur React Aria und Lion).

| Art | Komponenten | Fink echt | React Aria | Lion | Ark UI | Base UI |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Einfache Bedien- und Formularelemente | 18 | 477 | 1.548 | 1.584 | 1.404 | 1.404 |
| Zusammengesetzte Eingaben | 10 | 1.117 | 2.290 | 2.390 | offen | offen |
| Überlagerungen | 9 | 806 | 333 | 450 | 414 | 432 |
| Navigation und Aufklapp-Struktur | 12 | 490 | 924 | 1.152 | 936 | 936 |
| Datensammlungen und Tabellen | 9 | 1.487 | 918 | 1.179 | 1.188 | 1.188 |
| Datumswahl | 2 | 302 | 410 | 390 | 456 | offen |
| Anzeige, Status und Layout | 37 | 2.863 | offen | offen | offen | offen |
| **Summe (mindestens)** | **97** | **7.542** | ≥ 6.423 | ≥ 7.145 | ≥ 4.398 | ≥ 3.960 |

Offen bei React Aria: Anzeige, Status und Layout (37).
Offen bei Lion: Anzeige, Status und Layout (37).
Offen bei Ark UI: Zusammengesetzte Eingaben (10); Anzeige, Status und Layout (37).
Offen bei Base UI: Zusammengesetzte Eingaben (10); Datumswahl (2); Anzeige, Status und Layout (37).
