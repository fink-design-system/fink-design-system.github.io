# KoliBri-Verlauf 4.0.3 bis 5.1.0-rc.2: Einbindungsgröße

Stand 2026-12-31. Erzeugt mit `pnpm spike:verlauf`, nicht von Hand bearbeiten.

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
Der neueste Stand ist 5.1.0-rc.2 (31.12.2026). Diagramm:
[results/chart.html](results/chart.html).
Warum 5.1.0-rc.2 mehr lädt als 4.0.3: [KERN-VERGLEICH.md](KERN-VERGLEICH.md).

## Nur KoliBri selbst (Integrationsseite)

| KoliBri | geladen (gzip) | minifiziert | Brotli | Anfragen | Badge gezeichnet | Konsolenfehler |
| --- | ---: | ---: | ---: | ---: | --- | ---: |
| 4.0.3 | 147 KB | 826 KB | 126 KB | 17 | ja | 0 |
| 4.1.4 | 977 KB | 6.247 KB | 129 KB | 13 | ja | 0 |
| 4.2.1 | 1.190 KB | 7.628 KB | 134 KB | 14 | ja | 0 |
| 4.3.0 | 1.193 KB | 7.645 KB | 136 KB | 14 | ja | 0 |
| 4.4.0 | 1.826 KB | 13.087 KB | 167 KB | 14 | ja | 0 |
| 4.5.0 | 1.937 KB | 13.494 KB | 195 KB | 30 | ja | 0 |
| 4.6.0 | 210 KB | 1.297 KB | 160 KB | 26 | ja | 0 |
| 4.7.0 | 128 KB | 893 KB | 103 KB | 26 | ja | 0 |
| 4.7.0-rc.0 | 157 KB | 1.167 KB | 112 KB | 26 | ja | 0 |
| 4.7.0-rc.1 | 157 KB | 1.167 KB | 112 KB | 26 | ja | 0 |
| 4.7.0-rc.2 | 157 KB | 1.167 KB | 112 KB | 26 | ja | 0 |
| 4.7.0-rc.3 | 157 KB | 1.167 KB | 112 KB | 26 | ja | 0 |
| 4.8.0 | 128 KB | 894 KB | 103 KB | 26 | ja | 0 |
| 5.0.0 | 124 KB | 883 KB | 100 KB | 26 | ja | 0 |
| 5.0.0-beta.2 | 157 KB | 1.165 KB | 111 KB | 25 | ja | 0 |
| 5.0.0-beta.3 | 157 KB | 1.166 KB | 111 KB | 25 | ja | 0 |
| 5.0.0-beta.4 | 157 KB | 1.166 KB | 111 KB | 25 | ja | 0 |
| 5.0.0-beta.5 | 150 KB | 1.150 KB | 108 KB | 26 | ja | 0 |
| 5.0.0-beta.6 | 150 KB | 1.150 KB | 108 KB | 26 | ja | 0 |
| 5.0.0-beta.7 | 121 KB | 876 KB | 99 KB | 26 | ja | 0 |
| 5.0.0-beta.8 | 122 KB | 880 KB | 100 KB | 26 | ja | 0 |
| 5.0.0-rc.0 | 124 KB | 882 KB | 100 KB | 26 | ja | 0 |
| 5.1.0-rc.1 | 119 KB | 857 KB | 99 KB | 26 | ja | 0 |
| 5.1.0-rc.2 | 120 KB | 862 KB | 100 KB | 25 | ja | 0 |

### Referenzen

Ganze Prüfseiten derselben Vorgabe aus [ERGEBNIS.md](ERGEBNIS.md): Bibliothek mit Laufzeit, Anwendungscode und Gestaltung.
Das ist **eine andere Messgröße** als die Integrationsseite.
- Fink 0.1.1 (KoliBri 5.0.0-beta.3): 325 KB gzip (81 Anfragen)
- React Aria: 163 KB gzip (8 Anfragen)
- Lion: 66 KB gzip (11 Anfragen)

**Befund:** Der Höchststand liegt bei 4.5.0: 1.937 KB gzip, 195 KB Brotli, 13.494 KB minifiziert.
Der neueste Stand 5.1.0-rc.2 (Veröffentlichung Dez. 2026) lädt 120 KB gzip (−94 %), 100 KB Brotli (−49 %), 862 KB minifiziert (−94 %).
Die stabile Fassung der Messreihe ist 5.0.0 mit 124 KB gzip (−94 %); 5.1.0-rc.2 ist eine Vorabversion.
Gegenüber 4.0.3: gzip −18 %, Brotli −21 %, minifiziert +4 %.
Woher der Unterschied kommt, zeigt der [Kern-Vergleich](KERN-VERGLEICH.md).

## Verlauf als Diagramm

Diagramm (inline SVG, ohne externe Abhängigkeiten): [results/chart.html](results/chart.html), alle Ergebnisblöcke als
[Dashboard](results/dashboard.html). Dieselben Werte:

```mermaid
xychart-beta
	title "Nur KoliBri selbst geladen, Integrationsseite (KB)"
	x-axis ["4.0.3", "4.1.4", "4.2.1", "4.3.0", "4.4.0", "4.5.0", "4.6.0", "4.7.0", "4.7.0-rc.0", "4.7.0-rc.1", "4.7.0-rc.2", "4.7.0-rc.3", "4.8.0", "5.0.0", "5.0.0-beta.2", "5.0.0-beta.3", "5.0.0-beta.4", "5.0.0-beta.5", "5.0.0-beta.6", "5.0.0-beta.7", "5.0.0-beta.8", "5.0.0-rc.0", "5.1.0-rc.1", "5.1.0-rc.2"]
	y-axis "KB" 0 --> 2000
	line "gzip" [147, 977, 1190, 1193, 1826, 1937, 210, 128, 157, 157, 157, 157, 128, 124, 157, 157, 157, 150, 150, 121, 122, 124, 119, 120]
	line "Brotli" [126, 129, 134, 136, 167, 195, 160, 103, 112, 112, 112, 112, 103, 100, 111, 111, 111, 108, 108, 99, 100, 100, 99, 100]
```

## Anhang: die Fink-Prüfseite im Verlauf

Die Fink-Prüfseite (Tag-Eingabe und Datei-Upload, identischer Code) lässt sich nicht mehr auf älteren Versionen
messen: Im npm-Paket `@fink-ui/components` ist KoliBri eingebündelt und nicht austauschbar. Ihr aktueller Stand
(Fink 0.1.1 auf KoliBri 5.0.0-beta.3) steht in [ERGEBNIS.md](ERGEBNIS.md); die historischen Messungen auf
KoliBri 4.0.3 bis 4.7.0-rc.1 (514 bis 2.350 KB gzip) stehen im Git-Stand dieses Verzeichnisses vom 24.11.2026.
