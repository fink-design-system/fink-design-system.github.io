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

## In-Process-Gegenmessung: 4.5.0 gegen 5.0.0-rc.0 und 5.1.0-rc.2 (01.01.2027)

Von-Hand-Nachtrag zum Auftrag vom 01.01.2027 (Frage: rendert 5.1.0-rc.2 langsamer als 4.5.0?). Die Tabellen oben
stehen auf der fester-Reihenfolge-Messung vom 31.12.2026 und sind durch Reihenfolge- und Last-Effekte
belastet; die Messung hier entfällt auf das In-Process-Protokoll ohne Seiten-Kaltstart.

**Maschine und Protokoll:** Mac M5 Pro, Chromium (Playwright) ungedrosselt, KoliBri pur (Kern, Default-Theme,
ohne Fink), npm-Pakete `@public-ui/components` und `@public-ui/theme-default` je Version. Eine
Chromium-Instanz je Serie; je Version und Szenario bleibt eine Seite die ganze Serie offen (kein
Seiten-Kaltstart je Lauf). 15 Messblöcke je Version, rotierende Reihenfolge (Anker 4.5.0, Brücke 5.0.0-rc.0,
Prüfling 5.1.0-rc.2, Kontrolldoppel 4.5-ctrl — dieselbe Dist wie 4.5.0), die ersten 3 Blöcke je Version sind
Warmup und werden verworfen, 12 Blöcke fließen ein. Ein Block fügt die Elemente ein, wartet auf Hydration und
zwei Frames, räumt auf und sammelt Müll. Kontrolle: die beiden 4.5-Mediane liegen bei 4,11 % (450) und
2,69 % (900) auseinander — unter der ±5 %-Schwelle, die Umgebung war stabil. Messfenster ohne gleichzeitige
Builds. Skript: [scripts/perf-inprocess-5.1.mjs](scripts/perf-inprocess-5.1.mjs), Werte:
[results/perf-inprocess-5.1.json](results/perf-inprocess-5.1.json) (Stand 2027-01-01T07:48:11Z). Die
Absolutwerte dieses Laufs sind nur mit Werten desselben Laufs vergleichbar (gleiche Version maß am
21.12.2026 rund 3× so schnell — Last-Effekt).

### Nur Komponenten ohne Icons (450 Elemente) — Median (min–max), 12 Blöcke

| | 4.5.0 | 5.0.0-rc.0 | 5.1.0-rc.2 | 4.5-ctrl |
| --- | ---: | ---: | ---: | ---: |
| Rendern | 36,5 ms (31,0–45,4) | 42,5 ms (34,0–44,3) | 42,5 ms (41,1–44,2) | 38,0 ms (35,6–50,0) |
| Stilberechnung | 4,9 ms | 5,3 ms | 5,2 ms | 4,7 ms |
| Layout | 4,8 ms | 5,0 ms | 5,0 ms | 4,7 ms |
| JS-Anteil (Rendern minus Stil minus Layout) | ~26,8 ms | ~32,2 ms | ~32,3 ms | ~28,6 ms |
| Heap nach dem Rendern (Seite mit einem Block) | 50,4 MB | 6,3 MB | 6,4 MB | 50,4 MB |
| Heap der leeren Seite (vor dem ersten Block) | 46,5 MB | 2,7 MB | 2,7 MB | 46,5 MB |
| Durchsatz | 12.329 El./s | 10.588 El./s | 10.588 El./s | 11.842 El./s |

### Gemischt, mit und ohne Icons (900 Elemente) — Median (min–max), 12 Blöcke

| | 4.5.0 | 5.0.0-rc.0 | 5.1.0-rc.2 | 4.5-ctrl |
| --- | ---: | ---: | ---: | ---: |
| Rendern | 84,0 ms (71,2–89,5) | 89,6 ms (81,0–95,6) | 89,6 ms (83,3–101,1) | 81,8 ms (71,3–86,5) |
| Stilberechnung | 8,9 ms | 9,3 ms | 9,5 ms | 9,0 ms |
| Layout | 8,5 ms | 11,0 ms | 12,1 ms | 8,6 ms |
| JS-Anteil (Rendern minus Stil minus Layout) | ~66,6 ms | ~69,3 ms | ~68,0 ms | ~64,2 ms |
| Heap nach dem Rendern | 54,2 MB | 11,3 MB | 11,6 MB | 54,2 MB |
| Durchsatz | 10.714 El./s | 10.045 El./s | 10.045 El./s | 11.002 El./s |

**Aussage:** 5.1.0-rc.2 rendert langsamer als 4.5.0 — 450 Elemente +6,0 ms (+16,4 %), Median des Ankers
liegt unter dem Minimum des Prüflings; 900 Elemente +5,6 ms (+6,7 %), Mann-Whitney über die 12 Blöcke:
p = 0,0056 (450) und p = 0,0006 (900). Der Durchsatz fällt von 12.329 auf 10.588 Elemente/s (450) bzw.
10.714 auf 10.045 Elemente/s (900). **Der Rückstand entsteht vollständig im Delta 4.5.0 → 5.0.0-rc.0:**
5.0.0-rc.0 und 5.1.0-rc.2 sind praktisch identisch (+0,0 ms, Mann-Whitney p = 0,89 / p = 0,58). Die
5.x-Generation bringt keinen Render-Gewinn, sondern kauft mit #11629 (Icon-CSS einmal in GLOBAL) 88 %
weniger Heap (Setup 46,5 → 2,7 MB) und −94 % Lademenge gegen einen JS-/Render-Preis von rund 16 % (450)
bzw. 7 % (900); bei den Form-Field-Komponenten des gemischten Szenarios kommt ein Layout-Preis hinzu
(8,5 → 12,1 ms), der im 450er-Szenario ohne Form-Fields fehlt.

