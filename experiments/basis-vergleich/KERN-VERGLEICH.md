# Kern-Vergleich: KoliBri 4.0.3 gegen 5.0.0-beta.4

Stand 2026-11-28. Erzeugt mit `pnpm spike:kern`, nicht von Hand bearbeiten.

Frage: Die Integrationsseite lädt auf 5.0.0-beta.4 9,2 KB gzip mehr als auf 4.0.3 (nur Skripte) — woher kommt das?
Beide Seiten (kolibri-core.html: Kern, Default-Theme, ein Badge) mit Source Maps gebaut, jedes geladene
Skript-Byte seiner Quelle zugeordnet. Stylesheets und Schriften sind nicht attribuiert (auf dieser Seite
klein); die Gesamtsummen aus dem Verlauf: 4.0.3 151 KB, 5.0.0-beta.4 160 KB gzip.

## Herkunftsgruppen

| Herkunft | 4.0.3 (gzip) | 5.0.0-beta.4 (gzip) | Differenz |
| --- | ---: | ---: | ---: |
| KoliBri theme | 69 KB | 111 KB | +42 KB |
| other | 2,4 KB | 4,4 KB | +2 KB |
| KoliBri components | 3,2 KB | 3,5 KB | +0,3 KB |
| KoliBri core | 76 KB | 41 KB | −35 KB |
| **Summe Skripte** | **151 KB** | **160 KB** | **+9,2 KB** |

Die gzip-Werte dieser Tabelle sind **Schätzungen**: Je Chunk wird seine gzip-Größe nach dem Anteil an den
minifizierten Bytes auf die Quellen verteilt. Ein Theme, das im selben Chunk neben Code liegt, komprimiert
schlechter als allein — das Theme erscheint deshalb hier größer als in der Tabelle unten, der Kern kleiner.
Belastbar sind die Differenzen zwischen den Versionen, nicht die Absolutwerte der Gruppen.
Die Summen je Version sind gemessen. Unter Brotli sieht der Vergleich anders aus, siehe
[VERLAUF.md](VERLAUF.md).

## Größte Unterschiede je Quelle

Chunk-Namen und -grenzen unterscheiden sich zwischen den Versionen; je Version ist die Zuordnung korrekt,
aber die Einträge sind nicht paarweise identisch — die Gruppentabelle oben ist die verlässliche Sicht.

| Quelle | Herkunft | 4.0.3 (gzip) | 5.0.0-beta.4 (gzip) | Differenz |
| --- | --- | ---: | ---: | ---: |
| markdown-OkxVnUil.js | KoliBri core | 53 KB | – | −53 KB |
| theme-default | KoliBri theme | 69 KB | 111 KB | +42 KB |
| index-CzCYTrwW.js | KoliBri core | – | 8,8 KB | +8,8 KB |
| behavior-yEY-4rzt.js | KoliBri core | – | 8,2 KB | +8,2 KB |
| props-from-config-CHPZYCJd.js | KoliBri core | – | 6,3 KB | +6,3 KB |
| index-DaPYvxfp.js | KoliBri core | 5,2 KB | – | −5,2 KB |
| common-B-m-0Sa1.js | KoliBri core | 4,2 KB | – | −4,2 KB |
| [unmapped] | other | 2,3 KB | 4,4 KB | +2,1 KB |
| component-BuG0QFfZ.js | KoliBri core | – | 1,6 KB | +1,6 KB |
| color-DZ0Ata5E.js | KoliBri core | 1,3 KB | – | −1,3 KB |
| component-CwoMMtVn.js | KoliBri core | – | 1,1 KB | +1,1 KB |
| element-focus-DG0ckc6K.js | KoliBri core | – | 1 KB | +1 KB |
| component-BcdxGQwc.js | KoliBri core | – | 1 KB | +1 KB |
| devtools-DynTXFEP.js | KoliBri core | 1 KB | – | −1 KB |
| devtools-DB5NBtmH.js | KoliBri core | – | 1 KB | +1 KB |
| dev.utils-BlmTiUyR.js | KoliBri core | – | 0,9 KB | +0,9 KB |
| Alert-BgN7dY9a.js | KoliBri core | 0,9 KB | – | −0,9 KB |
| i18n-B0tfVPMa.js | KoliBri core | 0,8 KB | – | −0,8 KB |
| i18n-DBTqDbzU.js | KoliBri core | – | 0,8 KB | +0,8 KB |
| dev.utils-DC4cDFnB.js | KoliBri core | 0,8 KB | – | −0,8 KB |
| element-interaction-DzRhdE9d.js | KoliBri core | – | 0,6 KB | +0,6 KB |
| Span-8IeR7CmV.js | KoliBri core | 0,6 KB | – | −0,6 KB |
| icons-C3vHAMd1.js | KoliBri core | 0,6 KB | – | −0,6 KB |
| resolve-props-Cgzx2dmt.js | KoliBri core | – | 0,6 KB | +0,6 KB |

