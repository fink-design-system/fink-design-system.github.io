# DX-Report — wie gut nutzt Fink KoliBri in React, Vue und Angular?

**Stand 01.01.2027 · Fink 0.12.1 · KoliBri 5.1.0-rc.2 · React 19.3.1 · Vue 3.5.47 · Angular 22.3.2 · Report-Version 4.7**

## Das Ergebnis in fünf Sätzen

1. **Fink-Komponenten lassen sich in allen drei Frameworks so binden wie native** — Formulare ohne Rezept: React Hook Form `register`, Vue `v-model` und Angular `ngModel`/`formControl` funktionieren direkt; App-Code für Ereignisse folgt dem Framework-Idiom (`onClick`, `@click`, `(click)`).
2. **Auf der Bewertungsskala des Reports erreichen die Adapter 16–17 von 24 Punkten** (React 17, Vue und Angular 16) — gegen 22 Punkte für hypothetische framework-eigene Komponenten. Der Abstand ist **1,29× (React) bzw. 1,38× (Vue/Angular)**.
3. **Für Fachverfahren hinter einer Anmeldung — der typische Fink-Einsatz — schrumpft der Abstand auf 1,15–1,21×**, weil dort Server-Rendering keine Rolle spielt und Barrierefreiheit doppelt zählt.
4. **Der verbleibende Abstand ist Architektur, nicht Faulheit:** Server-Rendering nur für React, die Grundlast von KoliBri und Theme (≈ 250 KB gzip), Shadow DOM in Unit-Tests und Styling, die `_`-API.
5. **Empfehlung: Adapter behalten.** Framework-eigene Komponenten hießen 291 statt 47 Implementierungen, dreifache A11y-Prüfung und keine KoliBri-Verbesserungen mehr — sie lohnen nur, wenn eine Anwendung Server-Rendering, SEO und ein hartes Ladebudget zugleich braucht.

## Welcher Weg für wen?

| Situation                                             | Empfehlung                                                                                                       |
| ----------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| Neues Projekt in React, Vue, Angular, Next.js, Nuxt … | `npm create @fink-ui/app` mit der passenden Vorlage: Adapter, Theme, Formular und Farbschema fertig eingerichtet |
| Bestehende Anwendung in React, Vue oder Angular       | Adapter plus `@fink-ui/theme-default` (`import '@fink-ui/theme-default/auto'`); Formulare ohne Rezept            |
| Öffentliche Seite mit SEO und Server-Rendering, React | Vorlage `react-router`: Server-Rendering mit Theme, ohne JavaScript gestaltet                                    |
| Öffentliche Seite mit SEO und Server-Rendering, sonst | Nuxt, Next.js und Angular rendern den Fink-Teil im Client; SSR über `@fink-ui/hydrate` selbst verdrahten         |
| Öffentliche Seite mit SEO, SSR und knappem Ladebudget | Fink nur für Inseln im Client oder native Komponenten prüfen                                                     |
| Unit-Tests                                            | Playwright, oder jsdom mit `shadow-dom-testing-library`                                                          |

## Wo die Adapter heute stehen

Zwölf Kriterien, je 2 Punkte („geht wie im Framework üblich") bis 0 („nicht lösbar") — Maximum 24, framework-eigene Komponenten (hypothetisch) erreichen 22:

| Profil                        |  React |    Vue | Angular | Nativ | Abstand zu nativ |
| ----------------------------- | -----: | -----: | ------: | ----: | ---------------- |
| gleich gewichtet (max. 24)    | **17** | **16** |  **16** |    22 | 1,29× / 1,38×    |
| Fachverfahren (max. 26)       |     20 |     20 |      20 |    23 | 1,15×            |
| öffentliches Portal (max. 30) |     21 |     19 |      19 |    27 | 1,35× / 1,42×    |

Formular-Bindung und Typprüfung sind seit Version 0.1.13 behoben (damals die größte Hürde: `register`, `v-model` und `formControl` wirkten nicht und **keine Typprüfung warnte**). Die letzten Punkte gingen an die Doku und den Theme-Wechsel ohne Neumontieren.

## Gewicht und Ladezeit