### Messmaschine ab 01.01.2027 (Mittag): Raspberry Pi 5

Der Mac war am Morgen teils last-behaftet (ein Lauf um 10:05 Uhr brach am Kontrolldoppel ab: 6,55 % > ±5 % — verworfen,
nicht gewertet). Ab sofort läuft die Messung auf dem **Raspberry Pi 5** (aarch64, 4 Kerne, ruhend, node 22.24.0,
Chromium 156.0.8078.159 via `PW_CHROMIUM=/usr/bin/chromium`, Debian trixie). Der Prüfstand liegt auf dem Pi unter
`~/basis-vergleich` (rsync der Mess-Dists und Skripte; `.kolibri`-node_modules sind dort nicht nötig). Die
Absolutwerte der beiden Maschinen sind nicht mischbar; Aussagen gelten je Lauf. 13 Runden je Version, 10 Blöcke
nach Warmup fließen ein (`ROUNDS=13 WARMUP=3`, das Skript verlangt ≥ 10 gewertete Blöcke).

Zusätzlich zum npm-5.1.0-rc.2 läuft ein lokal gebauter Stand mit (Messbasis für die Optimierungsschritte):
`node scripts/kolibri-lokal.mjs dev-baseline <checkout>` bindet die gebauten Pakete eines KoliBri-Checkouts ein —
hier der Worktree `kolibri-perf` auf Tag `5.1.0-rc.2` (npm-Äquivalent). Zusätzliche Mess-Stände kommen als
Kommandozeilen-Argumente dazu: `node scripts/perf-inprocess-5.1.mjs dev-baseline`.

**Gate-Lauf auf dem Pi (01.01.2027, 09:18 UTC)** — Median (min–max), 10 Blöcke je Version, Kontrolldoppel bestanden
(2,1 % / 2,2 %), Mess-Gate für dev-baseline bestanden (0,6 % / 0,4 % gegen npm-5.1.0-rc.2):

| | 4.5.0 | 5.0.0-rc.0 | 5.1.0-rc.2 | 4.5-ctrl | dev-baseline (rc.2-Tag) |
| --- | ---: | ---: | ---: | ---: | ---: |
| Rendern 450 El. | 538 ms (530–564) | 569 ms (565–599) | 581 ms (573–612) | 549 ms (535–569) | 578 ms (572–582) |
| Durchsatz 450 El. | 836 El./s | 790 El./s | 775 El./s | 820 El./s | 779 El./s |
| Rendern 900 El. | 1.046 ms | 1.131 ms | 1.176 ms | 1.023 ms | 1.181 ms |
| Layout 900 El. | 100 ms | 136 ms | 128 ms | 100 ms | 127 ms |
| Heap 450 El. | 50,6 MB | 6,4 MB | 6,5 MB | 50,6 MB | 6,5 MB |

**Aussage auf ruhender Maschine bestätigt:** 5.1.0-rc.2 rendert langsamer als 4.5.0 — +8,0 % (450 Elemente) und
+12,4 % (900 Elemente), beide Median-Deltas außerhalb der Streuspannen. Der Layout-Anstieg der Form-Field-
Komponenten (100 → 128 ms) ist auf dem Pi deutlicher als auf dem Mac (8,5 → 12,1 ms). Die Rückfall-Gates der
Optimierungsschritte (Phase 0.3 des Plans vom 01.01.2027): a11y-Suite, visuelle Snapshots (Zero-Delta), Unit-Tests,
Size-Gate #11625 — ein Schritt gilt erst mit Mess-Gate und allen vier Rückfall-Gates als abgeschlossen.
>>>>>>> 2201f1c (Performance-Prüfstand: In-Process-Gegenmessung mit Kontrolldoppel und lokalen Builds)

### Optimierungsstand opt-full auf dem Pi (02.01.2027, 03:13 UTC)

rc.2 + Cache-Kette (props/defaults/Kontrast) + numeric-Kontrast (Branch `perf/opt-full`, 183c047c78),
Slot `kolibri-perf-opt-full` (Vite-Bau `KOLIBRI_BUILD=opt-full`), Kontrolldoppel bestanden (ohne
1,4 %, gemischt 3,3 %), 10 gewertete Blöcke nach 3 Warmup:

| | 4.5.0 | 5.1.0-rc.2 | 4.5-ctrl | opt-full | opt-full vs rc.2 | opt-full vs 4.5 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| ohne (450) | 549 ms | 587,7 ms | 541,5 ms | 591,9 ms | +0,7 % | +7,8 % |
| gemischt (900) | 1.035,4 ms | 1.147,0 ms | 1.002,1 ms | 1.073,6 ms | **−6,4 %** | +3,7 % |

Das ±5 %-Äquivalenz-Gate gegen rc.2 schlägt in der gemischt-Serie bewusst an (−6,4 %): der Stand ist
optimiert und damit kein rc.2-Ersatz für Ursachen-Messungen — dafür bleibt der rc.2-Slot die Basis.
Ergebnis: `results/perf-inprocess-opt-full.json`. Numeric allein ist im Mess-Szenario neutral
(Aufrufzählung: 111.750 → 0 Kontrast-Iterationen durch den Kontrast-Cache, 0 × 15,1× = 0); der Gewinn
stammt aus der Cache-Kette. Das Ziel „besser als 4.5" bleibt offen: +3,7 % gemischt — der Rest ist
der dokumentierte 5.x-Modul-Aufwand.
