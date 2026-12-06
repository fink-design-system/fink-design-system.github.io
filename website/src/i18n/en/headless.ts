/** Englische Texte der Headless-Vergleich-Unterseite der KoliBri-Nachnutzung. */
export const headless: Record<string, string> = {
	'292': '292',
	'Headless-Vergleich': 'Headless comparison',
	Stichprobe: 'Sample',
	'5 Komponenten × 5 Basen': '5 components × 5 bases',
	'Stabil bestanden': 'Passed stably',
	von: 'of',
	Messstand: 'Measurement date',
	'Das Experiment': 'The experiment',
	'Die Frage dahinter: Das gängige Modell „Headless-Bibliothek für Verhalten, eigenes CSS für Gestaltung“ gilt als der schnellere Weg. Für ein Designsystem der Verwaltung mit 97 Komponenten, mehreren Frameworks und BITV-Pflicht stimmt das vielleicht nicht. Fünf Komponenten aus fünf interaktiven Arten wurden deshalb je Basis als Baustein mit Eigenschaften neu gebaut:':
		'The question behind it: the common model of a headless library for behaviour and your own CSS for styling is considered the faster route. For a public-sector design system with 97 components, several frameworks and BITV obligations that may not hold. Five components from five interactive kinds were therefore rebuilt per base as building blocks with properties:',
	' — Pflichtfeld mit Hinweis, Fehlermeldung und Ereignissen (Art: einfache Bedien- und Formularelemente).':
		' — required field with hint, error message and events (kind: simple controls and form elements).',
	' — modaler Dialog mit Fokusfalle, Escape und Zurücksetzen des Fokus (Art: Überlagerungen).':
		' — modal dialog with focus trap, Escape and focus restoration (kind: overlays).',
	' — Reiter mit Pfeiltasten-Führung und deaktiviertem Eintrag (Art: Navigation und Aufklapp-Struktur).':
		' — tabs with arrow-key navigation and a disabled entry (kind: navigation and disclosure structure).',
	' — sortierbare Tabelle mit drei Sortierzuständen (Art: Datensammlungen und Tabellen).':
		' — sortable table with three sort states (kind: data collections and tables).',
	' — Monatskalender mit Markierungen, gesperrten Tagen und Grenzen (Art: Datumswahl).':
		' — month calendar with markers, blocked days and bounds (kind: date picking).',
	'Die Spielregeln: Die Vorgabe ist das Verhalten der Fink-Komponente. Alle Nachbauten übernehmen dieselben deutschen Texte und dieselbe Tastaturbedienung und stehen in den Fink-Tokens. Gezählt wird der Baustein (Logik, Gestaltung, interne Bedienwörter), nicht die anwendende Seite; der Code wird erst nach einheitlicher Formatierung gezählt, und der Fink-Code am selben Tag wie die geladenen Pakete (0.1.1).':
		'The rules: the specification is the behaviour of the Fink component. All rebuilds take the same German texts and the same keyboard behaviour and are styled with the Fink tokens. The counted unit is the building block (logic, styling, internal wording), not the consuming page; code is counted only after uniform formatting, and the Fink code at the same tag as the loaded packages (0.1.1).',
	'Geprüft wird je Komponente derselbe Satz von Verhaltensprüfungen — Aufbau, Tastatur, Auswahl und Meldungen — plus vier allgemeine Prüfungen: axe-core (WCAG 2.2 AA, EN 301 549, Best Practices), deutsche Texte, Reflow bei 320 Pixeln und keine Konsolenfehler. Die Prüfungen laufen dreimal ohne Wiederholungen; „bestanden“ heißt dreimal bestanden, sonst steht die Prüfung als schwankend oder fehlgeschlagen im Protokoll. Ausnahmen tragen einen Grund: „Baustein fehlt“ (die Basis hat nichts dafür), „Prüfstandsgrenze“ (der Prüfstand kann es nicht messen) oder „Abweichung“ (der Nachbau erfüllt die Vorgabe nicht; die Prüfung läuft und muss scheitern).':
		'Each component is checked by the same set of behaviour checks — structure, keyboard, selection and messages — plus four general checks: axe-core (WCAG 2.2 AA, EN 301 549, best practices), German texts, reflow at 320 pixels and no console errors. The checks run three times without retries; “passed” means passed three times, otherwise the check is listed as fluctuating or failed in the protocol. Exceptions carry a reason: “building block missing” (the base has nothing for it), “test-rig limit” (the rig cannot measure it) or “deviation” (the rebuild does not meet the specification; the check runs and is expected to fail).',
	'Was wäre, wenn Fink mit alternativen Headless-Bibliotheken umgesetzt worden wäre?': 'What if Fink had been built with alternative headless libraries?',
	'Genau das misst der Rest dieser Seite: Jede Spalte ist Fink auf dieser Basis — die KoliBri-Spalte ist die Realität (Fink 0.1.1), die anderen vier Spalten sind die Nachbauten mit denselben fünf Komponenten, derselben Vorgabe und denselben Prüfungen.':
		'That is exactly what the rest of this page measures: every column is Fink on that base — the KoliBri column is reality (Fink 0.1.1), the other four columns are the rebuilds with the same five components, the same specification and the same checks.',
	'Die Basen im Vergleich': 'The bases compared',
	'Fünf Basen, dieselbe Aufgabe: das Verhalten von fünf Fink-Komponenten als Baustein mit Eigenschaften bereitstellen. Diese Tabelle zeigt, was jede Basis schon liefert, bevor der erste Baustein gebaut wird — die Messabschnitte darunter zeigen, was der Bau dann kostet.':
		'Five bases, the same task: provide the behaviour of five Fink components as building blocks with properties. This table shows what each base already ships before the first block is built — the measurement sections below show what building then costs.',
	'Mitgebracht von der Basis': 'Shipped by the base',
	'Version (Messstand)': 'Version (measurement date)',
	'Verhalten und Logik': 'Behaviour and logic',
	'Semantik und Verhalten in 50 von 97 Bausteinen, darunter die sortierbare Tabelle':
		'semantics and behaviour in 50 of 97 building blocks, including the sortable table',
	'tief, zum Beispiel Datum mit Zeitzonen, Tabelle, Drag & Drop': 'deep, for example dates with time zones, tables, drag & drop',
	'Gestaltung, Layout, Hochkontrastmodus': 'Styling, layout, high-contrast mode',
	'Theme mit komplettem Layout, Hochkontrastmodus in jeder Komponente': 'theme with complete layout, high-contrast mode in every component',
	'nichts — das Design System baut und prüft es selbst': 'nothing — the design system builds and tests it itself',
	'Anzeige-Bausteine (Alert, Badge, Card und 12 weitere)': 'Display blocks (alert, badge, card and 12 more)',
	keine: 'none',
	Übersetzungen: 'Translations',
	'integriert, erweiterbar': 'built in, extensible',
	'über 30 Sprachen': 'more than 30 languages',
	'nicht enthalten': 'not included',
	Frameworks: 'Frameworks',
	'Angular, Vue, React, reines HTML (Web Components)': 'Angular, Vue, React, plain HTML (web components)',
	React: 'React',
	'Angular, Vue, React, reines HTML (Web Components, Lit)': 'Angular, Vue, React, plain HTML (web components, Lit)',
	groß: 'large',
	'Stärken und Schwächen von KoliBri': 'Strengths and weaknesses of KoliBri',
	'Das spricht für KoliBri': 'What speaks for KoliBri',
	'Tiefenblick: vier Features auf allen Basen': 'Closer look: four features on all bases',
	'Datumswahl mit Markierungen, gesperrten Wochenenden und Grenzen': 'Date picking with markers, blocked weekends and bounds',
	'KoliBri: liefert nichts; Fink baute die Monatsansicht komplett selbst (314 Zeilen) — der größte eigene Baustein der Stichprobe.':
		'KoliBri: ships nothing; Fink built the month view entirely itself (314 lines) — the largest own block in the sample.',
	'React Aria: Logik fertig (Fokusführung, Sprachen, Grenzen). Hürden: Tastatur-Handler am Raster werden gefiltert — Pos1 und Ende mussten außerhalb abgefangen werden; Beschreibungen an Zellen ebenfalls, die Markierungserklärung braucht einen Umweg. 205 Zeilen.':
		'React Aria: logic ready-made (focus navigation, languages, bounds). Hurdles: keyboard handlers on the grid are filtered — Home and End had to be intercepted outside; descriptions on cells too, the marker explanation needs a detour. 205 lines.',
	'Lion: Kalender fertig inklusive deutscher Texte. Hürden: alles, was lion-calendar nicht vorsieht — Markierungen, Auswahl am Gitter, volle Tagesnamen — erfordert Nachbearbeitung im Schatten-DOM nach jedem Rendern. 195 Zeilen.':
		'Lion: calendar ready-made including German texts. Hurdles: everything lion-calendar does not anticipate — markers, selection on the grid, full day names — requires post-processing in the shadow DOM after every render. 195 lines.',
	'Ark UI: Kalender fast fertig. Hürden: Kalenderdaten statt JavaScript-Datum (ohne die stürzt die Komponente ab), der Inhaltsbereich trägt die application-Rolle und braucht das Content-Element für die Fokusfalle, der Dokument-Fokus muss nach Pos1 und Ende manuell gesetzt werden. 228 Zeilen.':
		'Ark UI: calendar nearly ready-made. Hurdles: calendar dates instead of JavaScript dates (without them the component crashes), the content area carries the application role and needs the content element for the focus trap, the document focus must be set manually after Home and End. 228 lines.',
	'Modaler Dialog mit Fokusfalle und Escape': 'Modal dialog with focus trap and Escape',
	'KoliBri: fertig; der Baustein kommt mit 0 eigenen Zeilen aus.': 'KoliBri: finished; the block comes with 0 own lines.',
	'React Aria: Fokusführung fertig; der mitgelieferte Auslöser passte nicht in die Prüfseite und wurde umgangen. 37 Zeilen.':
		'React Aria: focus management ready-made; the shipped trigger did not fit the sample page and was bypassed. 37 lines.',
	'Ark UI: die Fokusfalle greift erst mit dem Content-Element; ohne es verliert der Dialog den Fokus nach draußen. 46 Zeilen.':
		'Ark UI: the focus trap only engages with the content element; without it the dialog loses focus to the outside. 46 lines.',
	'Base UI: Portal, Viewport und Backdrop sind selbst zu kombinieren — ohne sie fehlt die Positionierung. 48 Zeilen.':
		'Base UI: portal, viewport and backdrop must be combined yourself — without them the positioning is missing. 48 lines.',
	'Sortierbare Tabelle mit drei Sortierzuständen': 'Sortable table with three sort states',
	'Lion: keine Tabelle — kompletter Eigenbau mit aria-sort und Sortier-Ereignis. 131 Zeilen.':
		'Lion: no table — complete self-build with aria-sort and a sort event. 131 lines.',
	'Ark UI: keine Tabelle — Eigenbau. 132 Zeilen.': 'Ark UI: no table — self-build. 132 lines.',
	'Pflichtfeld mit Fehlermeldung als Alert': 'Required field with error message as an alert',
	'Lion: Validierung fertig; die Verkettung läuft über die eigene API (addToAriaDescribedBy), die Meldung liegt im Licht-DOM. 88 Zeilen.':
		'Lion: validation ready-made; the association runs through its own API (addToAriaDescribedBy), the message lives in the light DOM. 88 lines.',
	'Ark UI: Field.ErrorText muss explizit die alert-Rolle bekommen. 78 Zeilen.': 'Ark UI: Field.ErrorText must be given the alert role explicitly. 78 lines.',
	'Base UI: Description wird automatisch verknüpft, die Fehlermeldung über match — hier ist die Integration am glattesten. 78 Zeilen.':
		'Base UI: Description is associated automatically, the error via match — the smoothest integration here. 78 lines.',
	'Das spricht gegen KoliBri': 'What speaks against KoliBri',
	'Die Prüfstände selber ansehen': 'See the test pages yourself',
	'Starten (im Experiment-Ordner):': 'To start (in the experiment folder):',
	'Danach stehen die Seiten unter http://localhost:4319 bereit (zum Beispiel /stichprobe/alle-fink.html).':
		'The pages are then served at http://localhost:4319 (for example /stichprobe/alle-fink.html).',
	'Aufwand: eigener Code je Baustein': 'Effort: own code per building block',
	Komponente: 'Component',
	'React Aria': 'React Aria',
	Lion: 'Lion',
	'Ark UI': 'Ark UI',
	'Base UI': 'Base UI',
	Pflichtfeld: 'Required field',
	'Modaler Dialog': 'Modal dialog',
	Tabs: 'Tabs',
	'Sortierbare Tabelle': 'Sortable table',
	Monatskalender: 'Month calendar',
	'Tag-Eingabe und Datei-Upload (zusammen)': 'Tag input and file upload (together)',
	'Tag-Eingabe und Datei-Upload': 'Tag input and file upload',
	'Die Seite der KoliBri-Variante zeigt die Fink-Komponenten, deshalb heißen die Dateien alle-fink.html und stichprobe/<komponente>-fink.html.':
		'The page of the KoliBri variant shows the Fink components, which is why the files are named alle-fink.html and stichprobe/<component>-fink.html.',
	'Prüfungen (drei Läufe ohne Wiederholungen)': 'Checks (three runs without retries)',
	'bestanden (3/3)': 'passed (3/3)',
	Abweichung: 'Deviation',
	schwankend: 'fluctuating',
	fehlgeschlagen: 'failed',
	'Baustein fehlt': 'Block missing',
	Prüfstandsgrenze: 'Test-rig limit',
	'Base UI liefert keinen Kalender: Die 14 Kalender-Prüfungen laufen für diese Basis nicht (Baustein fehlt), sie zählen weder als bestanden noch als Fehler.':
		'Base UI ships no calendar: the 14 calendar checks do not run for this base (block missing); they count neither as passed nor as failures.',
	'Was die Prüfungen zur Barrierefreiheit bedeuten': 'What the accessibility checks mean',
	'Startbefehl für die Prüfstände (horizontal scrollbar)': 'Command to start the test rigs (horizontally scrollable)',
	'Gemessen wird gegen eine Kette von Regelwerken: WCAG 2.2 AA ist der internationale Standard des W3C; EN 301 549 ist die europäische Norm für digitale Barrierefreiheit und übernimmt die WCAG-Kriterien; die BITV 2.0 macht sie für öffentliche Stellen in Deutschland verbindlich. Der Prüfstand folgt der Kette auf der Technikebene und prüft gegen die A- und AA-Kriterien von WCAG 2.0 und 2.1, die AA-Kriterien von WCAG 2.2, gegen EN 301 549 und die axe-Best-Practices (Tags: wcag2a, wcag2aa, wcag21a, wcag21aa, wcag22aa, EN-301-549, best-practice). Die Verhaltensprüfungen verlangen dazu Rollen, verknüpfte Beschriftungen und Fehlermeldungen am fertigen Baustein.':
		'Measurement follows a chain of standards: WCAG 2.2 AA is the international W3C standard; EN 301 549 is the European standard for digital accessibility and adopts the WCAG criteria; BITV 2.0 makes them binding for public bodies in Germany. The test rig follows that chain on the technical level and checks the A and AA criteria of WCAG 2.0 and 2.1, the AA criteria of WCAG 2.2, EN 301 549 and the axe best practices (tags: wcag2a, wcag2aa, wcag21a, wcag21aa, wcag22aa, EN-301-549, best-practice). The behaviour checks additionally require roles, linked labels and error messages on the finished building block.',
	'axe-core liest den gerenderten DOM und prüft ihn in allen relevanten Zuständen: geladen, nach der Interaktion, mit angezeigter Fehlermeldung. Regeln, die axe nicht abschließend beurteilen kann, zählen nicht als Fund; sie stehen als Hinweis im Protokoll.':
		'axe-core reads the rendered DOM and checks it in every relevant state: loaded, after interaction, with the error message shown. Rules axe cannot judge conclusively do not count as findings; they are recorded as hints in the log.',
	'Die Tastatur-Prüfungen bedienen jeden Baustein mit echten Tastenbefehlen: Tab, Pfeiltasten, Enter, Escape, Pos1 und Ende, Bild auf und Bild ab. So ist belegt, dass der Baustein ohne Maus funktioniert.':
		'The keyboard checks operate every building block with real key presses: Tab, arrow keys, Enter, Escape, Home and End, Page Up and Page Down. This proves the block works without a mouse.',
	'Die Fokus-Prüfung schaltet erzwungene Farben ein, den Modus, den Windows als Kontrastmodus anbietet, und vergleicht Bildschirmausschnitte. Sie belegt, dass eine Fokusanzeige erscheint; wie kontrastreich sie ausfällt, sagt sie nicht.':
		'The focus check turns on forced colours, the mode Windows offers as high-contrast, and compares screenshot crops. It proves that a focus indicator appears; it does not say how contrasty it is.',
	'Der Reflow prüft bei 320 Pixeln Fensterbreite, dass nichts seitlich scrollt (WCAG 1.4.10).':
		'The reflow check verifies at 320 pixels of window width that nothing scrolls sideways (WCAG 1.4.10).',
	'Was „bestanden“ nicht beweist:': 'What “passed” does not prove:',
	'Auslieferung: was die Seite lädt': 'Delivery: what the page loads',
	Seite: 'Page',
	Schriften: 'fonts',
	'Alle fünf': 'All five',
	'Hochrechnung auf die Gesamtbibliothek (97 Komponenten)': 'Extrapolation to the whole library (97 components)',
	Komponenten: 'Components',
	'KoliBri (echt gezählt)': 'KoliBri (actually counted)',
	'Zusammengesetzte Eingaben (10)': 'Composite inputs (10)',
	'Datumswahl (2)': 'Date picking (2)',
	'Vorgängermessung: zwei Kompositionen, drei Basen (November 2026)': 'Earlier measurement: two compositions, three bases (November 2026)',
	'Der erste Stand des Vergleichs: Tag-Eingabe und Datei-Upload auf KoliBri, React Aria und Lion, damals noch mit der anwendenden Seite im Zählwert. Er bleibt dokumentiert, wird aber nicht weitergeführt — der jetzige Prüfstand zählt nur noch den Baustein.':
		'The first state of the comparison: tag input and file upload on KoliBri, React Aria and Lion, at that time still counting the consuming page. It remains documented but is not continued — the current test rig counts the building block only.',
	Aufwand: 'Effort',
	KoliBri: 'KoliBri',
	'Prüfungen bestanden (von 17)': 'Checks passed (of 17)',
	'16, eine nicht simulierbar': '16, one not simulatable',
	'Eigener Code (Zeilen)': 'Own code (lines)',
	'davon Gestaltung (CSS)': 'of which styling (CSS)',
	'Hochkontrastmodus (Zeilen CSS)': 'High-contrast mode (lines of CSS)',
	'in KoliBri enthalten': 'included in KoliBri',
	'Warum nur Lion 17 von 17 ausführt: Die beiden Lücken treffen je eine andere Variante — die native Vorschlagsliste (datalist) geht im headless Chromium nicht auf, und die Dropzone von React Aria prüft dataTransfer.effectAllowed, das bei synthetischen Ereignissen immer „none“ ist. Die 17 von 17 sind eine Feststellung zum Prüfstand, keine bessere Funktionalität.':
		'Why only Lion runs 17 of 17: the two gaps hit a different variant each — the native suggestion list (datalist) does not open in headless Chromium, and the React Aria drop zone checks dataTransfer.effectAllowed, which is always “none” on synthetic events. The 17 of 17 are a statement about the test rig, not better functionality.',
	'Headless verlagert Arbeit ins eigene CSS: 50 bis 94 Zeilen Gestaltung mehr als KoliBri, dazu der Hochkontrastmodus (23 und 36 Zeilen), den KoliBri in jeder Komponente mitbringt.':
		'Headless moves work into your own CSS: 50 to 94 lines of styling more than KoliBri, plus the high-contrast mode (23 and 36 lines) that KoliBri ships in every component.',
	'Die ganze Seite damals, gzip je Antwort': 'The whole page back then, gzip per response',
	'Bibliothek gegen Bibliothek': 'Library against library',
	Anteil: 'Share',
	'KoliBri 4.6': 'KoliBri 4.6',
	'KoliBri 4.7.0-rc.1': 'KoliBri 4.7.0-rc.1',
	'Eigener Code': 'Own code',
	'Basis-CSS (Layout, Hochkontrast)': 'Base CSS (layout, high contrast)',
	Abhängigkeiten: 'Dependencies',
	Laufzeit: 'Runtime',
	Summe: 'Total',
	'KoliBris eigener Code ist etwa so groß wie Lions Bibliothek und halb so groß wie React Aria. Mit 4.7 liegt KoliBri insgesamt zwischen beiden. Der Abstand zu Lion ist das Basis-CSS, das Lion nicht mitliefert, und die größere Laufzeit von Stencil.':
		'The own code of KoliBri is about the size of the Lion library and half the size of React Aria. With 4.7, KoliBri as a whole sits between the two. The gap to Lion is the base CSS that Lion does not ship and the larger Stencil runtime.',
	Empfehlung: 'Recommendation',
	'Das verbreitete Kostenmodell, Headless spare je Baustein 15 bis 60 % gegenüber dem Eigenbau, ließ sich in der Stichprobe nicht bestätigen: Bei vier von fünf Bausteinen liegt der Nachbau-Aufwand auf Fink-Niveau oder darüber. Beträge aus solchen Modellen sind Obergrenzen, keine belegten Ersparnisse.':
		'The widespread cost model, headless saving 15 to 60 % per building block compared to building it yourself, could not be confirmed in the sample: for four of the five blocks the rebuild effort sits at or above the Fink level. Figures from such models are upper bounds, not proven savings.',
	'Grenzen des Experiments': 'Limits of the experiment',
	'Fünf von 97 Fink-Komponenten, je Art einer. Komplexe Nachbarn wie Baum, Combobox oder Datumsfeld mit Eingabe vertreten ihre Art noch dünn.':
		'Five of 97 Fink components, one per kind. Complex neighbours such as tree, combobox or date input represent their kind thinly.',
	'Der Vergleich misst vier Headless-Basen; Radix, Reka UI, Ariakit, Headless UI und Angular CDK sind als Kandidaten geprüft, aber nicht gemessen.':
		'The comparison measures four headless bases; Radix, Reka UI, Ariakit, Headless UI and Angular CDK were examined as candidates but not measured.',
	'Aufwand nur als Codezeilen, nicht als Arbeitszeit. Alle Varianten sind KI-gestützt entstanden, die Nachbauten mit Fink als Vorlage.':
		'Effort measured only in lines of code, not working time. All variants were created with AI assistance, the rebuilds using Fink as the template.',
	'Nur Chromium; keine Prüfung von Hand mit Screenreadern.': 'Chromium only; no manual testing with screen readers.',
	'Pflege, Updates und BITV-Prüfungen über Jahre sind nicht erfasst.': 'Maintenance, updates and BITV audits over years are not covered.',
	', Fink-Quellen am Tag': ', Fink sources at tag',
	'Anbieterdaten: Design-System-Landschaft europäischer Peers (docs/design-system-landschaft.md), Stand 20.11.2026.':
		'Provider data: landscape of European peer design systems (docs/design-system-landschaft.md), as of 20 Nov 2026.',
	Art: 'Kind',
	'Das Wichtigste zuerst': 'What matters first',
	'Schritt 1 · Aufwand: eigener Code je Baustein': 'Step 1 · Effort: own code per building block',
	'Schritt 2 · Prüfungen (drei Läufe ohne Wiederholungen)': 'Step 2 · Checks (three runs without retries)',
	'Schritt 3 · Auslieferung: was die Seite lädt': 'Step 3 · Delivery: what the page loads',
	'Schritt 4 · Hochrechnung auf die Gesamtbibliothek (97 Komponenten)': 'Step 4 · Extrapolation to the whole library (97 components)',
	'Schritt 7 · Tiefenblick: vier Features auf allen Basen': 'Step 7 · Closer look: four features on all bases',
	Gesamtfazit: 'Overall verdict',
	'(Tabelle)': '(table)',
	Basis: 'Base',
	und: 'and',
	'Brauchen die anderen weniger Code als der KoliBri-Weg?': 'Do the others need less code than the KoliBri path?',
	'Nur die Summenzeile sieht so aus, und sie ist eine Untergrenze: Ark UI und Base UI wirken niedrig, weil die größten Arten offen sind. Fair vergleichbar sind nur die Arten, die jede Basis belegt hat — und dort liegt jede Headless-Basis über dem KoliBri-Weg:':
		'Only the totals row looks that way, and it is a lower bound: Ark UI and Base UI look low because the largest kinds are open. Fairly comparable are only the kinds every base covers — and there, every headless base sits above the KoliBri path:',
	'Zeilen auf denselben': 'lines on the same',
	'Komponenten — der KoliBri-Weg': 'components — the KoliBri path',
	'Der einzige direkt gemessene Fall mit weniger Code auf einer alternativen Basis ist der Kalender:':
		'The only directly measured case with less code on an alternative base is the calendar:',
	'Zeilen auf React Aria, Lion und Ark UI gegen': 'lines on React Aria, Lion and Ark UI against',
	'auf KoliBri, weil diese Basen die Kalender-Logik mitliefern. Bei den anderen vier Bausteinen liefert KoliBri den Baustein selbst; der alternative Weg kostet dort':
		'on KoliBri, because those bases ship the calendar logic. For the other four blocks KoliBri ships the block itself; the alternative path costs',
	bis: 'to',
	'Zeilen, wo der KoliBri-Weg bei 0 liegt.': 'lines where the KoliBri path sits at 0.',
	'Einfache Bedien- und Formularelemente': 'Simple controls and form elements',
	'Zusammengesetzte Eingaben': 'Composite inputs',
	Überlagerungen: 'Overlays',
	'Navigation und Aufklapp-Struktur': 'Navigation and disclosure structure',
	'Datensammlungen und Tabellen': 'Data collections and tables',
	Datumswahl: 'Date picking',
	'Anzeige, Status und Layout': 'Display, status and layout',
	' Offen heißt vor allem: Gestaltete Anzeige-, Status- und Layout-Bausteine (37 Komponenten) liefert keine Headless-Basis — Alert, Badge, Card & Co. müssten dort selbst gebaut werden; für einige der 15 übernommenen (Meter, Fortschritt, Avatar, Toolbar) gibt es ungestaltetes Verhalten.':
		' Open mainly means: no headless base supplies styled display, status and layout building blocks (37 components) — Alert, Badge, Card and the like would have to be built there; for some of the 15 adopted ones (meter, progress, avatar, toolbar) unstyled behaviour exists.',
	' Zeilen; über alle Modelle': ' lines; across all models',
	'(Ark UI),': ' (Ark UI),',
	'(Base UI) und': ' (Base UI) and',
	'(Lion),': ' (Lion),',
	'(Nachmessung). Mit einem Theme (F1) sind es': ' (re-measurement). With one theme (F1) it is',
	'(React Aria); weniger Beispiele und community-gepflegte Lösungen.': ' (React Aria); fewer examples and community-maintained solutions.',
	', Fink': ', Fink',
	', dazu 14 Kalender-Prüfungen ohne Baustein bei Base UI). Weil die Vorgabe KoliBris eigenes Verhalten ist, ist das kein Vorsprung für KoliBri.':
		", plus 14 calendar checks without a building block on Base UI). Because the specification is KoliBri's own behaviour, this is no lead for KoliBri.",
	', mit K2 geschätzt 325 bis 340 KB. Ohne React-Adapter, als Web Components, sind es schon heute':
		', with K2 an estimated 325 to 340 KB. Without the React adapter, as web components, it is already',
	', zusätzlich mit K1': ', additionally with K1',
	'. Die früher genannten 514 KB Grundlast sind das Fink-Paket, das alle Themes bündelt — ein Hebel für Fink, keine Eigenschaft von KoliBri.':
		'. The 514 KB baseline cited earlier is the Fink package, which bundles all themes — a lever for Fink, not a property of KoliBri.',
	'. Eine Laufzeitprobe rendert kol-input-text und kol-badge mit dem Fix ohne Konsolenfehler. Die Vue- und Angular-Adapter sind gleich gebaut, aber nicht gemessen.':
		'. A runtime probe renders kol-input-text and kol-badge with the fix without console errors. The Vue and Angular adapters are built the same way but were not measured.',
	'144 von 175 CSS-Zeilen des Fink-Bausteins, gemessen mit KoliBri 4.x; in 5.0 erneut zu prüfen.':
		'144 of 175 CSS lines of the Fink building block, measured with KoliBri 4.x; to be rechecked in 5.0.',
	'15 von 15, gestaltet': '15 of 15, styled',
	'16 Sprachen, vom Träger gepflegt': '16 languages, maintained by the owner',
	'188 KB (React)': '188 KB (React)',
	'19 KB (Lit)': '19 KB (Lit)',
	'325 KB (+188 KB React)': '325 KB (+188 KB React)',
	'92 KB (Stencil)': '92 KB (Stencil)',
	'@base-ui/react 1.9.0 (stabil seit 11.12.2025), weiterhin ohne Datumswahl und Tabelle':
		'@base-ui/react 1.9.0 (stable since 11 Dec 2025), still without date picking and table',
	Adressat: 'Addressee',
	'Alle Bausteine': 'All building blocks',
	'Alle fünf Basen liegen als startbare Seiten im Experiment (experiments/basis-vergleich). Jede Seite zeigt die Komponenten in den Fink-Tokens mit dem Ereignisprotokoll des Prüfstands. Die Seiten der Nachmessung (KoliBri mit einem Theme, mit Adapter und als Web Components) und die Proben liegen in berichte/headless-jury/nachmessung.':
		"All five bases are available as runnable pages in the experiment (experiments/basis-vergleich). Each page shows the components in the Fink tokens with the test rig's event log. The re-measurement pages (KoliBri with one theme, with adapter and as web components) and the probes are in berichte/headless-jury/nachmessung.",
	'Anzeige, Status und Layout (37)': 'Display, status and layout (37)',
	'Anzeige-Schicht': 'Display layer',
	'Ark UI als „React only“, Gemeinde ohne Zahlen, Base UI als veraltete RC': 'Ark UI as “React only”, community without figures, Base UI as an outdated RC',
	'Auch an der geprüften Basis gab es Fehler: Vor 4.6.0 ersetzte eine gesetzte Übersetzung sämtliche Standardtexte, sodass Rohschlüssel wie kol-close sichtbar wurden (#11602).':
		'The audited base had defects too: before 4.6.0 a configured translation replaced all default texts, so raw keys such as kol-close became visible (#11602).',
	Aufräumen: 'Clean-up',
	'Automatisierbar ist nur ein Teil der WCAG-Kriterien. Ob ein Screenreader einen Baustein verständlich vorliest, ob die Bedienung mit Braillezeile oder Sprachsteuerung gelingt, erfasst der Prüfstand nicht; es gibt keine Prüfung mit Menschen, und alle Läufe laufen nur in Chromium. „Bestanden“ heißt darum genau dies: Dieser Prüfstand hat in drei Läufen nichts gefunden. Es ist kein Zertifikat. Für KoliBri steht daneben ein laufendes BITV-orientiertes Prüfverfahren des Trägers; React Aria gibt an, seine Komponenten mit Screenreadern zu testen. Beides ersetzt nicht die Prüfung der konkreten Anwendung.':
		'Only part of the WCAG criteria can be automated. Whether a screen reader reads a building block understandably, or whether operation with a braille display or voice control works, is not captured by the test rig; there is no testing with people, and all runs use Chromium only. “Passed” therefore means exactly this: this test rig found nothing in three runs. It is not a certificate. For KoliBri there is additionally an ongoing BITV-oriented audit by the owner; React Aria states that it tests its components with screen readers. Neither replaces testing the concrete application.',
	'Avatar und Fortschritt; ungestaltet': 'Avatar and progress; unstyled',
	'Avatar, Meter, Fortschritt, Toolbar; ungestaltet': 'Avatar, meter, progress, toolbar; unstyled',
	'Barrierefreiheit (BITV-Prüfpraxis)': 'Accessibility (BITV audit practice)',
	'Base UI: keine Datumswahl, auch nicht in 1.9.0 — die Monatsansicht wäre ein kompletter Eigenbau wie auf KoliBri.':
		'Base UI: no date picking, not in 1.9.0 either — the month view would be a complete in-house build as on KoliBri.',
	'Base UI: keine Tabelle, auch nicht in 1.9.0 — Eigenbau. 132 Zeilen.': 'Base UI: no table, not in 1.9.0 either — in-house build. 132 lines.',
	'Bedien-Bausteine aufnehmen, die Ark UI fertig mitbringt: Tag-Eingabe, Einmalcode, Segment-Auswahl, Splitter, Stepper, Tour, Bewertung, Karussell.':
		'Add the controls Ark UI ships ready-made: tag input, one-time code, segmented control, splitter, stepper, tour, rating, carousel.',
	'Beim eigenen Code ja, in allen drei Modellen. Das gilt für Finks Anforderungsprofil — vier Framework-Welten, BITV-Pflicht, ein breites gestaltetes Set — und es ist an die Lade-Hebel im Optimierungsplan gebunden. Für ein reines React-Produkt mit eigenem Design-Team ist das Urteil ausdrücklich nicht gefällt. Der Unterschied liegt darin, wer welche Arbeit übernimmt: KoliBri übernimmt Gestaltung und Barrierefreiheits-Ränder, die Headless-Basen die tiefere Widget-Logik.':
		"For own code, yes, in all three models. That holds for Fink's requirement profile — four framework worlds, BITV obligation, a broad styled set — and it is tied to the loading levers in the optimisation plan. For a pure React product with its own design team the verdict is explicitly not given. The difference lies in who does which work: KoliBri takes over styling and the accessibility edges, the headless bases the deeper widget logic.",
	'Beleg und Wirkung': 'Evidence and effect',
	'Betrieb, Governance, Beschaffung, Wartung': 'Operations, governance, procurement, maintenance',
	'Breites Set für React, Vue, Solid oder Svelte: Ark UI. Tour, Splitter, PIN- und Tag-Eingabe inklusive, keine Tabelle.':
		'Broad set for React, Vue, Solid or Svelte: Ark UI. Tour, splitter, PIN and tag input included, no table.',
	'Code: Der KoliBri-Weg braucht für alle 97 Fink-Komponenten': 'Code: the KoliBri route needs, for all 97 Fink components,',
	'Codezeilen sind kein Aufwand in Stunden': 'Lines of code are not effort in hours',
	'Das Default-Theme bringt die Stile aller rund 47 Komponenten vorab (93 KB gzip auf der leeren Seite). Erwartet −60 bis −75 KB je Seite.':
		'The default theme ships the styles of all roughly 47 components up front (93 KB gzip on the empty page). Expected −60 to −75 KB per page.',
	'Das Muster über alle vier Features: Die Logik ist bei React Aria, Lion und Ark UI oft fertig — die Mühe steckt in den Rändern (Rollen, Verkettung, Fokusführung) und in der Gestaltung, und genau die liefert KoliBri in jeder Komponente mit. Ein Teil dieser Ränder ist allerdings Vorgabe von KoliBri (etwa die alarmierende Rolle), nicht Pflicht der WCAG.':
		"The pattern across all four features: the logic is often ready-made in React Aria, Lion and Ark UI — the effort lies in the edges (roles, linking, focus management) and in the styling, and that is exactly what KoliBri supplies in every component. Part of these edges, however, is KoliBri's specification (such as the alerting role), not a WCAG requirement.",
	'Datumswahl als Kernbaustein: Kalender-Raster mit Markierungen, Sperrtagen und Grenzen in kol-input-date.':
		'Date picking as a core building block: calendar grid with markers, blocked days and bounds in kol-input-date.',
	'Der Kernchunk bündelt drei KoliBri-Themes (rund 166 KB gzip) und 14 Marken-Themes. Leere Seite 542 KB gegen 197 KB mit einem Theme: −345 KB sind Paketierung, nicht Basis.':
		'The core chunk bundles three KoliBri themes (around 166 KB gzip) and 14 brand themes. Empty page 542 KB versus 197 KB with one theme: −345 KB is packaging, not the base.',
	'Der Sprung von 197 KB (leer) auf über 400 KB beim ersten Baustein hat eine einfache Ursache: @public-ui/components erklärt in seiner package.json „sideEffects: true“. Der React-Adapter importiert alle Komponentenmodule statisch; weil das Paket Seiteneffekte behauptet, darf der Bundler keines verwerfen. Die Probe baut jeweils nur einen Import:':
		'The jump from 197 KB (empty) to over 400 KB with the first building block has a simple cause: @public-ui/components declares “sideEffects: true” in its package.json. The React adapter imports all component modules statically; because the package claims side effects, the bundler may not drop any of them. The probe builds one import at a time:',
	'Die Hochrechnung hängt am Modell: 2.900 bis 5.900 Zeilen Mehraufwand über drei Modelle. Offene Posten: Zusammengesetzte Eingaben (Ark UI, Base UI), Datumswahl (Base UI), gestaltete Anzeige-Bausteine (alle Headless-Basen).':
		'The projection depends on the model: 2,900 to 5,900 lines of additional effort across three models. Open items: composite inputs (Ark UI, Base UI), date picking (Base UI), styled display building blocks (all headless bases).',
	'Die Hochrechnung lässt die größten Arten offen. Diese Rechnung vervollständigt sie: offene Zusammengesetzte Eingaben wie auf React Aria und Lion, offene Datumswahl wie der Eigenbau auf KoliBri, die 22 eigenen Anzeige-Bausteine wie auf KoliBri gezählt. Die Basis-Bibliothek selbst ist nicht eingerechnet. Modell A ist das Modell des Berichts: die 15 übernommenen Anzeige-Bausteine zum Mittel der eigenen (1.948 Zeilen).':
		"The projection leaves the largest kinds open. This calculation completes it: open composite inputs as on React Aria and Lion, open date picking as the in-house build on KoliBri, the 22 own display building blocks counted as on KoliBri. The base library itself is not included. Model A is the report's model: the 15 adopted display building blocks at the mean of the own ones (1,948 lines).",
	'Die Jury hat Modell A angefochten: Es rechnet die eigenen Fink-Komponenten auf der Headless-Seite zum Preis eines einfachen Vertreters (Tour zum Preis eines Dialogs, Transfer-Liste zum Preis einer Tabelle). Modell B rechnet einheitlich — eigene Komponenten kosten auf jeder Basis so viel wie auf KoliBri. Modell C ist Headless-freundlich — die 15 übernommenen Anzeige-Bausteine kosten nur so viel wie ein Pflichtfeld.':
		"The jury challenged model A: it prices Fink's own components on the headless side at the cost of a simple representative (tour at the cost of a dialog, transfer list at the cost of a table). Model B prices uniformly — own components cost as much on every base as on KoliBri. Model C is headless-friendly — the 15 adopted display building blocks cost only as much as a required field.",
	'Die Nachmessung „KoliBri mit einem Theme“ misst geladene Bytes und dass die Komponenten rendern; die Verhaltensprüfungen sind dort nicht erneut gelaufen. Die Fink-Seiten luden in der Nachmessung 28 bis 35 KB mehr als in der Erstmessung.':
		'The re-measurement “KoliBri with one theme” measures loaded bytes and that the components render; the behaviour checks were not re-run there. In the re-measurement the Fink pages loaded 28 to 35 KB more than in the first measurement.',
	'Die Vorgabe ist KoliBris Verhalten, also besteht KoliBri seine eigene Vorgabe zwangsläufig. Unabhängig von KoliBri sind nur axe-core, Reflow und Konsolenfehler. Die Nachbauten bilden nur den geprüften Ausschnitt nach — die Tabelle etwa ohne Blättern, Auswahl und Spalteneinstellungen —, was die Headless-Werte eher drückt. Fink und dieser Bericht entstehen im Umfeld des KoliBri-Teams; die Jury hat Aussagen zugunsten von KoliBri deshalb besonders streng geprüft.':
		"The specification is KoliBri's behaviour, so KoliBri necessarily passes its own specification. Only axe-core, reflow and console errors are independent of KoliBri. The rebuilds reproduce only the tested slice — the table, for instance, without paging, selection and column settings — which tends to lower the headless figures. Fink and this report come from the KoliBri team's environment; the jury therefore scrutinised statements in favour of KoliBri particularly strictly.",
	'Die Vorgabe ist KoliBris Verhalten; die Prüfungen belegen Gleichstand, keinen Vorsprung. Unabhängig von KoliBri sind nur axe-core, Reflow und Konsolenfehler.':
		"The specification is KoliBri's behaviour; the checks prove parity, not a lead. Only axe-core, reflow and console errors are independent of KoliBri.",
	'Die Waage in einem Bild: KoliBri spart': 'The balance in one picture: KoliBri saves',
	'Diese Werte sind KoliBri pur mit dem Default-Theme, nicht das Fink-Paket: KoliBri ist von 4.5.0 auf 4.7.0-rc.1 um rund den Faktor zehn leichter geworden. Dass eine Fink-Seite heute dennoch über 800 KB lädt, liegt an der Paketierung von Fink (alle Themes) und am React-Adapter — siehe Schritt 3.':
		"These values are pure KoliBri with the default theme, not the Fink package: KoliBri became about ten times lighter from 4.5.0 to 4.7.0-rc.1. That a Fink page still loads over 800 KB today is due to Fink's packaging (all themes) and the React adapter — see step 3.",
	'Ein Import aus dem React-Adapter lädt heute 182 KB und alle 63 Komponentenklassen, mit Fix 55 KB und 2 Klassen. Volle Seiten: −70 KB (KoliBri mit Adapter), −105 KB (Fink). Laufzeitprobe ohne Fehler.':
		'A single import from the React adapter loads 182 KB and all 63 component classes today, with the fix 55 KB and 2 classes. Full pages: −70 KB (KoliBri with adapter), −105 KB (Fink). Runtime probe without errors.',
	'Ein React-Team mit Schwerpunkt Datum und Tabellen und eigenem Design-Team: React Aria. Die tiefste Logik; Gestaltung und alle Anzeige-Bausteine entstehen in Eigenregie.':
		'A React team focused on dates and tables with its own design team: React Aria. The deepest logic; styling and all display building blocks are built in-house.',
	'Ein einzelner Import aus dem React-Adapter lädt alle 63 Komponentenklassen': 'A single import from the React adapter loads all 63 component classes',
	'Eine volle Fink-Seite mit allen Bausteinen lädt heute': 'A full Fink page with all building blocks loads today',
	'Einheiten gemischt, Kalender 314 gegen 302, Rundung, Lion-Fußnote': 'Mixed units, calendar 314 versus 302, rounding, Lion footnote',
	'Einigung:': 'Agreement:',
	'Einzelne Komponente': 'Single component',
	'Erwartetes Bild:': 'Expected picture:',
	'Festes DOM: Die innere Struktur der Komponenten ist nicht austauschbar. Seit Version 4 entschärfen Theme-Varianten das bekannteste Symptom, Eingriffe ins Innere einer kol-Komponente gehen weiterhin nicht.':
		'Fixed DOM: the inner structure of the components cannot be replaced. Since version 4 theme variants defuse the best-known symptom; changes inside a kol component are still not possible.',
	Fink: 'Fink',
	'Fink 0.1.1 wie ausgeliefert (alle Themes)': 'Fink 0.1.1 as shipped (all themes)',
	'Fink 0.1.6 (KoliBri 5.0.0-beta.3)': 'Fink 0.1.6 (KoliBri 5.0.0-beta.3)',
	'Fink und Headless-Spalten: Messung vom 05.12.2026; die Nachmessung reproduziert die Headless-Werte exakt, die Fink-Seiten liegen 28 bis 35 KB höher. Die Fink-Seiten laden zusätzlich Schriften (bis 76 KB). React-Aria- und Base-UI-Seiten tragen die React-Laufzeit (59 KB gzip), die KoliBri-Web-Components- und Lion-Seiten keine. Lions Bibliothek lädt erst mit dem ersten Baustein; die Stichprobenseiten nutzen nur einen Teil davon (+45 KB). Zur Einordnung der Fink-Spalte: Der Kernchunk des Fink-Pakets enthält die Themes default, bwst und desy-v11 (zusammen rund 166 KB gzip) und 14 Marken-Themes.':
		"Fink and headless columns: measured on 5 Dec 2026; the re-measurement reproduces the headless values exactly, the Fink pages are 28 to 35 KB higher. The Fink pages additionally load fonts (up to 76 KB). React Aria and Base UI pages carry the React runtime (59 KB gzip), the KoliBri web components and Lion pages do not. Lion's library loads only with the first building block; the sample pages use only part of it (+45 KB). To put the Fink column in context: the Fink package's core chunk contains the themes default, bwst and desy-v11 (together around 166 KB gzip) and 14 brand themes.",
	'Fink und dieser Bericht entstehen im Umfeld des KoliBri-Teams. Das Kreuzverhör stammt von fünf KI-Rollen; alle Befunde sind am Code, an den Rohdaten oder durch Nachmessung belegt (berichte/headless-jury).':
		"Fink and this report come from the KoliBri team's environment. The cross-examination was done by five AI roles; all findings are backed by the code, the raw data or a re-measurement (berichte/headless-jury).",
	'Finks zusammengesetzte Eingaben kosten 1.117 eigene Zeilen in sechs Komponenten; Issues #11658 bis #11662 liegen vor.':
		"Fink's composite inputs cost 1,117 own lines in six components; issues #11658 to #11662 have been filed.",
	'Formulare, Kalender und Datumswahl, Overlays, Combobox, Datei-Upload': 'Forms, calendar and date picking, overlays, combobox, file upload',
	'Framework-Argument: Lion und Ark UI sind ebenfalls framework-übergreifend': 'Framework argument: Lion and Ark UI are cross-framework too',
	'Fünf Fachrollen haben den Bericht in drei Runden kreuzverhört. Jedes Urteil musste einstimmig fallen; jeder Befund wurde vor dem Urteil am Code, an den Rohdaten oder mit einer eigenen Nachmessung belegt und danach im Bericht behoben. Offen benannt: Die Jurorinnen und Juroren sind KI-Rollen, keine Menschen. Das vollständige Protokoll mit Belegen, Nachmessung und Proben liegt im Repository (berichte/headless-jury).':
		'Five expert roles cross-examined the report in three rounds. Every verdict had to be unanimous; every finding was backed by the code, the raw data or a re-measurement of its own before the verdict and then fixed in the report. Stated openly: the jurors are AI roles, not people. The full protocol with evidence, re-measurement and probes is in the repository (berichte/headless-jury).',
	'Für Fink bleibt KoliBri die tragfähigere Basis — unter der Bedingung, dass F1 (ein Theme je Paket) und K1 (tree-shakebare Komponentenmodule) umgesetzt werden; sonst zahlen Fink-Nutzer ein Mehrfaches der nötigen Lade-Größe.':
		'For Fink, KoliBri remains the more viable base — on condition that F1 (one theme per package) and K1 (tree-shakeable component modules) are implemented; otherwise Fink users pay several times the necessary load size.',
	'Gegenüber den vier Headless-Basen, je mit Beleg aus Messung und Nachmessung:':
		'Compared with the four headless bases, each backed by measurement and re-measurement:',
	'Gemeinde (GitHub-Sterne)': 'Community (GitHub stars)',
	'Gemessen mit den Versionen vom 05.12.2026; Base UI noch als 1.0.0-rc.0 unter altem Paketnamen. Inzwischen erschienen Base UI 1.9.0, React Aria 1.23.0 und Lion 0.28.0; die Paketinhalte ändern die Aussagen nicht, gemessen sind sie nicht.':
		'Measured with the versions of 5 Dec 2026; Base UI still as 1.0.0-rc.0 under its old package name. Since then Base UI 1.9.0, React Aria 1.23.0 and Lion 0.28.0 have been released; the package contents do not change the conclusions, but they were not measured.',
	'Gemessen wird die ganze Seite, gzip, ohne Schriften. Die erste Spalte ist Fink 0.1.1, wie es ausgeliefert wird: Das Paket registriert drei vollständige KoliBri-Themes und 14 Marken-Themes im Kern. Ein Vergleich der Basen darf aber nur ein Theme laden — üblicherweise ist jedes Theme ein eigenes Paket. Die Jury hat KoliBri deshalb nachgemessen: KoliBri 5.0.0-beta.3 mit genau einem Theme (@public-ui/theme-default), dieselben Tokens, dieselbe Methode, einmal mit KoliBris React-Adapter und einmal als reine Web Components.':
		"The whole page is measured, gzip, without fonts. The first column is Fink 0.1.1 as shipped: the package registers three complete KoliBri themes and 14 brand themes in its core. A comparison of the bases may load only one theme, though — usually each theme is a package of its own. The jury therefore re-measured KoliBri: KoliBri 5.0.0-beta.3 with exactly one theme (@public-ui/theme-default), the same tokens, the same method, once with KoliBri's React adapter and once as plain web components.",
	'Gesamt (Modell A)': 'Total (model A)',
	'Gestaltete Anzeige-Bausteine: Alert, Badge, Card und 12 weitere sind einfach da. Headless-Basen liefern für höchstens vier davon ungestaltetes Verhalten.':
		'Styled display building blocks: Alert, Badge, Card and 12 more are simply there. Headless bases provide unstyled behaviour for at most four of them.',
	'Gestaltung, Layout und Hochkontrastmodus sind fertig in jeder Komponente. Keine Headless-Basis liefert Gestaltung; in der Vorgängermessung kostete allein der Hochkontrastmodus die Nachbauten 23 bis 36 Zeilen CSS je Baustein.':
		'Styling, layout and high-contrast mode are finished in every component. No headless base supplies styling; in the previous measurement the high-contrast mode alone cost the rebuilds 23 to 36 lines of CSS per building block.',
	'Gestrichen nach Runde 2: „Kurze Wege beim Träger“. Meldung und Umsetzung der Korrekturen stammten von derselben Person; das belegt keine Reaktionszeit auf Meldungen von außen.':
		'Struck after round 2: “Short routes to the owner”. Reporting and implementing the fixes came from the same person; that proves no response time to reports from outside.',
	'GitHub-Sterne gegen': 'GitHub stars versus',
	'Grundbausteine in React: Base UI. Datumswahl und Tabelle fehlen auch in 1.9.':
		'Basic building blocks in React: Base UI. Date picking and table are missing in 1.9 too.',
	'Grundbausteine samt Combobox und Einmalcode-Feld, keine Datumswahl, keine Tabelle':
		'Basic building blocks including combobox and one-time code field, no date picking, no table',
	'Größter Eigenbaustein von Fink (314 Zeilen); React Aria, Lion und Ark UI liefern die Logik (195 bis 228 Zeilen Nachbau).':
		"Fink's largest own building block (314 lines); React Aria, Lion and Ark UI supply the logic (195 to 228 lines of rebuild).",
	Hebel: 'Lever',
	'Heute ist „geprüft“ ein laufendes Verfahren, kein Nachweis je Komponente; React Aria dokumentiert Tests mit Screenreadern.':
		'Today “audited” is an ongoing procedure, not a per-component proof; React Aria documents screen reader tests.',
	'Hochrechnung rechnet eigene Fink-Komponenten zum Preis eines einfachen Vertreters hoch':
		"Projection prices Fink's own components at the cost of a simple representative",
	'Icon und Fortschritt; ungestaltet': 'Icon and progress; unstyled',
	Idee: 'Idea',
	'Idee: Fokus- und Tastaturmuster (Fokusfalle, Roving Tabindex) als exportierte Helfer.':
		'Idea: focus and keyboard patterns (focus trap, roving tabindex) as exported helpers.',
	Import: 'Import',
	'Ist KoliBri die bessere Basis für Fink?': 'Is KoliBri the better base for Fink?',
	'Je Art der Mittelwert der Stichprobe (auf ganze Zeilen gerundet) mal die Zahl der Komponenten der Art. Die Spalte „KoliBri (echt gezählt)“ ist keine Schätzung: Jede der 47 eigenen Fink-Komponenten wurde einzeln gezählt (Tag 0.1.1), gemeinsame Helfer und deutsche Texte nach tatsächlichen Importen verteilt — sie steht als Gegenprobe zu den Schätzungen der anderen Spalten. „≥“ heißt: Es gibt offene Posten — Arten, für die diese Basis keinen Messwert hat. Nichts wird auf 0 oder pauschal weitergerechnet, was nicht gemessen wurde.':
		"Per kind, the sample mean (rounded to whole lines) times the number of components of that kind. The column “KoliBri (actually counted)” is not an estimate: each of the 47 own Fink components was counted individually (tag 0.1.1), shared helpers and German texts distributed by actual imports — it serves as a cross-check of the other columns' estimates. “≥” means there are open items — kinds for which this base has no measured value. Nothing that was not measured is set to 0 or extrapolated across the board.",
	'Jede Basis besteht jede laufende Prüfung in allen drei Läufen; zusammen': 'Every base passes every running check in all three runs; together',
	'KB mehr auf einer vollen Seite, festes DOM und die kleinste Gemeinde. Die Headless-Basen kaufen Lade-Größe, tiefere Widget-Logik und freies DOM mit dem Aufwand, Gestaltung, Hochkontrastmodus und Anzeige-Bausteine selbst zu bauen und auf Dauer zu testen und zu verantworten. Das Fink-Paket, wie es heute ausgeliefert wird, liegt':
		'KB more on a full page, fixed DOM and the smallest community. The headless bases buy load size, deeper widget logic and a free DOM at the cost of building styling, high-contrast mode and display building blocks themselves and testing and owning them for good. The Fink package as shipped today is',
	'KB über den Headless-Seiten — der größte Teil davon ist Paketierung (F1) und der React-Adapter (K1), nicht die Basis.':
		'KB above the headless pages — most of it is packaging (F1) and the React adapter (K1), not the base.',
	'Keine Datumswahl: Der Kalender ist der größte eigene Fink-Baustein (314 Zeilen samt Texten und Helfer). Drei der vier Headless-Basen liefern die Logik dafür fertig; nur Base UI nicht.':
		"No date picking: the calendar is Fink's largest own building block (314 lines including texts and helper). Three of the four headless bases supply the logic for it ready-made; only Base UI does not.",
	'Kleinste Gemeinde im Vergleich:': 'Smallest community in the comparison:',
	'KoliBri 4.5.0': 'KoliBri 4.5.0',
	'KoliBri 4.6.0': 'KoliBri 4.6.0',
	'KoliBri, ein Theme, React-Adapter': 'KoliBri, one theme, React adapter',
	'KoliBri, ein Theme, Web Components': 'KoliBri, one theme, web components',
	'KoliBri-Spalte zählt 0 Zeilen Gestaltung, Fink hat 173 Zeilen Theme-Overrides':
		'KoliBri column counts 0 lines of styling, Fink has 173 lines of theme overrides',
	'KoliBri: fertig (table-stateful), 0 eigene Zeilen — mit Blättern, Auswahl und Spalteneinstellungen, die der Nachbau nicht abbildet.':
		'KoliBri: ready-made (table-stateful), 0 own lines — with paging, selection and column settings that the rebuild does not reproduce.',
	'KoliBri: fertig, 0 eigene Zeilen.': 'KoliBri: ready-made, 0 own lines.',
	'KoliBris 53 von 53 belegen keinen Vorsprung: Die Vorgabe ist KoliBris eigenes Verhalten. Belegt ist, dass die Headless-Basen dieses Verhalten vollständig erreichen.':
		"KoliBri's 53 of 53 prove no lead: the specification is KoliBri's own behaviour. What is proven is that the headless bases fully reach this behaviour.",
	'Komponentenklassen danach': 'Component classes afterwards',
	'Komponentenklassen heute': 'Component classes today',
	'Komponentenmodule seiteneffektfrei': 'Component modules free of side effects',
	'Kreuzverhör durch die Fachjury': 'Cross-examination by the expert jury',
	Kürzel: 'ID',
	'Lade-Fazit verglich nur leere Seiten': 'Loading conclusion compared only empty pages',
	'Lade-Größe: KoliBri ist schwerer, aber deutlich weniger als zuerst berichtet. Volle Seite mit allen Bausteinen, KoliBri mit genau einem Theme:':
		'Load size: KoliBri is heavier, but much less so than first reported. Full page with all building blocks, KoliBri with exactly one theme:',
	'Lade-Größe: Mit genau einem Theme lädt eine volle Seite mit allen Bausteinen':
		'Load size: with exactly one theme a full page with all building blocks loads',
	'Laufzeit-Farbauflösung im fink-chip (37 Zeilen) auf _variant umstellen.': 'Switch the runtime colour resolution in fink-chip (37 lines) to _variant.',
	'Leere Seite (Grundlast)': 'Empty page (baseline)',
	'Lion 0.27.0': 'Lion 0.27.0',
	'Lion: Overlay-System fertig; der Dialog trägt seine Rolle am Host-Element (axe-Befund aria-allowed-role, im Nachbau behoben) und schließt über die Eigenschaft opened, nicht über eine Methode. 50 Zeilen.':
		'Lion: overlay system ready-made; the dialog carries its role on the host element (axe finding aria-allowed-role, fixed in the rebuild) and closes via the opened property, not a method. 50 lines.',
	'Mehr geladen, KoliBri mit einem Theme': 'Loaded on top, KoliBri with one theme',
	'Mehraufwand Headless (Zeilen)': 'Additional headless effort (lines)',
	'Mehraufwand der Headless-Basen: Modell A': 'Additional effort of the headless bases: model A',
	'Mehrere Frameworks, BITV-Pflicht, breites gestaltetes Set: KoliBri. Es ist die einzige Basis im Vergleich, die Gestaltung, Hochkontrastmodus und Anzeige-Bausteine für alle vier Framework-Welten mitliefert.':
		'Several frameworks, BITV obligation, broad styled set: KoliBri. It is the only base in the comparison that ships styling, high-contrast mode and display building blocks for all four framework worlds.',
	Merkmal: 'Feature',
	'Messmethodik und Statistik (Vorsitz)': 'Measurement methodology and statistics (chair)',
	'Minifiziert (nicht gzip), ohne Theme, ohne Fink und ohne Framework-Wrapper: Nur so sind die Bibliotheken selbst vergleichbar.':
		'Minified (not gzip), without theme, without Fink and without framework wrapper: only this way are the libraries themselves comparable.',
	'Modell A (Bericht)': 'Model A (report)',
	'Modell B (einheitlich)': 'Model B (uniform)',
	'Modell C (Headless-freundlich)': 'Model C (headless-friendly)',
	'Nach gemessener Wirkung sortiert und dem richtigen Adressaten zugeordnet: K für KoliBri, F für Fink. „Gemessen“ heißt in der Nachmessung belegt, „geschätzt“ aus Paketinhalten abgeleitet.':
		'Sorted by measured effect and assigned to the right addressee: K for KoliBri, F for Fink. “Measured” means proven in the re-measurement, “estimated” derived from package contents.',
	'Neu entdeckt: Ein einziger Import aus KoliBris React-Adapter lädt alle 63 Komponenten (182 KB). Mit einer Zeile in der package.json von KoliBri sind es 55 KB — der wirksamste einzelne Optimierungshebel.':
		"Newly discovered: a single import from KoliBri's React adapter loads all 63 components (182 KB). With one line in KoliBri's package.json it is 55 KB — the most effective single optimisation lever.",
	'Neuere Fassung seit der Messung': 'Newer release since the measurement',
	'Nicht gemessen.': 'Not measured.',
	'Nächster Schritt: TanStack Table als Spezialist für die Tabelle; Verhaltensprüfungen für KoliBri mit einem Theme.':
		'Next step: TanStack Table as a specialist for the table; behaviour checks for KoliBri with one theme.',
	'Offen benannt:': 'Stated openly:',
	'Optimierungshebel ohne Reihenfolge, Messwert und Adressat': 'Optimisation levers without priority, measured value and addressee',
	'Optimierungsplan für KoliBri': 'Optimisation plan for KoliBri',
	Prio: 'Priority',
	'Produktverantwortung öffentliche Verwaltung': 'Product ownership, public administration',
	Prozess: 'Process',
	'Prüfnachweis: Das BITV-orientierte Verfahren läuft, ein veröffentlichter Nachweis je Komponente fehlt; React Aria dokumentiert Screenreader-Tests je Komponente.':
		'Audit evidence: the BITV-oriented procedure is running, a published per-component proof is missing; React Aria documents screen reader tests per component.',
	'Prüfnachweise veröffentlichen: Screenreader-Matrix je Komponente und Abschluss des BITV-orientierten Verfahrens.':
		'Publish audit evidence: a screen reader matrix per component and completion of the BITV-oriented procedure.',
	'Prüfungen ohne Baustein.': 'checks without a building block.',
	'Prüfungstabelle zeigte für jede Basis die Summe aller Basen (251 statt 53, Kachel 1.255 statt 251)':
		'Check table showed the sum of all bases for each base (251 instead of 53, tile 1,255 instead of 251)',
	Prüfvermerk: 'Review note',
	'Quelle: experiments/basis-vergleich (STICHPROBE.md, REVIEW.md) und berichte/headless-jury, Messstand':
		'Source: experiments/basis-vergleich (STICHPROBE.md, REVIEW.md) and berichte/headless-jury, measured',
	'React Aria 1.22.1': 'React Aria 1.22.1',
	'React Aria ist eine React-Bibliothek: Die React-Laufzeit (188 KB minifiziert) kommt hinzu und ist für Anwendungen ohne React kein Gewinn.':
		'React Aria is a React library: the React runtime (188 KB minified) comes on top and is no gain for applications without React.',
	'React Aria, Ark UI und Base UI im Produktivbetrieb': 'React Aria, Ark UI and Base UI in production',
	'React Aria: Sortierlogik fertig; die Tabelle ist ein Raster mit einem Tab-Stopp, die Kopfzellen werden mit Pfeiltasten erreicht. Alle neun Prüfungen bestehen, auch die Fokusanzeige im Hochkontrastmodus. 102 Zeilen.':
		'React Aria: sorting logic ready-made; the table is a grid with one tab stop, the header cells are reached with arrow keys. All nine checks pass, including the focus indicator in high-contrast mode. 102 lines.',
	'React Aria: Validierung fertig; FieldError verkettet die Meldung, filtert aber die Rolle heraus — weil die Vorgabe eine alarmierende Meldung verlangt, ist sie ein eigenes alert-Element. 86 Zeilen.':
		'React Aria: validation ready-made; FieldError links the message but filters out the role — because the specification demands an alerting message, it is a separate alert element. 86 lines.',
	'React, Vue, Solid, Svelte': 'React, Vue, Solid, Svelte',
	'React-Adapter lädt alles: Ein einziger Import aus @public-ui/react-v19 lädt alle 63 Komponenten (182 KB gzip); eine volle Seite mit Adapter wiegt':
		'React adapter loads everything: a single import from @public-ui/react-v19 loads all 63 components (182 KB gzip); a full page with the adapter weighs',
	'Runde 1 · Fakten, Daten und Darstellung': 'Round 1 · Facts, data and presentation',
	'Runde 2 · Methodik und Modell': 'Round 2 · Methodology and model',
	'Runde 3 · Gesamturteil und Optimierungsplan': 'Round 3 · Overall verdict and optimisation plan',
	'Schmaleres Set bei zusammengesetzten Eingaben: Ark UI bringt Tag-Eingabe, Einmalcode, Datei-Upload, Segment-Auswahl, Splitter, Stepper, Tour und Karussell fertig mit; auf KoliBri sind das Fink-Eigenbauten.':
		'Narrower set for composite inputs: Ark UI ships tag input, one-time code, file upload, segmented control, splitter, stepper, tour and carousel ready-made; on KoliBri these are Fink in-house builds.',
	'Schritt 5 · Gesamtbild: eigener Code in drei Modellen': 'Step 5 · Overall picture: own code in three models',
	'Screenreader-Tests von React Aria fehlten, KoliBri-Prüfverfahren als abgeschlossen gelesen':
		"React Aria's screen reader tests were missing, KoliBri audit procedure read as completed",
	'Seit KoliBri 4 entbehrlich.': 'Obsolete since KoliBri 4.',
	'Sensitivität: drei Modelle': 'Sensitivity: three models',
	Sicht: 'Perspective',
	'So ist die Tabelle zu lesen: Die Spalten messen Verschiedenes. Die KoliBri-Spalte zählt nur Finks eigenen Code — die 1:1-Bausteine kommen von KoliBri und kosten 0. Die Headless-Spalten rechnen den Nachbau aller Komponenten der Art hoch, denn dort liefert die Basis nichts vor. Beispiel „Überlagerungen“: KoliBris 806 Zeilen sind die vier eigenen Komponenten (Consent-Banner, Menü, Popconfirm, Tour); React Aria 333 Zeilen sind der Dialog-Nachbau mal 9. Damit kosten auf der Headless-Seite auch Tour und Menü nur so viel wie ein Dialog — genau diesen Einwand prüft Schritt 5 mit drei Modellen.':
		"How to read the table: the columns measure different things. The KoliBri column counts only Fink's own code — the 1:1 building blocks come from KoliBri and cost 0. The headless columns extrapolate the rebuild of all components of the kind, because there the base supplies nothing up front. Example “overlays”: KoliBri's 806 lines are the four own components (consent banner, menu, popconfirm, tour); React Aria's 333 lines are the dialog rebuild times 9. On the headless side tour and menu thus cost only as much as a dialog — exactly this objection is tested by step 5 with three models.",
	'Staff-Frontend-Engineer, Headless-Praxis': 'Staff frontend engineer, headless practice',
	Status: 'Status',
	'Stencil, Lit und Lion, Bundling, Tree-Shaking': 'Stencil, Lit and Lion, bundling, tree shaking',
	'Sterne: Variantenauswahl des Experiments vom 05.12.2026, KoliBri vom 20.11.2026. Paketinhalte von Base UI 1.9.0, React Aria 1.22.1, Ark UI 5.40.1 und Lion 0.27.0 von der Jury geprüft. Weitere Headless-Bibliotheken (Radix, Reka UI, Ariakit, Headless UI, Angular CDK) sind als Kandidaten geprüft, aber nicht gemessen; die Auswahl ist im Experiment dokumentiert (VARIANTEN-AUSWAHL.md).':
		'Stars: variant selection of the experiment of 5 Dec 2026, KoliBri of 20 Nov 2026. Package contents of Base UI 1.9.0, React Aria 1.22.1, Ark UI 5.40.1 and Lion 0.27.0 checked by the jury. Further headless libraries (Radix, Reka UI, Ariakit, Headless UI, Angular CDK) were reviewed as candidates but not measured; the selection is documented in the experiment (VARIANTEN-AUSWAHL.md).',
	'Theme-Stile je Komponente nachladen statt das ganze Theme beim Registrieren.': 'Load theme styles per component instead of the whole theme at registration.',
	'Theme-Varianten statt Laufzeitfarben: Badge-Varianten lassen sich seit Version 4 über _variant und Theme-Klassen anlegen (rund 20 pro Theme).':
		'Theme variants instead of runtime colours: badge variants can be created via _variant and theme classes since version 4 (around 20 per theme).',
	'Themes als getrennte Pakete; der Kern registriert nur das Fink-Theme.': 'Themes as separate packages; the core registers only the Fink theme.',
	'Tiefenblick: React-Aria-Tabelle „Prüfstandsgrenze“ und FieldError ohne aria-Merkmale':
		'Close-up: React Aria table “test-rig limit” and FieldError without aria attributes',
	'Uneins beim Gesamturteil: Für ein reines React-Produkt mit eigenem Design-Team sind React Aria oder Ark UI schneller. Konsens: Das Urteil gilt für Finks Profil (vier Framework-Welten, BITV-Pflicht, breites gestaltetes Set) und ist an die Lade-Hebel K1 und F1 gebunden.':
		"Divided on the overall verdict: for a pure React product with its own design team React Aria or Ark UI are faster. Consensus: the verdict applies to Fink's profile (four framework worlds, BITV obligation, broad styled set) and is tied to the loading levers K1 and F1.",
	'Uneins beim Modell: Modell B gilt als zu KoliBri-freundlich (Ark UI liefert viele Fink-Eigenkomponenten fertig), Modell A als zu Headless-freundlich (der Dialog ist der einfachste Vertreter seiner Art). Konsens: Kein Modell ist das richtige; der Bericht nennt die Spanne über alle drei. Die Richtung ist in allen Modellen gleich.':
		"Divided on the model: model B is considered too KoliBri-friendly (Ark UI ships many of Fink's own components ready-made), model A too headless-friendly (the dialog is the simplest representative of its kind). Consensus: no model is the right one; the report states the range across all three. The direction is the same in all models.",
	'Uneins nur bei den 514 KB: Sie sind die Realität für Fink-Nutzer, aber kein Maß der Basis. Konsens: beide Zahlen getrennt ausweisen; die Bündelung aller Themes ist ein Hebel für Fink, keine Schwäche von KoliBri.':
		'Divided only on the 514 KB: they are the reality for Fink users, but not a measure of the base. Consensus: report both figures separately; bundling all themes is a lever for Fink, not a weakness of KoliBri.',
	'Ursache ist „sideEffects: true“ in @public-ui/components.': 'The cause is “sideEffects: true” in @public-ui/components.',
	Variante: 'Variant',
	'Verhalten für Meter, Fortschritt, Toolbar, Überschrift; ungestaltet': 'Behaviour for meter, progress, toolbar, heading; unstyled',
	'Verhalten: Gleichstand — alle Basen bestehen die Prüfungen stabil': 'Behaviour: parity — all bases pass the checks stably',
	Verhaltensarten: 'Behaviour kinds',
	'Vier Framework-Welten mit einem gestalteten Set: Web Components laufen in Angular, Vue, React und reinem HTML. Lion ist ebenfalls framework-übergreifend (ohne Gestaltung), Ark UI deckt React, Vue, Solid und Svelte ab (ohne Angular); React Aria und Base UI binden an React.':
		'Four framework worlds with one styled set: web components run in Angular, Vue, React and plain HTML. Lion is cross-framework too (without styling), Ark UI covers React, Vue, Solid and Svelte (without Angular); React Aria and Base UI are tied to React.',
	'Volle Seiten mit Fix: KoliBri mit Adapter': 'Full pages with the fix: KoliBri with adapter',
	'WCAG und EN 301 549, Prüfaussagen, Hilfsmittel': 'WCAG and EN 301 549, audit statements, assistive technology',
	'Was ein einzelner Import aus dem React-Adapter lädt': 'What a single import from the React adapter loads',
	'Web Components mit Formular-Fokus und kleiner Lade-Größe: Lion. Robust in allen Frameworks, schmaler im Set.':
		'Web components with a forms focus and small load size: Lion. Robust in all frameworks, narrower in its set.',
	'Web-Components- und Build-Architektur': 'Web components and build architecture',
	'Welche Basis trägt ein Design System wie Fink? KoliBri wird gegen vier Headless-Bibliotheken gestellt — React Aria, Lion, Ark UI und Base UI. Fünf Komponenten aus fünf interaktiven Arten werden je Basis als Baustein mit denselben Eigenschaften nachgebaut, in denselben Fink-Tokens, mit demselben Prüfstand und drei Messläufen ohne Wiederholungen. Eine Fachjury hat den Bericht in drei Runden kreuzverhört; die Befunde sind behoben, die Lade-Größe von KoliBri ist mit genau einem Theme nachgemessen.':
		"Which foundation carries a design system like Fink? KoliBri is set against four headless libraries — React Aria, Lion, Ark UI and Base UI. Five components from five interactive kinds are rebuilt per base as building blocks with identical properties, in the same Fink tokens, on the same test rig, in three measurement runs without retries. An expert jury cross-examined the report in three rounds; the findings are fixed, and KoliBri's load size was re-measured with exactly one theme.",
	'Weniger eigener Code: 50 der 97 Bausteine kommen 1:1 von KoliBri; über alle Komponenten spart der KoliBri-Weg je nach Modell 2.900 bis 5.900 Zeilen.':
		'Less own code: 50 of the 97 building blocks come 1:1 from KoliBri; across all components the KoliBri route saves 2,900 to 5,900 lines depending on the model.',
	'Wie die Umsetzung auf den anderen Basen gewesen wäre: Auf React Aria am schnellsten bei Kalender und Tabelle, aber nur für React und ohne jede Gestaltung. Auf Ark UI mit den meisten fertigen Bausteinen für Finks Eigenkomponenten, aber ohne Tabelle und ohne Angular. Auf Lion framework-übergreifend und am leichtesten, aber ohne Tabelle und mit Nacharbeit im Schatten-DOM. Auf Base UI, auch in 1.9, ohne Datumswahl und Tabelle. In jedem Fall wären Gestaltung, Hochkontrastmodus und die gestalteten Anzeige-Bausteine Eigenarbeit gewesen.':
		"What the implementation would have been like on the other bases: on React Aria fastest for calendar and table, but for React only and without any styling. On Ark UI with the most ready-made building blocks for Fink's own components, but without a table and without Angular. On Lion cross-framework and lightest, but without a table and with rework in the shadow DOM. On Base UI, in 1.9 too, without date picking and table. In every case styling, high-contrast mode and the styled display building blocks would have been in-house work.",
	'Zahlen in Kurzfassung, Fazit und Grenzen nach den Korrekturen nicht mehr deckungsgleich':
		'Figures in the summary, conclusion and limits no longer consistent after the corrections',
	'Zeilen (Untergrenze mit den 173 Zeilen Fink-Overrides auf der KoliBri-Seite). Gegen Modell B spricht, dass Ark UI viele Fink-Eigenkomponenten fertig mitbringt (Tour, Stepper, Inhaltsverzeichnis, Karussell, Bewertung, PIN- und Tag-Eingabe, Datei-Upload, Segment-Auswahl, Splitter); gegen Modell A, dass der Dialog der einfachste Vertreter seiner Art ist. Die Richtung ist in allen drei Modellen gleich.':
		"lines (lower bound with the 173 lines of Fink overrides on the KoliBri side). Against model B: Ark UI ships many of Fink's own components ready-made (tour, stepper, table of contents, carousel, rating, PIN and tag input, file upload, segmented control, splitter); against model A: the dialog is the simplest representative of its kind. The direction is the same in all three models.",
	'Zeilen eigenen Code und kostet dafür, mit einem Theme gemessen,': 'lines of own code and, measured with one theme, costs',
	'Zeilen messen Menge, nicht Mühe. Deshalb vier repräsentative Features im Detail: was jede Basis selbst liefert und welche Hürden der Nachbau tatsächlich nahm — die Stolpersteine sind die echten aus dem Experiment, von der Jury an den Nachbau-Quellen und Rohdaten nachgeprüft.':
		'Lines measure quantity, not effort. Hence four representative features in detail: what each base supplies itself and which hurdles the rebuild actually faced — the stumbling blocks are the real ones from the experiment, re-checked by the jury against the rebuild sources and raw data.',
	'Zeilen ohne Leerzeilen und Kommentare, erst nach einheitlicher Formatierung gezählt. Die KoliBri-Spalte zählt bei den vier 1:1-Bausteinen 0 (die Basis liefert sie, registriert unter dem Fink-Präfix) und beim Kalender die eigenen Quellen samt deutscher Texte und des ganzen Helfers utils/shared.ts (314); die Hochrechnung verteilt den Helfer nach tatsächlichen Importen und zählt deshalb 302. Ganz ohne Gestaltung ist die KoliBri-Spalte nicht: Fink legt 173 Zeilen Theme-Overrides über das Default-Theme von KoliBri (13 Theme-Einträge, Fink 0.1.6); sie stehen in Schritt 5. Der Bindestrich bei Tag-Eingabe/Datei-Upload: Diese frühere Prüfseite wurde nur auf KoliBri, React Aria und Lion gebaut. Kein Baustein: Base UI liefert keine Datumswahl; ein Nachbau wäre eine Neuentwicklung und kein Messwert.':
		"Lines without blank lines and comments, counted only after uniform formatting. The KoliBri column counts 0 for the four 1:1 building blocks (the base supplies them, registered under the Fink prefix) and for the calendar its own sources including German texts and the whole helper utils/shared.ts (314); the projection distributes the helper by actual imports and therefore counts 302. The KoliBri column is not entirely free of styling: Fink lays 173 lines of theme overrides over KoliBri's default theme (13 theme entries, Fink 0.1.6); they appear in step 5. The dash for tag input/file upload: this earlier test page was built only on KoliBri, React Aria and Lion. No building block: Base UI supplies no date picking; a rebuild would be a new development, not a measured value.",
	'Zeilen weniger eigenen Code als jede Headless-Basis — robust in drei Rechenmodellen, der Betrag hängt am Modell. Der Grund ist nicht bessere Logik, sondern dass KoliBri Gestaltung, Hochkontrastmodus, Rollen und Verkettung in 50 Bausteinen mitbringt.':
		'fewer lines of own code than any headless base — robust in three calculation models, the amount depends on the model. The reason is not better logic, but that KoliBri ships styling, high-contrast mode, roles and linking in 50 building blocks.',
	'Zentral behoben, überall angekommen: Korrekturen an Semantik und Übersetzungen ziehen in alle Komponenten und in jedes darauf gebaute System — zum Beispiel #11602 in 4.6.0, als eine gesetzte Übersetzung sämtliche Standardtexte ersetzte.':
		'Fixed centrally, arrives everywhere: corrections to semantics and translations flow into all components and into every system built on top — for example #11602 in 4.6.0, when a configured translation replaced all default texts.',
	'Zirkularität: Die Vorgabe ist KoliBris Verhalten, „53 von 53“ ist kein Qualitätsbeleg':
		"Circularity: the specification is KoliBri's behaviour, “53 of 53” is no proof of quality",
	'Zum Vergleich: React Aria': 'For comparison: React Aria',
	'Zwei KoliBri-Lücken kosteten Anpassungsarbeit: 37 Zeilen Farbauflösung, weil kol-badge Farben nur über vordefinierte Paletten annahm — seit Version 4 entbehrlich — und 144 von 175 CSS-Zeilen um kol-input-file, das die Dateiliste nicht mitbringt. Lions input-file liefert genau diese Bedien-UI mit.':
		"Two KoliBri gaps cost adaptation work: 37 lines of colour resolution because kol-badge accepted colours only via predefined palettes — obsolete since version 4 — and 144 of 175 CSS lines around kol-input-file, which does not ship the file list. Lion's input-file ships exactly this UI.",
	'Zählregeln, Hochrechnung, Reproduzierbarkeit': 'Counting rules, projection, reproducibility',
	'als Web Components, gegen': 'as web components, versus',
	'auf den Headless-Basen. Allein die leere Seite trägt 139 KB: das ganze Theme (93 KB gzip) und den Kern (36 KB).':
		'on the headless bases. The empty page alone carries 139 KB: the whole theme (93 KB gzip) and the core (36 KB).',
	'begründet oder teilweise begründet — präzisiert': 'justified or partly justified — clarified',
	'begründet — Nachmessung mit genau einem Theme': 'justified — re-measured with exactly one theme',
	'begründet — Optimierungsplan neu': 'justified — new optimisation plan',
	'begründet — Rechenfehler behoben': 'justified — calculation error fixed',
	'begründet — angeglichen': 'justified — aligned',
	'begründet — auf Finks Anforderungsprofil eingegrenzt': "justified — limited to Fink's requirement profile",
	'begründet — aus den Stärken gestrichen': 'justified — struck from the strengths',
	'begründet — beidseitig benannt': 'justified — named for both sides',
	'begründet — drei Modelle, Spanne statt Punktwert': 'justified — three models, range instead of point value',
	'begründet — korrigiert': 'justified — corrected',
	'begründet — neue Schwäche, Fix gemessen': 'justified — new weakness, fix measured',
	'begründet — offen benannt': 'justified — stated openly',
	'begründet — volle Seiten im Fazit': 'justified — full pages in the conclusion',
	'begründet — widersprach den Rohdaten': 'justified — contradicted the raw data',
	'breit, zum Beispiel Datum, Tag-Eingabe, Datei-Upload, Tour, Splitter, PIN-Eingabe, Karussell':
		'broad, e.g. date, tag input, file upload, tour, splitter, PIN input, carousel',
	'davon 1:1 von KoliBri': 'of which 1:1 from KoliBri',
	'englische Standardtexte, je Komponente überschreibbar': 'English default texts, overridable per component',
	'gemessen (Zeilen)': 'measured (lines)',
	geschätzt: 'estimated',
	'input-file-Befund stammt aus KoliBri 4.x': 'input-file finding stems from KoliBri 4.x',
	'kol-input-file mit Drop-Zone und Dateiliste.': 'kol-input-file with drop zone and file list.',
	'mit Overrides': 'with overrides',
	'nicht enthalten, Texte über Eigenschaften': 'not included, texts via properties',
	'teilweise begründet — Verhalten für 2 bis 4 von 15, ungestaltet': 'partly justified — behaviour for 2 to 4 of 15, unstyled',
	'teilweise begründet — ausgewiesen, ändert das Ergebnis nicht': 'partly justified — disclosed, does not change the result',
	'teilweise begründet — mit Prüfvermerk': 'partly justified — with review note',
	'teilweise begründet — präzisiert': 'partly justified — clarified',
	'tief, zum Beispiel Datum mit Zeitzonen, Tabelle, Drag & Drop, Virtualisierung': 'deep, e.g. date with time zones, table, drag & drop, virtualisation',
	'unbegründet — im Bericht bereits benannt': 'unfounded — already stated in the report',
	'Öffentlicher Träger (ITZBund), EUPL-Lizenz, laufendes BITV-orientiertes Prüfverfahren.':
		'Public owner (ITZBund), EUPL licence, ongoing BITV-oriented audit procedure.',
	'Ökosystem stärken: Beispiele, Starter, Rezepte, Sichtbarkeit.': 'Strengthen the ecosystem: examples, starters, recipes, visibility.',
	'„Keine Headless-Basis liefert einen Anzeige-Baustein“': '“No headless base supplies a display building block”',
	'„KoliBri ist nach diesen Messwerten die beste Basis“ ist zu stark': '“By these measurements KoliBri is the best base” is too strong',
	'„KoliBri lädt 514 KB“ rechnete KoliBri die Fink-Paketierung mit allen Themes zu':
		"“KoliBri loads 514 KB” attributed Fink's packaging with all themes to KoliBri",
	'„Kurze Wege beim Träger“ ist ein Selbstbeleg': '“Short routes to the owner” is self-evidence',
	'„sideEffects“ in @public-ui/components auf Loader und globales CSS begrenzen, damit die Komponentenmodule tree-shakebar werden (alternativ Unterpfade je Komponente im Adapter).':
		'Limit “sideEffects” in @public-ui/components to the loader and global CSS so that the component modules become tree-shakeable (alternatively per-component subpaths in the adapter).',
	'Schritt 6 · Pflegeanteil: wer die eigenen Zeilen dauerhaft verantwortet': 'Step 6 · Maintenance share: who owns the custom lines for good',
	'Zeilen zählen misst nur den Bau. Jede eigene Zeile bleibt danach bei Fink: Sie muss dauerhaft getestet, bei jedem Update der Basis erneut geprüft, bei Fehlern selbst behoben und gegenüber den Nutzenden verantwortet werden — für Richtigkeit und für Barrierefreiheit. Dieser Pflegeanteil endet nicht mit der Auslieferung, und er wächst mit jedem eigenen Baustein.':
		'Counting lines measures only the build. Every custom line then stays with Fink: it has to be tested for good, checked again with every update of the base, fixed in-house when it breaks and answered for towards the users — for correctness and for accessibility. This maintenance share does not end with the release, and it grows with every custom building block.',
	'Dauerhafte Aufgabe': 'Ongoing task',
	'KoliBri-Weg': 'KoliBri route',
	'Headless-Weg (jede Basis)': 'Headless route (each base)',
	'Bausteine, die Fink selbst baut, testet und verantwortet': 'Building blocks Fink builds, tests and owns itself',
	'{{anteil}} von {{alle}}': '{{anteil}} of {{alle}}',
	'Eigener Code, dauerhaft zu pflegen (Modelle A bis C)': 'Custom code to maintain for good (models A to C)',
	'{{zeilen}} Zeilen ({{mitOverrides}} mit Overrides)': '{{zeilen}} lines ({{mitOverrides}} with overrides)',
	'{{min}} bis {{max}} Zeilen': '{{min}} to {{max}} lines',
	'Gestaltung und Hochkontrastmodus prüfen': 'Checking styling and high-contrast mode',
	'173 Zeilen Overrides auf einem Theme, das KoliBri pflegt': '173 lines of overrides on a theme maintained by KoliBri',
	'vollständig eigen, in jedem Baustein': 'entirely in-house, in every building block',
	'Tests, die die Basis selbst pflegt': 'Tests the base maintains itself',
	'{{dateien}} Testdateien, rund {{unit}} Unit-Tests und {{e2e}} E2E-Prüfungen in {{komponenten}} Komponenten':
		'{{dateien}} test files, about {{unit}} unit tests and {{e2e}} end-to-end tests in {{komponenten}} components',
	'Verhalten der Basis; Gestaltung, Texte, Zusammenbau und Anzeige-Bausteine testet Fink':
		'The base’s behaviour; Fink tests styling, texts, assembly and display building blocks',
	'Barrierefreiheit (BITV) verantworten': 'Answering for accessibility (BITV)',
	'für die eigenen Bausteine; die übernommenen im Prüfverfahren des Trägers (läuft, Nachweis je Komponente steht aus)':
		'for its own building blocks; the adopted ones are in the maintainer’s audit process (ongoing, per-component evidence pending)',
	'für alle Bausteine': 'for all building blocks',
	'Brüche der Basis nachziehen': 'Following breaking changes of the base',
	'ja — Beispiel: KoliBri 5.0.0-beta.5 hat den Toast entfernt; Fink streicht useToast() und 32 Aufrufe auf der Website':
		'yes — example: KoliBri 5.0.0-beta.5 removed the toast; Fink drops useToast() and 32 calls on the website',
	'ja — dazu die eigene Gestaltungsschicht, wenn sich Struktur oder Zustände der Basis ändern':
		'yes — plus its own styling layer whenever the base’s structure or states change',
	'Testzahlen von KoliBri: develop vom 06.12.2026, Unit-Tests aus dem Lauf vom selben Tag. Auch die Headless-Bibliotheken testen ihr Verhalten selbst; was dort fehlt, ist die Schicht darüber, und die trägt Fink. Ein Pflegeaufwand in Personentagen ist nicht gemessen: Er hängt an Team, Prüftiefe und Update-Takt.':
		'KoliBri test figures: develop of 6 Dec 2026, unit tests from the run on the same day. The headless libraries test their own behaviour too; what is missing there is the layer on top, and Fink carries it. A maintenance effort in person-days is not measured: it depends on the team, the depth of testing and the update cadence.',
	'Was KI daran ändert — und was nicht': 'What AI changes about this — and what it does not',
	'Bauen ist billig geworden: Alle Nachbauten dieses Experiments sind KI-gestützt entstanden, mit Fink als Vorlage. Zeilen zu schreiben ist kein Engpass mehr — der Zeilenvergleich unterschätzt deshalb eher, was den Unterschied ausmacht.':
		'Building has become cheap: all rebuilds in this experiment were made with AI support, using Fink as the template. Writing lines is no longer the bottleneck — so the line comparison rather understates what makes the difference.',
	'Gewissheit entsteht dadurch nicht: Die Nachbauten haben bestanden, weil es eine geprüfte Vorlage gab, gegen die gemessen wurde. Ohne Vorlage muss ein Mensch festlegen, was richtig ist — fachlich, sprachlich und in der Bedienung.':
		'That does not create certainty: the rebuilds passed because there was a tested template to measure them against. Without a template, a person has to decide what is correct — in substance, in wording and in interaction.',
	'Automatische Prüfungen decken nur einen Teil ab: axe-core und Verhaltenstests finden technische Fehler. Ob ein Screenreader einen Ablauf verständlich ansagt, ob Fokus und Texte im echten Einsatz tragen, prüft ein Mensch — bei einer BITV-Prüfung gehören diese Prüfschritte dazu.':
		'Automated checks cover only part of it: axe-core and behaviour tests find technical faults. Whether a screen reader announces a flow understandably, and whether focus and texts hold up in real use, is checked by a person — these steps are part of a BITV audit.',
	'Verantwortung lässt sich nicht abgeben: Für Barrierefreiheit, Sicherheit und Fehlerbehebung steht das Team gerade, das den Code ausliefert — egal, wer oder was ihn geschrieben hat.':
		'Responsibility cannot be handed off: the team that ships the code answers for accessibility, security and fixes — no matter who or what wrote it.',
	'Wie viel Mensch einzuplanen ist:': 'How much human work to plan for:',
	'Der menschliche Anteil hängt nicht an den getippten Zeilen, sondern an den Bausteinen, die jemand fachlich vorgeben, durchsehen, mit Hilfsmitteln prüfen und freigeben muss — einmal beim Bau und wieder bei jedem Update der Basis. Auf dem KoliBri-Weg sind das {{eigen}} Bausteine, auf jeder Headless-Basis {{alle}} — rund doppelt so viele. Freiheit bei DOM und Gestaltung ist auf den Headless-Basen echt; bezahlt wird sie mit dieser dauerhaften Verantwortung, nicht nur mit dem Schreiben.':
		'The human share does not depend on the lines typed, but on the building blocks someone has to specify, review, test with assistive technology and approve — once when building and again with every update of the base. On the KoliBri route that is {{eigen}} building blocks, on every headless base {{alle}} — roughly twice as many. The freedom over DOM and styling on the headless bases is real; it is paid for with this lasting responsibility, not just with the writing.',
	'Nachtrag nach dem Kreuzverhör, auf Hinweis des Auftraggebers; nicht von der Jury geprüft. Zahlen aus der Hochrechnung (Schritt 4 und 5) und aus dem KoliBri-Repository.':
		'Added after the cross-examination at the client’s request; not reviewed by the jury. Figures from the projection (steps 4 and 5) and from the KoliBri repository.',
	'Pflege: Jede eigene Zeile bleibt bei Fink — getestet, bei jedem Update geprüft, verantwortet. Auf KoliBri trägt Fink {{eigen}} von {{alle}} Bausteinen selbst, auf jeder Headless-Basis alle. KI macht das Schreiben billig, die Prüfung durch Menschen und die Verantwortung nicht.':
		'Maintenance: every custom line stays with Fink — tested, checked with every update, owned. On KoliBri, Fink carries {{eigen}} of {{alle}} building blocks itself, on every headless base all of them. AI makes writing cheap, but not the human review or the responsibility.',
	'Weniger dauerhafte Verantwortung: Für 50 Bausteine pflegt KoliBri Tests, Gestaltung und Barrierefreiheit. Fink testet und verantwortet {{eigen}} statt {{alle}} Bausteine (Schritt 6).':
		'Less lasting responsibility: for 50 building blocks, KoliBri maintains tests, styling and accessibility. Fink tests and owns {{eigen}} instead of {{alle}} building blocks (step 6).',
};