| Messung (Startseite)              |  React |    Vue | Angular |
| --------------------------------- | -----: | -----: | ------: |
| JS gesamt, gzip                   | 346 KB | 291 KB |  305 KB |
| CSS, gzip                         |   3 KB |   3 KB |    3 KB |
| erster Button bedienbar (Slow 4G) | 4,25 s | 4,00 s |  4,34 s |

- Der **Fink-Anteil** liegt bei ≈ 250 KB gzip, der Rest ist das Framework selbst; jede weitere Komponente kostet nur 4–7 KB gzip (E-B11).
- **Server-Rendering** (React): die Seite kommt fertig gerendert mit Theme und Shadow DOM (47 Shadow Roots, HTML 848 KB), die warme Antwort liegt bei ≈ 0,09 s — ohne JavaScript gestaltet (E-H7).

## Formulare ohne Rezept

Vor Report-Beginn brauchte jede App Rezepte (Controller, Wrapper-Komponenten, eigene Direktiven — 103 Zeilen). Seit 0.1.13 binden die Framework-Bibliotheken direkt:

```tsx
// React: React Hook Form ohne Controller — KoliBri-Feld und eigene Komponente gleich
<FinkInputText _label="Vorname" {...register('firstName')} />
<FinkRating _label="Zufriedenheit" {...register('satisfaction')} />
```

```html
<!-- Vue: v-model an Adapter-Komponenten -->
<FinkInputText v-model="values.firstName" _label="Vorname" />
<!-- Angular: Reactive Forms, nur die Komponente importieren -->
<fink-input-text formControlName="firstName" _label="Vorname"></fink-input-text>
```

Seit 0.12.1 binden die Vorlagen auch Ereignisse nativ statt über das KoliBri-Callback-Objekt `_on` — der Host verhält sich wie das native Element (KoliBri 5.1, ADR-021): `onClick`/`@click`/`(click)`. Die Vorlagen verloren dabei netto 10 Zeilen App-Code (70 gelöscht, 60 neu).

## Was noch offen ist

- **Server-Rendering nur für React** (K7): Vue/Nuxt und Angular rendern den Fink-Teil im Client.
- **Sprachwechsel** der KoliBri-Texte nur per Neuladen (G4).
- **Shadow DOM in jsdom-Unit-Tests** (K8): mit dem Testrezept (`shadow-dom-testing-library`) grün; echtes Browser-Testing bleibt die komfortablere Route.
- **Grundlast** (K9): KoliBri und Theme tragen den größten Teil der ≈ 250 KB — Grenzkosten je Komponente sind klein.
- **`_msg`/`_touched` für eigene Formular-Komponenten**: Fehlerdarstellung noch im App-Code.

## Wie der Report entstanden ist

- **Methode:** Drei Mini-Apps binden die gepackten Pakete wie eine fremde Anwendung aus npm. Gemessen wurde mit Playwright (Chromium), Vitest/jsdom, `tsc`/`vue-tsc`/`ng build --strictTemplates` und per Source-Map-Auswertung der Bundles. „Gemessen" heißt beobachtet, „gefolgert" heißt aus Code oder Framework-Regeln abgeleitet — im Rohdokument ist jede Aussage so markiert.
- **Verlauf:** Der Report ist über elf Fassungen (1–4.7) gewachsen: Hürden gemessen und kreuzverhört (Versionen 1–2), in Bibliothek und Adaptern umgesetzt (3), über 14 Releases nachgemessen (4), Empfehlungen umgesetzt (4.1), Performance-Analyse (4.2), Doku und CI (4.3), die Nachmessungen mit KoliBri 5.1.0-rc.1 und rc.2 (4.4–4.6) und die native Event-Bindung der Vorlagen (4.7).
- **Rohdokument:** Alle Belege (E-…-Messzeilen), die Kreuzverhör-Runden und der komplette Verlauf stehen in `docs/dx-report-frameworks.md` im Repository [component-library](https://github.com/deleonio/component-library/blob/develop/docs/dx-report-frameworks.md) — die Rohdaten der Messreihen in `experiments/dx-adapter/history`.
