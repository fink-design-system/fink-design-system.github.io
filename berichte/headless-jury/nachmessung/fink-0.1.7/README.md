# Nachmessung „Fink 0.1.7“ (Simulation)

Stand 06.12.2026. Fink 0.1.7 ist noch nicht veröffentlicht, und der Quellcode von `@fink-ui/components` liegt
nicht in diesem Repository. Gemessen wird deshalb eine Simulation: das veröffentlichte Fink 0.1.6 mit den
beiden Änderungen, die 0.1.7 bringen soll.

## Varianten

| Variante | Inhalt                                                                                     |
| -------- | ------------------------------------------------------------------------------------------ |
| `v016`   | `@fink-ui/react` 0.1.6 wie veröffentlicht, KoliBri `5.0.0-beta.3`                          |
| `kol5`   | wie `v016`, KoliBri per `overrides` auf `5.0.0-beta.5` (mit public-ui/kolibri#11777)       |
| `sim017` | wie `kol5`, dazu die `sideEffects`-Liste in `@fink-ui/components` (ohne `dist/collection`) |

Die Liste für `sim017`:

```json
["*.css", "./dist/cjs/**", "./dist/components/index.js", "./dist/esm/**", "./dist/fink/**", "./dist/index.cjs.js", "./dist/index.js", "./dist/loader/**"]
```

Die Mess-App (`app/`) ist der React-Einstieg aus den Samples: `FinkPageHeader`, `FinkTaskList`, `FinkAlert`,
registriert über `defineCustomElements()` aus `@fink-ui/react`. Gebaut wird mit Vite 7, gemessen in Chromium:
drei Läufe je Variante, Rendern aller Elemente, Klick auf eine Aufgabe, Konsolenfehler. Start-JS ist die
Summe der Skripte, die bis zum ersten Rendern geladen werden, als gzip (Stufe 9) der Dateien im Build.

```bash
./aufbau.sh /tmp/fink-017 && node messen.cjs /tmp/fink-017
```

## Ergebnis

| Variante | Start-JS gzip | davon Theme-Block | Start-JS ohne Theme-Block | Build gesamt gzip | Rendern                             | Fehler |
| -------- | ------------: | ----------------: | ------------------------: | ----------------: | ----------------------------------- | -----: |
| `v016`   |      685,8 KB |          237,4 KB |                  448,5 KB |        1.043,8 KB | 6 Tags, 12 Elemente, alle gerendert |      0 |
| `kol5`   |      559,5 KB |          237,4 KB |                  322,2 KB |          917,5 KB | 6 Tags, 12 Elemente, alle gerendert |      0 |
| `sim017` |      521,1 KB |          237,4 KB |                  283,8 KB |          879,1 KB | 6 Tags, 12 Elemente, alle gerendert |      0 |

- **KoliBri beta.5 spart 126 KB** Start-JS (−18 %). Der Haupt-Chunk der App sinkt von 281 auf 160 KB gzip.
- **Die `sideEffects`-Liste spart weitere 38 KB** (Haupt-Chunk 160 → 121 KB gzip).
- Zusammen: **−165 KB Start-JS (−24 %)**, ohne den Theme-Block **−165 KB von 449 auf 284 KB (−37 %)**.
- Alle Varianten laden dieselben 49 Skripte, rendern vollständig, und der Klick löst das Event aus. Die Zeit bis
  zum ersten Rendern liegt lokal überall bei rund 0,9 s; der Unterschied geht im Rauschen unter.

## Befunde für den Release 0.1.7

1. **Toast fehlt in KoliBri beta.5.** KoliBri hat den Toaster am 02.12.2026 vollständig entfernt
   (public-ui/kolibri, Commit `45b267287`). `@fink-ui/react` 0.1.6 importiert `ToasterService` und baut mit
   beta.5 nicht. Fink 0.1.7 braucht für `useToast()` eine eigene Umsetzung oder muss den Hook streichen. Die
   Website ruft `useToast()` 32-mal in 18 Dateien auf (Katalog, Bürger-App, Benutzer-App, Förderportal). Für die
   Messung ersetzt ein wirkungsloser Platzhalter den `ToasterService`; die Mess-App nutzt keine Toasts.
   Nebenbei: `docs/BREAKING_CHANGES.v5.md` in KoliBri beschreibt den `ToasterService` noch.
2. **Die Vorgabe „ein Theme“ erfüllt das veröffentlichte Paket nicht.** Das globale Skript von
   `@fink-ui/components` (`dist/esm/app-globals-*.js`) registriert `finkThemes()`, also alle Themes, und lädt
   dafür einen Block von 237 KB gzip (2,6 MB roh), der unter anderem die KoliBri-Themes `default`, `bwst` und
   `desy-v11` enthält. Er ist in allen drei Varianten byte-gleich, deshalb steht er in der Tabelle getrennt.
   Eine Messung mit genau einem Theme braucht eine Fink-Version, die nur das Fink-Theme registriert und weitere
   Themes erst bei Bedarf lädt. Das ist der größte verbleibende Hebel.
3. **Die `sideEffects`-Liste ist ohne `dist/collection` sicher.** Mit ihr rendern alle Elemente, und es gibt
   keine Konsolenfehler.

Rohdaten: [`results/fink-0.1.7.json`](results/fink-0.1.7.json).
