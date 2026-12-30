# Ergebnis des Basisvergleichs

Stand 2026-12-30. Erzeugt mit `pnpm spike`, nicht von Hand bearbeiten.
Alle Ergebnisblöcke grafisch: [results/dashboard.html](results/dashboard.html).

## Eigener Code je Variante

Zeilen ohne Leerzeilen und Kommentare. Bei Fink sind es die Quellen beider Komponenten samt `fink-chip`, Hilfsfunktionen und deutschen Texten.

| | Fink 0.1.1 (KoliBri 5.0.0-beta.3) | React Aria | Lion |
| --- | ---: | ---: | ---: |
| Logik und Texte | 449 | 233 | 208 |
| Gestaltung (CSS) | 109 | 225 | 269 |
| **Summe** | **558** | **458** | **477** |

## Beim Seitenaufruf geladen

Skripte, Stylesheets und Schriften der Prüfseite mit beiden Komponenten.

| | Fink 0.1.1 (KoliBri 5.0.0-beta.3) | React Aria | Lion |
| --- | ---: | ---: | ---: |
| Anfragen | 81 | 8 | 11 |
| Skripte, unkomprimiert | 1.032 KB | 567 KB | 238 KB |
| Skripte, gzip | 252 KB | 161 KB | 65 KB |
| Stylesheets und Schriften | 152 KB | 10 KB | 7 KB |
| Gesamt, gzip | 325 KB | 163 KB | 66 KB |

## KoliBri auf einer Seite ohne Badge

Nur `fink-file-upload`, kein `kol-badge`. Zeigt, was eine Seite ohne Badge lädt.

| | Fink 0.1.1 (KoliBri 5.0.0-beta.3) |
| --- | ---: |
| Anfragen | 64 |
| Skripte, gzip | 232 KB |
| Gesamt, gzip | 305 KB |

## Prüfungen

| Prüfung | Fink 0.1.1 (KoliBri 5.0.0-beta.3) | React Aria | Lion |
| --- | --- | --- | --- |
| Tag per Tastatur mit Enter übernehmen | bestanden | bestanden | bestanden |
| Freie Eingabe mit Komma übernehmen | bestanden | bestanden | bestanden |
| Vorschlag per Pfeiltaste wählen | nicht simulierbar | bestanden | bestanden |
| Doppelten Eintrag mit Meldung abweisen | bestanden | bestanden | bestanden |
| Rücktaste im leeren Feld entfernt den letzten Eintrag | bestanden | bestanden | bestanden |
| Eintrag per Tastatur über den Entfernen-Knopf löschen | bestanden | bestanden | bestanden |
| Höchstzahl sperrt das Feld | bestanden | bestanden | bestanden |
| Gültige Datei über die Dateiauswahl hinzufügen | bestanden | bestanden | bestanden |
| Zu große Datei mit Meldung abweisen | bestanden | bestanden | bestanden |
| Falschen Dateityp mit Meldung abweisen | bestanden | bestanden | bestanden |
| Datei über den Entfernen-Knopf löschen | bestanden | bestanden | bestanden |
| Datei per Ziehen und Ablegen hinzufügen | bestanden | nicht simulierbar | bestanden |
| Fokus ist im Hochkontrastmodus sichtbar | bestanden | bestanden | bestanden |
| Kein seitliches Scrollen bei 320 Pixeln | bestanden | bestanden | bestanden |
| Alle sichtbaren Texte auf Deutsch | bestanden | bestanden | bestanden |
| Keine axe-Funde nach Interaktion | bestanden | bestanden | bestanden |
| Keine Konsolenfehler | bestanden | bestanden | bestanden |
| Markdown in Badge-Beschriftung wird gerendert | bestanden | – | – |

- Fink 0.1.1 (KoliBri 5.0.0-beta.3), „Vorschlag per Pfeiltaste wählen“: Nicht simulierbar: fink-tag-input nutzt die native Vorschlagsliste (datalist), die Chromium headless nicht öffnet.
- React Aria, „Datei per Ziehen und Ablegen hinzufügen“: Nicht simulierbar: React Aria prüft dataTransfer.effectAllowed, das bei synthetischen Ereignissen immer „none“ ist.
