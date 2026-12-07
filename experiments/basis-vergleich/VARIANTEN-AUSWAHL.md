# Auswahl der Varianten in der Stichprobe

Stand 05.12.2026. Die Stichprobe (sieben Komponenten, siehe stichprobe.manifest.mjs) vergleicht Fink mit Headless-Bibliotheken in derselben Spielregel: je Variante eigene Seiten, dieselben Prüfungen über Rollen und zugängliche Namen, gleiche Zählung der Zeilen und der geladenen Bytes. Eine Bibliothek mehr ist eine Spalte mehr; der Aufwand ist der Nachbau der sieben Komponenten im selben Standard wie bei React Aria und Lion (Tastatur, axe, deutsche Texte, Hochkontrastmodus).

## Aufgenommen

| Bibliothek | Träger | Basis | Version (05.12.2026) | Sterne | Abdeckung der sieben Komponenten | Rolle im Vergleich |
| --- | --- | --- | --- | ---: | --- | --- |
| React Aria | Adobe | React | 1.22.1 | 16.110 | 7 von 7 | bestehend: breitester Headless-Anbieter |
| Lion | ING | Web Components (Lit) | 0.27.0 | 1.980 | 6 von 7 (Tabelle fehlt) | bestehend: Web-Components-Peer |
| Ark UI | Chakra-Team | React (Zag.js), außerdem Vue, Solid, Svelte | 5.40.1 | 5.494 | 6 von 7 (Tabelle fehlt) | breit aufgestellt, mehrere Frameworks; liefert Tag-Eingabe, Datei-Upload, Datumswahl, Einmalcode-Eingabe, Splitter und Tour — genau die Bausteine, die der Abdeckungsbericht KoliBri als „fehlend“ listete |
| Base UI | MUI-Umfeld | React | 1.0.0-rc.0 | 11.577 | 3 von 7 (Tabelle und Datumswahl fehlen, Combobox/Feld/TagsInput als Bausteine) | das große React-Ökosystem; aktivere Alternative zu Radix, die Feldprüfung und Einmalcode-Eingabe mitbringt |
| TanStack Table | TanStack | React und weitere Frameworks | 9.3.1 | 28.711 | nur die sortierbare Tabelle | vorgesehen (noch nicht gebaut): Spezialist für die Art, in der React Aria bisher einziger Headless-Anbieter ist; liefert Sortierlogik, Markup und ARIA bleiben eigener Aufwand |

Alle aufgenommenen und geprüften Kandidaten stehen unter MIT.

## Nicht aufgenommen, mit Begründung

| Kandidat | Sterne | Grund |
| --- | ---: | --- |
| Radix | 19.806 | Inhaltlich kaum etwas, das Base UI nicht auch zeigt (keine Combobox, keine Datumswahl, keine Tabelle); die Aufnahme brächte keinen neuen Messwert. Bekanntheit (Basis von shadcn/ui) ist kein Messkriterium. |
| Headless UI | 28.849 | Deckt nur Dialog, Tabs und Feld ab; die Lücken sind zu groß für einen Nachbau. Vue-Fassung seit 2024 still. |
| Ariakit | 8.671 | Abdeckung fast identisch mit Base UI/Radix. |
| Angular CDK | 25.051 | Nur für den Fall, dass Finks Angular-Adapter in den Vergleich soll. |
| Reka UI (Vue) | 6.989 | Dito für den Vue-Adapter. |
| Zag.js | 5.298 | Dieselbe Abdeckung wie Ark UI, eine Ebene tiefer (Zustandsmaschinen). |
| Reach UI, Melt UI, dnd-kit, FAST Foundation | – | Kaum noch gepflegt (letzte Veröffentlichung 2022–2024). |
| Vaadin, Shoelace, Fluent UI, Material Web | – | Gestylt statt headless; vergleichen nicht dieselbe Ebene. |

## Abdeckung der sieben Stichproben-Komponenten

✓ = Baustein mit eigenem Namen in der Bibliothek; ~ = aus anderen Bausteinen zusammensetzbar (Lesart der Paketdateien); – = nichts enthalten.

| | Pflichtfeld | Dialog | Tabs | sortierbare Tabelle | Kalender | Tag-Eingabe | Datei-Upload |
| --- | --- | --- | --- | --- | --- | --- | --- |
| React Aria (bestehend) | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| Lion 0.27 (bestehend) | ✓ | ✓ | ✓ | – | ✓ | ✓ | ✓ |
| Ark UI | ✓ | ✓ | ✓ | – | ✓ | ✓ | ✓ |
| Base UI | ✓ | ✓ | ✓ | – | – | ~ | – |
| Radix | ~ | ✓ | ✓ | – | – | ~ | – |
| Ariakit | ✓ | ✓ | ✓ | – | – | ✓ | – |
| Headless UI | ✓ | ✓ | ✓ | – | – | ~ | – |
| TanStack Table | – | – | – | ✓ | – | – | – |
| Angular CDK | – | ✓ | – | ✓ | – | – | – |
| Reka UI | ✓ | ✓ | ✓ | – | ✓ | ✓ | – |

Vorbehalt: Die Abdeckung ist aus den Paketdateien gelesen, nicht durch Bauen geprüft; die Zuordnung „teilweise“ ist eine Lesart der Komponentennamen und kann sich beim Bau verschieben. Die Zellen mit „–“ sind keine Schwäche der Messung, sondern ein Ergebnis: Dort wird der Nachbau zum Eigenbau.

## Auswirkung auf die Messung

- Wo eine Bibliothek einen Baustein nicht liefert (Tabellen bei allen außer React Aria und TanStack Table; Kalender bei Base UI), ist der Nachbau Eigenbau und zählt komplett, oder die Prüfungen entfallen als „nicht simulierbar“ (fixme), wenn es die Bausteine nicht gibt.
- TanStack Table ist als zusätzliche Tabelle-Spalte vorgesehen, aber noch nicht gebaut; der Bericht weist es entsprechend aus.
