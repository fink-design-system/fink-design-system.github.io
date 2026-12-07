# KoliBri-Verlauf 4.0.3 bis 5.0.0-beta.4: Einbindungsgröße

Stand 2026-11-28. Erzeugt mit `pnpm spike:verlauf`, nicht von Hand bearbeiten.

Was KoliBri selbst beim Seitenaufruf lädt: KoliBri-Kern, Default-Theme und ein `kol-badge`, ohne Fink und
ohne React (Integrationsseite `kolibri-core.html`), dieselbe Seite je Version, real aufgerufen im Chromium.
Je Version ist geprüft, dass das Badge gezeichnet ist (hydratisiert, sichtbare Beschriftung). Summiert sind
Skripte, Stylesheets und Schriften, je Antwort komprimiert — jede Differenz kommt aus KoliBri.

**Die Größe hängt vom Kompressionsverfahren ab.** gzip kann 32 KB zurücksehen. Kopien, die weiter auseinander
liegen, kosten deshalb unter gzip jede erneut. Brotli sucht in einem größeren Fenster und findet sie. Die
Brotli-Werte sind mit den Encodern von Node nachgerechnet (Stufe 5), nicht an einem Server gemessen; welche
Verfahren reale Server ausliefern, ist nicht erhoben. Vom Verfahren unabhängig ist nur die minifizierte Menge,
die der Browser verarbeiten muss.

Versionen: neueste Veröffentlichung je Minor, für die components und theme-default beide erschienen sind
(theme-default fehlt für 4.0.4, 4.1.5 und 4.3.1), dazu die 5.0-Betas ab beta.2. Frühere 5.x-Schnappschüsse
(alpha.0, beta.0, beta.1, 5.1.0-rc.0) wurden einmal gemessen und aus der Matrix genommen — sie spiegeln
Einzelzustände wider, keine Versionslinie; das Ergebnis steht in [ERKENNTNISSE.md](ERKENNTNISSE.md).
Der neueste Stand ist 5.0.0-beta.4 (27.11.2026). Diagramm:
[results/chart.html](results/chart.html).
Warum 5.0.0-beta.4 mehr lädt als 4.0.3: [KERN-VERGLEICH.md](KERN-VERGLEICH.md).

## Nur KoliBri selbst (Integrationsseite)

| KoliBri | geladen (gzip) | minifiziert | Brotli | Anfragen | Badge gezeichnet | Konsolenfehler |
| --- | ---: | ---: | ---: | ---: | --- | ---: |
| 4.0.3 | 151 KB | 831 KB | 130 KB | 17 | ja | 0 |
| 4.1.4 | 979 KB | 6.250 KB | 132 KB | 13 | ja | 0 |
| 4.2.1 | 1.193 KB | 7.632 KB | 137 KB | 14 | ja | 0 |
| 4.3.0 | 1.196 KB | 7.650 KB | 139 KB | 14 | ja | 0 |
| 4.4.0 | 1.830 KB | 13.091 KB | 170 KB | 14 | ja | 0 |
| 4.5.0 | 1.941 KB | 13.500 KB | 198 KB | 30 | ja | 0 |
| 4.6.0 | 213 KB | 1.304 KB | 164 KB | 26 | ja | 0 |
| 4.7.0-rc.0 | 160 KB | 1.171 KB | 114 KB | 26 | ja | 0 |
| 4.7.0-rc.1 | 159 KB | 1.171 KB | 114 KB | 26 | ja | 0 |
| 4.7.0-rc.2 | 159 KB | 1.171 KB | 114 KB | 26 | ja | 0 |
| 4.7.0-rc.3 | 159 KB | 1.171 KB | 114 KB | 26 | ja | 0 |
| 5.0.0-beta.2 | 159 KB | 1.170 KB | 114 KB | 25 | ja | 0 |
| 5.0.0-beta.3 | 159 KB | 1.170 KB | 113 KB | 25 | ja | 0 |
| 5.0.0-beta.4 | 160 KB | 1.171 KB | 114 KB | 25 | ja | 0 |

### Referenzen

Ganze Prüfseiten derselben Vorgabe aus [ERGEBNIS.md](ERGEBNIS.md): Bibliothek mit Laufzeit, Anwendungscode und Gestaltung.
Das ist **eine andere Messgröße** als die Integrationsseite.
- Fink 0.1.1 (KoliBri 5.0.0-beta.3): 681 KB gzip (71 Anfragen)
- React Aria: 158 KB gzip (7 Anfragen)
- Lion: 71 KB gzip (11 Anfragen)

**Befund:** Der Höchststand liegt bei 4.5.0: 1.941 KB gzip, 198 KB Brotli, 13.500 KB minifiziert.
Der neueste Stand 5.0.0-beta.4 (Veröffentlichung Nov. 2026) lädt 160 KB gzip (−92 %), 114 KB Brotli (−42 %), 1.171 KB minifiziert (−91 %).
Die stabile Fassung der Messreihe ist 4.6.0 mit 213 KB gzip (−89 %); 5.0.0-beta.4 ist eine Vorabversion.
Gegenüber 4.0.3: gzip +6 %, Brotli +23 %, minifiziert +41 %.
Woher der Unterschied kommt, zeigt der [Kern-Vergleich](KERN-VERGLEICH.md).

## Verlauf als Diagramm

Diagramm (inline SVG, ohne externe Abhängigkeiten): [results/chart.html](results/chart.html), alle Ergebnisblöcke als
[Dashboard](results/dashboard.html). Dieselben Werte:

```mermaid
xychart-beta
	title "Nur KoliBri selbst geladen, Integrationsseite (KB)"
	x-axis ["4.0.3", "4.1.4", "4.2.1", "4.3.0", "4.4.0", "4.5.0", "4.6.0", "4.7.0-rc.0", "4.7.0-rc.1", "4.7.0-rc.2", "4.7.0-rc.3", "5.0.0-beta.2", "5.0.0-beta.3", "5.0.0-beta.4"]
	y-axis "KB" 0 --> 2000
	line "gzip" [151, 979, 1193, 1196, 1830, 1941, 213, 160, 159, 159, 159, 159, 159, 160]
	line "Brotli" [130, 132, 137, 139, 170, 198, 164, 114, 114, 114, 114, 114, 113, 114]
```

## Anhang: die Fink-Prüfseite im Verlauf

Die Fink-Prüfseite (Tag-Eingabe und Datei-Upload, identischer Code) lässt sich nicht mehr auf älteren Versionen
messen: Im npm-Paket `@fink-ui/components` ist KoliBri eingebündelt und nicht austauschbar. Ihr aktueller Stand
(Fink 0.1.1 auf KoliBri 5.0.0-beta.3) steht in [ERGEBNIS.md](ERGEBNIS.md); die historischen Messungen auf
KoliBri 4.0.3 bis 4.7.0-rc.1 (514 bis 2.350 KB gzip) stehen im Git-Stand dieses Verzeichnisses vom 24.11.2026.