## theme-default je Version (statisch, aus dem Paket)

| | 4.0.3 | 5.0.0-beta.4 |
| --- | ---: | ---: |
| Stile (Schlüssel GLOBAL und je Komponente) | 44 | 47 |
| Icon-CSS liegt einmal im Stil von | KOL-ICON | GLOBAL |
| CSS gesamt | 513 KB | 917 KB |
| davon Icon-CSS | 136 KB (27 %) | 167 KB (18 %) |
| davon Kommentare | 1,6 KB (0 %) | 139 KB (15 %) |
| Gestaltung ohne Icons und Kommentare | 375 KB (73 %) | 611 KB (67 %) |
| Theme-CSS, gzip (ganzer Paket-Text) | 38 KB | 79 KB |
| davon Kommentare, gzip | 0,4 KB (1 %) | 23 KB (29 %) |

In 5.0.0-beta.4 zusätzlich gestaltet: KOL-METER, KOL-MODAL, KOL-QUOTE, KOL-VERSION. In 4.0.3, aber nicht mehr in 5.0.0-beta.4: KOL-ICON.

**Gestaltung ohne Icons und Kommentare, nur die 43 gemeinsamen Stile:** 371 KB → 609 KB
(Faktor 1.6). Die größten Zuwächse:

| Stil | 4.0.3 | 5.0.0-beta.4 | Differenz | Faktor |
| --- | ---: | ---: | ---: | ---: |
| KOL-INPUT-CHECKBOX | 19 KB | 44 KB | +25 KB | 2.3 |
| KOL-TABLE-STATELESS | 37 KB | 57 KB | +21 KB | 1.6 |
| KOL-TABLE-STATEFUL | 37 KB | 57 KB | +20 KB | 1.6 |
| KOL-INPUT-RADIO | 9,4 KB | 26 KB | +16 KB | 2.7 |
| KOL-PAGINATION | 15 KB | 27 KB | +12 KB | 1.8 |
| KOL-SELECT | 13 KB | 24 KB | +11 KB | 1.9 |
| KOL-INPUT-FILE | 17 KB | 27 KB | +11 KB | 1.7 |
| KOL-INPUT-RANGE | 11 KB | 21 KB | +10 KB | 1.9 |
| KOL-INPUT-NUMBER | 12 KB | 22 KB | +9,5 KB | 1.8 |
| KOL-TEXTAREA | 13 KB | 22 KB | +9,4 KB | 1.8 |
| KOL-INPUT-EMAIL | 12 KB | 21 KB | +9,4 KB | 1.8 |
| KOL-INPUT-PASSWORD | 12 KB | 21 KB | +9,4 KB | 1.8 |

Die übrigen 31 gemeinsamen Stile zusammen: 165 KB → 238 KB.

## npm-Metadaten

| Paket | Version | Tarball entpackt | Dependencies |
| --- | --- | ---: | --- |
| @public-ui/components | 4.0.3 | 16.449 KB | @floating-ui/dom, color-convert, color-rgba, lodash-es, markdown-it, rgba-convert, typed-bem, wcag-contrast |
| @public-ui/components | 5.0.0-beta.4 | 10.053 KB | @floating-ui/dom, color-convert, color-rgba, lodash-es, rgba-convert, typed-bem, wcag-contrast |
| @public-ui/theme-default | 4.0.3 | 3.042 KB | – |
| @public-ui/theme-default | 5.0.0-beta.4 | 2.646 KB | – |
