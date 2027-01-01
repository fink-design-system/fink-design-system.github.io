/** Englische Texte der Headless-Vergleich-Unterseite der KoliBri-Nachnutzung. */
export const headless: Record<string, string> = {
	'Headless-Vergleich': 'Headless comparison',
	Stichprobe: 'Sample',
	'5 Komponenten × 5 Basen': '5 components × 5 bases',
	'Stabil bestanden': 'Passed stably',
	von: 'of',
	Messstand: 'Measurement date',
	'Das Experiment': 'The experiment',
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
	'Geprüft wird je Komponente derselbe Satz von Verhaltensprüfungen — Aufbau, Tastatur, Auswahl und Meldungen — plus vier allgemeine Prüfungen: axe-core (WCAG 2.2 AA, EN 301 549, Best Practices), deutsche Texte, Reflow bei 320 Pixeln und keine Konsolenfehler. Die Prüfungen laufen dreimal ohne Wiederholungen; „bestanden“ heißt dreimal bestanden, sonst steht die Prüfung als schwankend oder fehlgeschlagen im Protokoll. Ausnahmen tragen einen Grund: „Baustein fehlt“ (die Basis hat nichts dafür), „Prüfstandsgrenze“ (der Prüfstand kann es nicht messen) oder „Abweichung“ (der Nachbau erfüllt die Vorgabe nicht; die Prüfung läuft und muss scheitern).':
		'Each component is checked by the same set of behaviour checks — structure, keyboard, selection and messages — plus four general checks: axe-core (WCAG 2.2 AA, EN 301 549, best practices), German texts, reflow at 320 pixels and no console errors. The checks run three times without retries; “passed” means passed three times, otherwise the check is listed as fluctuating or failed in the protocol. Exceptions carry a reason: “building block missing” (the base has nothing for it), “test-rig limit” (the rig cannot measure it) or “deviation” (the rebuild does not meet the specification; the check runs and is expected to fail).',
	'Was wäre, wenn Fink mit alternativen Headless-Bibliotheken umgesetzt worden wäre?': 'What if Fink had been built with alternative headless libraries?',
	'Die Basen im Vergleich': 'The bases compared',
	'Fünf Basen, dieselbe Aufgabe: das Verhalten von fünf Fink-Komponenten als Baustein mit Eigenschaften bereitstellen. Diese Tabelle zeigt, was jede Basis schon liefert, bevor der erste Baustein gebaut wird — die Messabschnitte darunter zeigen, was der Bau dann kostet.':
		'Five bases, the same task: provide the behaviour of five Fink components as building blocks with properties. This table shows what each base already ships before the first block is built — the measurement sections below show what building then costs.',
	'Mitgebracht von der Basis': 'Shipped by the base',
	'Version (Messstand)': 'Version (measurement date)',
	'Verhalten und Logik': 'Behaviour and logic',
	'Semantik und Verhalten in 50 von 97 Bausteinen, darunter die sortierbare Tabelle':
		'semantics and behaviour in 50 of 97 building blocks, including the sortable table',
	'Gestaltung, Layout, Hochkontrastmodus': 'Styling, layout, high-contrast mode',
	'Theme mit komplettem Layout, Hochkontrastmodus in jeder Komponente': 'theme with complete layout, high-contrast mode in every component',
	'nichts — das Design System baut und prüft es selbst': 'nothing — the design system builds and tests it itself',
	'Anzeige-Bausteine (Alert, Badge, Card und 12 weitere)': 'Display blocks (alert, badge, card and 12 more)',
	Übersetzungen: 'Translations',
	'integriert, erweiterbar': 'built in, extensible',
	'über 30 Sprachen': 'more than 30 languages',
	Frameworks: 'Frameworks',
	'Angular, Vue, React, reines HTML (Web Components)': 'Angular, Vue, React, plain HTML (web components)',
	React: 'React',
	'Angular, Vue, React, reines HTML (Web Components, Lit)': 'Angular, Vue, React, plain HTML (web components, Lit)',
	'Stärken und Schwächen von KoliBri': 'Strengths and weaknesses of KoliBri',
	'Das spricht für KoliBri': 'What speaks for KoliBri',
	'Datumswahl mit Markierungen, gesperrten Wochenenden und Grenzen': 'Date picking with markers, blocked weekends and bounds',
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
	'Die Seite der KoliBri-Variante zeigt die Fink-Komponenten, deshalb heißen die Dateien alle-fink.html und stichprobe/<komponente>-fink.html.':
		'The page of the KoliBri variant shows the Fink components, which is why the files are named alle-fink.html and stichprobe/<component>-fink.html.',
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
	Seite: 'Page',
	Komponenten: 'Components',
	'KoliBri (echt gezählt)': 'KoliBri (actually counted)',
	'Zusammengesetzte Eingaben (10)': 'Composite inputs (10)',
	'Datumswahl (2)': 'Date picking (2)',
	KoliBri: 'KoliBri',
	Summe: 'Total',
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
	'15 von 15, gestaltet': '15 of 15, styled',
	'16 Sprachen, vom Träger gepflegt': '16 languages, maintained by the owner',
	Adressat: 'Addressee',
	'Anzeige, Status und Layout (37)': 'Display, status and layout (37)',
	'Anzeige-Schicht': 'Display layer',
	'Automatisierbar ist nur ein Teil der WCAG-Kriterien. Ob ein Screenreader einen Baustein verständlich vorliest, ob die Bedienung mit Braillezeile oder Sprachsteuerung gelingt, erfasst der Prüfstand nicht; es gibt keine Prüfung mit Menschen, und alle Läufe laufen nur in Chromium. „Bestanden“ heißt darum genau dies: Dieser Prüfstand hat in drei Läufen nichts gefunden. Es ist kein Zertifikat. Für KoliBri steht daneben ein laufendes BITV-orientiertes Prüfverfahren des Trägers; React Aria gibt an, seine Komponenten mit Screenreadern zu testen. Beides ersetzt nicht die Prüfung der konkreten Anwendung.':
		'Only part of the WCAG criteria can be automated. Whether a screen reader reads a building block understandably, or whether operation with a braille display or voice control works, is not captured by the test rig; there is no testing with people, and all runs use Chromium only. “Passed” therefore means exactly this: this test rig found nothing in three runs. It is not a certificate. For KoliBri there is additionally an ongoing BITV-oriented audit by the owner; React Aria states that it tests its components with screen readers. Neither replaces testing the concrete application.',
	'Avatar und Fortschritt; ungestaltet': 'Avatar and progress; unstyled',
	'Avatar, Meter, Fortschritt, Toolbar; ungestaltet': 'Avatar, meter, progress, toolbar; unstyled',
	'Bedien-Bausteine aufnehmen, die Ark UI fertig mitbringt: Tag-Eingabe, Einmalcode, Segment-Auswahl, Splitter, Stepper, Tour, Bewertung, Karussell.':
		'Add the controls Ark UI ships ready-made: tag input, one-time code, segmented control, splitter, stepper, tour, rating, carousel.',
	'Beleg und Wirkung': 'Evidence and effect',
	'Breites Set für React, Vue, Solid oder Svelte: Ark UI. Tour, Splitter, PIN- und Tag-Eingabe inklusive, keine Tabelle.':
		'Broad set for React, Vue, Solid or Svelte: Ark UI. Tour, splitter, PIN and tag input included, no table.',
	'Code: Der KoliBri-Weg braucht für alle 97 Fink-Komponenten': 'Code: the KoliBri route needs, for all 97 Fink components,',
	'Das Muster über alle vier Features: Die Logik ist bei React Aria, Lion und Ark UI oft fertig — die Mühe steckt in den Rändern (Rollen, Verkettung, Fokusführung) und in der Gestaltung, und genau die liefert KoliBri in jeder Komponente mit. Ein Teil dieser Ränder ist allerdings Vorgabe von KoliBri (etwa die alarmierende Rolle), nicht Pflicht der WCAG.':
		"The pattern across all four features: the logic is often ready-made in React Aria, Lion and Ark UI — the effort lies in the edges (roles, linking, focus management) and in the styling, and that is exactly what KoliBri supplies in every component. Part of these edges, however, is KoliBri's specification (such as the alerting role), not a WCAG requirement.",
	'Datumswahl als Kernbaustein: Kalender-Raster mit Markierungen, Sperrtagen und Grenzen in kol-input-date.':
		'Date picking as a core building block: calendar grid with markers, blocked days and bounds in kol-input-date.',
	'Ein React-Team mit Schwerpunkt Datum und Tabellen und eigenem Design-Team: React Aria. Die tiefste Logik; Gestaltung und alle Anzeige-Bausteine entstehen in Eigenregie.':
		'A React team focused on dates and tables with its own design team: React Aria. The deepest logic; styling and all display building blocks are built in-house.',
	'Einzelne Komponente': 'Single component',
	'Erwartetes Bild:': 'Expected picture:',
	Fink: 'Fink',
	'Formulare, Kalender und Datumswahl, Overlays, Combobox, Datei-Upload': 'Forms, calendar and date picking, overlays, combobox, file upload',
	'Gemeinde (GitHub-Sterne)': 'Community (GitHub stars)',
	'Gesamt (Modell A)': 'Total (model A)',
	'Gestaltete Anzeige-Bausteine: Alert, Badge, Card und 12 weitere sind einfach da. Headless-Basen liefern für höchstens vier davon ungestaltetes Verhalten.':
		'Styled display building blocks: Alert, Badge, Card and 12 more are simply there. Headless bases provide unstyled behaviour for at most four of them.',
	'Grundbausteine samt Combobox und Einmalcode-Feld, keine Datumswahl, keine Tabelle':
		'Basic building blocks including combobox and one-time code field, no date picking, no table',
	Hebel: 'Lever',
	'Heute ist „geprüft“ ein laufendes Verfahren, kein Nachweis je Komponente; React Aria dokumentiert Tests mit Screenreadern.':
		'Today “audited” is an ongoing procedure, not a per-component proof; React Aria documents screen reader tests.',
	'Icon und Fortschritt; ungestaltet': 'Icon and progress; unstyled',
	Idee: 'Idea',
	'Idee: Fokus- und Tastaturmuster (Fokusfalle, Roving Tabindex) als exportierte Helfer.':
		'Idea: focus and keyboard patterns (focus trap, roving tabindex) as exported helpers.',
	Import: 'Import',
	'Ist KoliBri die bessere Basis für Fink?': 'Is KoliBri the better base for Fink?',
	'KoliBri: fertig (table-stateful), 0 eigene Zeilen — mit Blättern, Auswahl und Spalteneinstellungen, die der Nachbau nicht abbildet.':
		'KoliBri: ready-made (table-stateful), 0 own lines — with paging, selection and column settings that the rebuild does not reproduce.',
	'KoliBri: fertig, 0 eigene Zeilen.': 'KoliBri: ready-made, 0 own lines.',
	'Leere Seite (Grundlast)': 'Empty page (baseline)',
	'Lion: Overlay-System fertig; der Dialog trägt seine Rolle am Host-Element (axe-Befund aria-allowed-role, im Nachbau behoben) und schließt über die Eigenschaft opened, nicht über eine Methode. 50 Zeilen.':
		'Lion: overlay system ready-made; the dialog carries its role on the host element (axe finding aria-allowed-role, fixed in the rebuild) and closes via the opened property, not a method. 50 lines.',
	'Mehr geladen, KoliBri mit einem Theme': 'Loaded on top, KoliBri with one theme',
	'Mehraufwand Headless (Zeilen)': 'Additional headless effort (lines)',
	'Mehraufwand der Headless-Basen: Modell A': 'Additional effort of the headless bases: model A',
	'Modell A (Bericht)': 'Model A (report)',
	'Modell B (einheitlich)': 'Model B (uniform)',
	'Modell C (Headless-freundlich)': 'Model C (headless-friendly)',
	'Nicht gemessen.': 'Not measured.',
	'Offen benannt:': 'Stated openly:',
	Prio: 'Priority',
	Prozess: 'Process',
	'Prüfnachweis: Das BITV-orientierte Verfahren läuft, ein veröffentlichter Nachweis je Komponente fehlt; React Aria dokumentiert Screenreader-Tests je Komponente.':
		'Audit evidence: the BITV-oriented procedure is running, a published per-component proof is missing; React Aria documents screen reader tests per component.',
	'Prüfnachweise veröffentlichen: Screenreader-Matrix je Komponente und Abschluss des BITV-orientierten Verfahrens.':
		'Publish audit evidence: a screen reader matrix per component and completion of the BITV-oriented procedure.',
	'React Aria: Sortierlogik fertig; die Tabelle ist ein Raster mit einem Tab-Stopp, die Kopfzellen werden mit Pfeiltasten erreicht. Alle neun Prüfungen bestehen, auch die Fokusanzeige im Hochkontrastmodus. 102 Zeilen.':
		'React Aria: sorting logic ready-made; the table is a grid with one tab stop, the header cells are reached with arrow keys. All nine checks pass, including the focus indicator in high-contrast mode. 102 lines.',
	'React Aria: Validierung fertig; FieldError verkettet die Meldung, filtert aber die Rolle heraus — weil die Vorgabe eine alarmierende Meldung verlangt, ist sie ein eigenes alert-Element. 86 Zeilen.':
		'React Aria: validation ready-made; FieldError links the message but filters out the role — because the specification demands an alerting message, it is a separate alert element. 86 lines.',
	'React, Vue, Solid, Svelte': 'React, Vue, Solid, Svelte',
	'Schmaleres Set bei zusammengesetzten Eingaben: Ark UI bringt Tag-Eingabe, Einmalcode, Datei-Upload, Segment-Auswahl, Splitter, Stepper, Tour und Karussell fertig mit; auf KoliBri sind das Fink-Eigenbauten.':
		'Narrower set for composite inputs: Ark UI ships tag input, one-time code, file upload, segmented control, splitter, stepper, tour and carousel ready-made; on KoliBri these are Fink in-house builds.',
	'Schritt 5 · Gesamtbild: eigener Code in drei Modellen': 'Step 5 · Overall picture: own code in three models',
	'Sensitivität: drei Modelle': 'Sensitivity: three models',
	Status: 'Status',
	'Theme-Stile je Komponente nachladen statt das ganze Theme beim Registrieren.': 'Load theme styles per component instead of the whole theme at registration.',
	Variante: 'Variant',
	'Verhalten für Meter, Fortschritt, Toolbar, Überschrift; ungestaltet': 'Behaviour for meter, progress, toolbar, heading; unstyled',
	Verhaltensarten: 'Behaviour kinds',
	'Vier Framework-Welten mit einem gestalteten Set: Web Components laufen in Angular, Vue, React und reinem HTML. Lion ist ebenfalls framework-übergreifend (ohne Gestaltung), Ark UI deckt React, Vue, Solid und Svelte ab (ohne Angular); React Aria und Base UI binden an React.':
		'Four framework worlds with one styled set: web components run in Angular, Vue, React and plain HTML. Lion is cross-framework too (without styling), Ark UI covers React, Vue, Solid and Svelte (without Angular); React Aria and Base UI are tied to React.',
	'Was ein einzelner Import aus dem React-Adapter lädt': 'What a single import from the React adapter loads',
	'Web Components mit Formular-Fokus und kleiner Lade-Größe: Lion. Robust in allen Frameworks, schmaler im Set.':
		'Web components with a forms focus and small load size: Lion. Robust in all frameworks, narrower in its set.',
	'Zeilen weniger eigenen Code als jede Headless-Basis — robust in drei Rechenmodellen, der Betrag hängt am Modell. Der Grund ist nicht bessere Logik, sondern dass KoliBri Gestaltung, Hochkontrastmodus, Rollen und Verkettung in 50 Bausteinen mitbringt.':
		'fewer lines of own code than any headless base — robust in three calculation models, the amount depends on the model. The reason is not better logic, but that KoliBri ships styling, high-contrast mode, roles and linking in 50 building blocks.',
	'breit, zum Beispiel Datum, Tag-Eingabe, Datei-Upload, Tour, Splitter, PIN-Eingabe, Karussell':
		'broad, e.g. date, tag input, file upload, tour, splitter, PIN input, carousel',
	'davon 1:1 von KoliBri': 'of which 1:1 from KoliBri',
	'englische Standardtexte, je Komponente überschreibbar': 'English default texts, overridable per component',
	'gemessen (Zeilen)': 'measured (lines)',
	'kol-input-file mit Drop-Zone und Dateiliste.': 'kol-input-file with drop zone and file list.',
	'mit Overrides': 'with overrides',
	'nicht enthalten, Texte über Eigenschaften': 'not included, texts via properties',
	'tief, zum Beispiel Datum mit Zeitzonen, Tabelle, Drag & Drop, Virtualisierung': 'deep, e.g. date with time zones, table, drag & drop, virtualisation',
	'Öffentlicher Träger (ITZBund), EUPL-Lizenz, laufendes BITV-orientiertes Prüfverfahren.':
		'Public owner (ITZBund), EUPL licence, ongoing BITV-oriented audit procedure.',
	'Ökosystem stärken: Beispiele, Starter, Rezepte, Sichtbarkeit.': 'Strengthen the ecosystem: examples, starters, recipes, visibility.',
	'Schritt 6 · Pflegeanteil: wer die eigenen Zeilen dauerhaft verantwortet': 'Step 6 · Maintenance share: who owns the custom lines for good',
	'Zeilen zählen misst nur den Bau. Jede eigene Zeile bleibt danach bei Fink: Sie muss dauerhaft gepflegt, bei jedem Update der Basis erneut geprüft, bei Fehlern selbst behoben und gegenüber den Nutzenden verantwortet werden — für Richtigkeit und für Barrierefreiheit. Dieser Pflegeanteil endet nicht mit der Auslieferung, und er wächst mit jedem eigenen Baustein.':
		'Counting lines measures only the build. Every custom line then stays with Fink: it has to be maintained for good, checked again with every update of the base, fixed in-house when it breaks and answered for towards the users — for correctness and for accessibility. This maintenance share does not end with the release, and it grows with every custom building block.',
	'Dauerhafte Aufgabe': 'Ongoing task',
	'KoliBri-Weg': 'KoliBri route',
	'Headless-Weg (jede Basis)': 'Headless route (each base)',
	'Eigener Code, dauerhaft zu pflegen (Modelle A bis C)': 'Custom code to maintain for good (models A to C)',
	'{{zeilen}} Zeilen ({{mitOverrides}} mit Overrides)': '{{zeilen}} lines ({{mitOverrides}} with overrides)',
	'{{min}} bis {{max}} Zeilen': '{{min}} to {{max}} lines',
	'Gestaltung und Hochkontrastmodus prüfen': 'Checking styling and high-contrast mode',
	'vollständig eigen, in jedem Baustein': 'entirely in-house, in every building block',
	'für die eigenen Bausteine; die übernommenen im Prüfverfahren des Trägers (läuft, Nachweis je Komponente steht aus)':
		'for its own building blocks; the adopted ones are in the maintainer’s audit process (ongoing, per-component evidence pending)',
	'für alle Bausteine': 'for all building blocks',
	'Brüche der Basis nachziehen': 'Following breaking changes of the base',
	'ja — dazu die eigene Gestaltungsschicht, wenn sich Struktur oder Zustände der Basis ändern':
		'yes — plus its own styling layer whenever the base’s structure or states change',
	'Alle Zeilen ohne Tests: Gezählt sind nur die Quellen der Bausteine (Logik, Gestaltung, Helfer und deutsche Texte), ohne Leerzeilen und Kommentare. Die Headless-Bibliotheken pflegen ihr Verhalten selbst; was dort fehlt, ist die Schicht darüber, und die trägt Fink. Ein Pflegeaufwand in Personentagen ist nicht gemessen: Er hängt an Team, Prüftiefe und Update-Takt.':
		'All lines without tests: only the sources of the building blocks are counted (logic, styling, helpers and German texts), without blank lines and comments. The headless libraries maintain their own behaviour; what is missing there is the layer on top, and Fink carries it. A maintenance effort in person-days is not measured: it depends on the team, the depth of testing and the update cadence.',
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
	'ja, für die übernommenen Bausteine': 'yes, for the adopted building blocks',
	'KoliBri pur, React-Adapter': 'KoliBri alone, React adapter',
	'KoliBri pur, Web Components': 'KoliBri alone, web components',
	gemessen: 'measured',
	'gemessen (Theme), Wirkung geschätzt': 'measured (theme), effect estimated',
	'Größter Eigenbaustein von Fink ({{fink}} Zeilen); React Aria, Lion und Ark UI liefern die Logik ({{min}} bis {{max}} Zeilen Nachbau).':
		"Fink's largest own building block ({{fink}} lines); React Aria, Lion and Ark UI ship the logic ({{min}} to {{max}} lines to rebuild).",
	'Finks zusammengesetzte Eingaben kosten {{zeilen}} eigene Zeilen in sechs Komponenten. Für Einmalcode, Segment-Auswahl, Bewertung und Splitter gibt es Issues; Tag-Eingabe, Stepper, Tour und Karussell haben keins.':
		'Fink’s composite inputs cost {{zeilen}} lines of own code across six components. One-time code, segmented choice, rating and splitter have issues; tag input, stepper, tour and carousel have none.',
	'{{kolibri}} Sterne gegen {{min}} bis {{max}}.': '{{kolibri}} stars against {{min}} to {{max}}.',
	'Die Spielregeln: Die Vorgabe ist das Verhalten der Fink-Komponente. Alle Nachbauten übernehmen dieselben deutschen Texte und dieselbe Tastaturbedienung und stehen in den Fink-Tokens. Gezählt wird der Baustein (Logik, Gestaltung, interne Bedienwörter), nicht die anwendende Seite und keine Tests; der Code wird erst nach einheitlicher Formatierung gezählt, und der Fink-Code am selben Tag wie die geladenen Pakete ({{tag}}).':
		'The rules: the specification is the behaviour of the Fink component. All rebuilds adopt the same German texts and the same keyboard operation and use the Fink tokens. What counts is the building block (logic, styling, internal control words), not the consuming page and no tests; code is counted only after uniform formatting, and the Fink code at the same tag as the loaded packages ({{tag}}).',
	'Versionen:': 'Versions:',
	'Zeilen ohne Tests, ohne Leerzeilen und Kommentare, erst nach einheitlicher Formatierung gezählt. Die KoliBri-Spalte zählt bei den vier 1:1-Bausteinen 0 (die Basis liefert sie, registriert unter dem Fink-Präfix) und beim Kalender die eigenen Quellen samt deutscher Texte und des ganzen Helfers utils/shared.ts ({{kalender}}); die Hochrechnung verteilt den Helfer nach tatsächlichen Importen und zählt deshalb weniger. Ganz ohne Gestaltung ist die KoliBri-Spalte nicht: Fink legt {{overrides}} Zeilen Theme-Overrides über das Default-Theme von KoliBri ({{eintraege}} Theme-Einträge); sie stehen in Schritt 5. Tag-Eingabe und Datei-Upload sind eine zusätzliche Prüfseite, nur auf KoliBri, React Aria und Lion gebaut; die KoliBri-Spalte zählt dort Tag-Eingabe, Chip, Datei-Upload und die genutzten Helfer samt Texten. Kein Baustein: Base UI liefert keine Datumswahl; ein Nachbau wäre eine Neuentwicklung und kein Messwert.':
		"Lines without tests, blank lines and comments, counted only after uniform formatting. The KoliBri column counts 0 for the four 1:1 building blocks (the base ships them, registered under the Fink prefix) and, for the calendar, its own sources including German texts and the whole helper utils/shared.ts ({{kalender}}); the projection distributes the helper by actual imports and therefore counts less. The KoliBri column is not entirely free of styling: Fink puts {{overrides}} lines of theme overrides on top of KoliBri's default theme ({{eintraege}} theme entries); they appear in step 5. Tag input and file upload are an additional test page, built only on KoliBri, React Aria and Lion; there the KoliBri column counts tag input, chip, file upload and the helpers used, including texts. No building block: Base UI ships no date picker; a rebuild would be new development, not a measurement.",
	'Woher der Abstand kommt': 'Where the gap comes from',
	'KoliBri selbst: Als Web Components lädt die volle Seite {{kolibri}} gegen {{min}} bis {{max}} auf den Headless-Basen. Den größten Teil der Grundlast trägt das Theme.':
		'KoliBri itself: as web components, the full page loads {{kolibri}} against {{min}} to {{max}} on the headless bases. The theme accounts for most of the base load.',
	'@public-ui/components und @fink-ui/components erklären Seiteneffekte nur für Loader, Einstiegsmodule und globales CSS. Der Bundler darf deshalb Komponentenmodule verwerfen, die eine Seite nicht nutzt. Die Probe baut jeweils nur einen Import und zählt, was statisch mitkommt:':
		'@public-ui/components and @fink-ui/components declare side effects only for the loader, entry modules and global CSS. The bundler may therefore drop component modules a page does not use. The probe builds a single import each time and counts what comes along statically:',
	'geladen (gzip)': 'loaded (gzip)',
	Komponentenklassen: 'Component classes',
	'Die Vue- und Angular-Adapter sind gleich gebaut, aber nicht gemessen.': 'The Vue and Angular adapters are built the same way but were not measured.',
	'Je Art der Mittelwert der Stichprobe (auf ganze Zeilen gerundet) mal die Zahl der Komponenten der Art. Die Spalte „KoliBri (echt gezählt)“ ist keine Schätzung: Jede der {{eigen}} eigenen Fink-Komponenten wurde einzeln gezählt (Tag {{tag}}, ohne Tests), gemeinsame Helfer und deutsche Texte nach tatsächlichen Importen verteilt — sie steht als Gegenprobe zu den Schätzungen der anderen Spalten. „≥“ heißt: Es gibt offene Posten — Arten, für die diese Basis keinen Messwert hat. Nichts wird auf 0 oder pauschal weitergerechnet, was nicht gemessen wurde.':
		"Per kind, the sample mean (rounded to whole lines) times the number of components of that kind. The column “KoliBri (actually counted)” is not an estimate: each of Fink's {{eigen}} own components was counted individually (tag {{tag}}, without tests), with shared helpers and German texts distributed by actual imports — it serves as a cross-check against the estimates in the other columns. “≥” means there are open items — kinds for which this base has no measurement. Nothing that was not measured is set to 0 or extrapolated across the board.",
	offen: 'open',
	'Die Hochrechnung lässt die größten Arten offen. Diese Rechnung vervollständigt sie: offene Zusammengesetzte Eingaben wie auf React Aria und Lion, offene Datumswahl wie der Eigenbau auf KoliBri, die 22 eigenen Anzeige-Bausteine wie auf KoliBri gezählt. Die Basis-Bibliothek selbst ist nicht eingerechnet. Modell A ist das Modell des Berichts: die 15 übernommenen Anzeige-Bausteine zum Mittel der eigenen ({{zeilen}} Zeilen).':
		"The projection leaves the largest kinds open. This calculation completes it: open composite inputs as on React Aria and Lion, an open date picker like the own build on KoliBri, the 22 own display building blocks counted as on KoliBri. The base library itself is not included. Model A is the report's model: the 15 adopted display building blocks at the mean of the own ones ({{zeilen}} lines).",
	'Modell A hat eine Schwäche: Es rechnet die eigenen Fink-Komponenten auf der Headless-Seite zum Preis eines einfachen Vertreters (Tour zum Preis eines Dialogs, Transfer-Liste zum Preis einer Tabelle). Modell B rechnet einheitlich — eigene Komponenten kosten auf jeder Basis so viel wie auf KoliBri. Modell C ist Headless-freundlich — die 15 übernommenen Anzeige-Bausteine kosten nur so viel wie ein Pflichtfeld.':
		"Model A has a weakness: on the headless side it prices Fink's own components at the cost of a simple representative (a tour at the price of a dialog, a transfer list at the price of a table). Model B prices uniformly — own components cost as much on every base as on KoliBri. Model C is headless-friendly — the 15 adopted display building blocks cost only as much as a required field.",
	'Zeilen (Untergrenze mit den {{overrides}} Zeilen Fink-Overrides auf der KoliBri-Seite). Gegen Modell B spricht, dass Ark UI viele Fink-Eigenkomponenten fertig mitbringt (Tour, Stepper, Inhaltsverzeichnis, Karussell, Bewertung, PIN- und Tag-Eingabe, Datei-Upload, Segment-Auswahl, Splitter); gegen Modell A, dass der Dialog der einfachste Vertreter seiner Art ist. Die Richtung ist in allen drei Modellen gleich.':
		"lines (lower bound including the {{overrides}} lines of Fink overrides on the KoliBri side). Against model B: Ark UI ships many of Fink's own components ready-made (tour, stepper, table of contents, carousel, rating, PIN and tag input, file upload, segmented control, splitter); against model A: the dialog is the simplest representative of its kind. The direction is the same in all three models.",
	'{{zeilen}} Zeilen Overrides auf einem Theme, das KoliBri pflegt': '{{zeilen}} lines of overrides on a theme that KoliBri maintains',
	'KoliBri: liefert nichts; Fink baute die Monatsansicht komplett selbst ({{zeilen}} Zeilen) — der größte eigene Baustein der Stichprobe.':
		'KoliBri: ships nothing; Fink built the month view entirely itself ({{zeilen}} lines) — the largest own building block in the sample.',
	'Gegenüber den vier Headless-Basen, je mit Beleg aus der Messung:': 'Compared with the four headless bases, each backed by the measurement:',
	'Weniger eigener Code: {{uebernommen}} der {{alle}} Bausteine kommen 1:1 von KoliBri; über alle Komponenten spart der KoliBri-Weg je nach Modell {{min}} bis {{max}} Zeilen.':
		'Less own code: {{uebernommen}} of the {{alle}} building blocks come 1:1 from KoliBri; across all components the KoliBri route saves {{min}} to {{max}} lines depending on the model.',
	'Gestaltung, Layout und Hochkontrastmodus sind fertig in jeder Komponente. Keine Headless-Basis liefert Gestaltung.':
		'Styling, layout and high-contrast mode are ready in every component. No headless base ships styling.',
	'Tree-shakebar: Ein einzelner Import lädt {{kb}} und {{klassen}} Komponentenklassen; ungenutzte Komponenten verwirft der Bundler.':
		'Tree-shakeable: a single import loads {{kb}} and {{klassen}} component classes; the bundler drops unused components.',
	'Keine Datumswahl: Der Kalender ist der größte eigene Fink-Baustein ({{zeilen}} Zeilen samt Texten und Helfer). Drei der vier Headless-Basen liefern die Logik dafür fertig; nur Base UI nicht.':
		"No date picker: the calendar is Fink's largest own building block ({{zeilen}} lines including texts and helper). Three of the four headless bases ship the logic ready-made; only Base UI does not.",
	'Kleinste Gemeinde im Vergleich: {{kolibri}} GitHub-Sterne gegen {{lion}} (Lion), {{ark}} (Ark UI), {{base}} (Base UI) und {{aria}} (React Aria); weniger Beispiele und community-gepflegte Lösungen.':
		'Smallest community in the comparison: {{kolibri}} GitHub stars against {{lion}} (Lion), {{ark}} (Ark UI), {{base}} (Base UI) and {{aria}} (React Aria); fewer examples and community-maintained solutions.',
	Optimierungsplan: 'Optimisation plan',
	'Wie die Umsetzung auf den anderen Basen gewesen wäre: Auf React Aria am schnellsten bei Kalender und Tabelle, aber nur für React und ohne jede Gestaltung. Auf Ark UI mit den meisten fertigen Bausteinen für Finks Eigenkomponenten, aber ohne Tabelle und ohne Angular. Auf Lion framework-übergreifend und am leichtesten, aber ohne Tabelle und mit Nacharbeit im Schatten-DOM. Auf Base UI ohne Datumswahl und Tabelle. In jedem Fall wären Gestaltung, Hochkontrastmodus und die gestalteten Anzeige-Bausteine Eigenarbeit gewesen.':
		"What implementation on the other bases would have looked like: on React Aria fastest for calendar and table, but React only and without any styling. On Ark UI with the most ready-made building blocks for Fink's own components, but without a table and without Angular. On Lion cross-framework and lightest, but without a table and with rework in the shadow DOM. On Base UI without date picker and table. In every case, styling, high-contrast mode and the styled display building blocks would have been own work.",
	'Grundbausteine in React: Base UI. Datumswahl und Tabelle fehlen.': 'Basic building blocks in React: Base UI. Date picker and table are missing.',
	'Die Hochrechnung hängt am Modell: {{min}} bis {{max}} Zeilen Mehraufwand über drei Modelle. Offene Posten: Zusammengesetzte Eingaben (Ark UI, Base UI), Datumswahl (Base UI), gestaltete Anzeige-Bausteine (alle Headless-Basen).':
		'The projection depends on the model: {{min}} to {{max}} lines of extra effort across three models. Open items: composite inputs (Ark UI, Base UI), date picker (Base UI), styled display building blocks (all headless bases).',
	'Nächster Schritt: TanStack Table als Spezialist für die Tabelle; Verhaltensprüfungen für KoliBri pur.':
		'Next step: TanStack Table as a table specialist; behaviour tests for KoliBri alone.',
	'Quelle: experiments/basis-vergleich (STICHPROBE.md, results/), Messstand {{stand}}, Fink-Quellen am Tag {{tag}}.':
		'Source: experiments/basis-vergleich (STICHPROBE.md, results/), measured on {{stand}}, Fink sources at tag {{tag}}.',
	'Frühere Messstände und das Protokoll der Fachjury liegen zur Orientierung in berichte/headless-jury; sie sind nicht Teil dieses Berichts.':
		"Earlier measurements and the expert jury's protocol are kept for orientation in berichte/headless-jury; they are not part of this report.",
	'+ ein Baustein': '+ one building block',
	'+ alle vier Bausteine': '+ all four building blocks',
	'Alle fünf Basen liegen als startbare Seiten im Experiment (experiments/basis-vergleich). Jede Seite zeigt die Komponenten in den Fink-Tokens mit dem Ereignisprotokoll des Prüfstands. Die Referenzseiten von KoliBri pur liegen unter ein-theme/ (React-Adapter), ein-theme-ce/ (React-Adapter ohne Lazy-Loader) und ein-theme-wc/ (Web Components).':
		"All five bases are available as runnable pages in the experiment (experiments/basis-vergleich). Each page shows the components in the Fink tokens with the test bench's event log. The KoliBri-alone reference pages are under ein-theme/ (React adapter), ein-theme-ce/ (React adapter without lazy loader) and ein-theme-wc/ (web components).",
	'Barrierefreiheit verantworten': 'Owning accessibility',
	'Beim eigenen Code ja, in allen drei Modellen. Das gilt für Finks Anforderungsprofil — vier Framework-Welten, hoher Anspruch an Barrierefreiheit, ein breites gestaltetes Set. Für ein reines React-Produkt mit eigenem Design-Team ist das Urteil ausdrücklich nicht gefällt. Der Unterschied liegt darin, wer welche Arbeit übernimmt: KoliBri übernimmt Gestaltung und Barrierefreiheits-Ränder, die Headless-Basen die tiefere Widget-Logik.':
		"For own code, yes, in all three models. This holds for Fink's requirements profile — four framework worlds, high accessibility demands, a broad styled set. For a pure React product with its own design team, no verdict is given. The difference lies in who takes on which work: KoliBri takes on styling and the accessibility edges, the headless bases the deeper widget logic.",
	'Der React-Weg: KoliBri mit React-Adapter lädt {{aufschlag}} mehr als die Web Components. {{doppelt}} davon entstehen, weil KoliBri zweimal ankommt: Der Lazy-Loader lädt die Komponenten, und der Adapter importiert sie ein zweites Mal aus dem Custom-Elements-Build. Ohne Lazy-Loader, wie es KoliBris Anleitung für Adapter vorsieht, lädt dieselbe Seite {{ohne}}. Der Rest ({{rest}}) ist vor allem die React-Laufzeit, die die Headless-Basen für React ebenso tragen.':
		"The React route: KoliBri with the React adapter loads {{aufschlag}} more than the web components. {{doppelt}} of that comes from KoliBri arriving twice: the lazy loader loads the components, and the adapter imports them a second time from the custom elements build. Without the lazy loader, as KoliBri's guide intends for adapters, the same page loads {{ohne}}. The rest ({{rest}}) is mainly the React runtime, which the headless bases for React carry as well.",
	'Der menschliche Anteil hängt nicht an den getippten Zeilen, sondern an dem, was jemand fachlich vorgeben, durchsehen, mit Hilfsmitteln prüfen und freigeben muss — einmal beim Bau und wieder bei jedem Update der Basis. Auf dem KoliBri-Weg betrifft das vor allem die {{eigen}} eigenen Bausteine; die {{uebernommen}} übernommenen bringt KoliBri gestaltet und geprüft mit. Auf einer Headless-Basis betrifft es jeden der {{alle}} Bausteine, auch wenn die Basis das Verhalten liefert, denn Gestaltung, Hochkontrastmodus und Ränder sind dort eigen. Freiheit bei DOM und Gestaltung ist auf den Headless-Basen echt; bezahlt wird sie mit dieser dauerhaften Verantwortung, nicht nur mit dem Schreiben.':
		'The human share does not depend on typed lines but on what someone must specify, review, test with assistive technology and approve — once when building and again with every update of the base. On the KoliBri route this mainly concerns the {{eigen}} own building blocks; KoliBri delivers the {{uebernommen}} adopted ones styled and tested. On a headless base it concerns every one of the {{alle}} building blocks, even where the base supplies the behaviour, because styling, high-contrast mode and edges are your own there. Freedom over DOM and styling is real on the headless bases; it is paid for with this lasting responsibility, not just with writing.',
	'Die Frage dahinter: Das gängige Modell „Headless-Bibliothek für Verhalten, eigenes CSS für Gestaltung“ gilt als der schnellere Weg. Für ein Design System mit 97 Komponenten, mehreren Frameworks und hohem Anspruch an Barrierefreiheit stimmt das vielleicht nicht. Fünf Komponenten aus fünf interaktiven Arten wurden deshalb je Basis als Baustein mit Eigenschaften neu gebaut:':
		'The question behind it: the common model of a headless library for behaviour and your own CSS for styling is considered the faster route. For a design system with 97 components, several frameworks and high accessibility demands that may not hold. Five components from five interactive kinds were therefore rebuilt per base as building blocks with properties:',
	'Die Grundlast zahlt jede Seite einmal. Was darüber hinaus dazukommt, zeigt der Zuwachs gegenüber der leeren Seite: für einen einzelnen Baustein (kleinster bis größter der vier) und für die volle Seite mit allen vier.':
		'Every page pays the base load once. What comes on top is shown by the increase over the empty page: for a single building block (smallest to largest of the four) and for the full page with all four.',
	'Farbübergänge im Default-Theme entschärfen: color aus transition-property nehmen; Zustände, die Vorder- und Hintergrund tauschen, ohne oder mit höchstens 100 ms Übergang; bei prefers-reduced-motion: reduce überall transition: none.':
		'Defuse colour transitions in the default theme: remove color from transition-property; states that swap foreground and background get no transition or at most 100 ms; with prefers-reduced-motion: reduce, transition: none everywhere.',
	'Feste innere Struktur als Strategie: Das Innere einer kol-Komponente ist nicht austauschbar. So setzt KoliBri Barrierefreiheit früh und verbindlich durch (Shift Left): Wer KoliBri einsetzt, kann Rollen, Verkettung und Tastaturführung nicht versehentlich brechen. KoliBri konzentriert sich deshalb auf Komponenten, deren barrierefreie Umsetzung sich so festlegen lässt. Der Preis: Gestaltungswünsche jenseits von Theme und Varianten lassen sich nicht im Inneren der Komponente lösen.':
		'Fixed inner structure as a strategy: the inside of a kol component cannot be swapped. This lets KoliBri enforce accessibility early and bindingly (shift left): whoever uses KoliBri cannot accidentally break roles, linking and keyboard handling. KoliBri therefore focuses on components whose accessible implementation can be pinned down this way. The price: styling wishes beyond theme and variants cannot be solved inside the component.',
	'Fink und dieser Bericht entstehen im Umfeld des KoliBri-Teams; jede Aussage zugunsten von KoliBri ist an Rohdaten des Experiments belegt.':
		"Fink and this report come from the KoliBri team's environment; every statement in KoliBri's favour is backed by raw data from the experiment.",
	'Gezählt sind {{gezaehlt}} Zeilen, davon gehen {{mehr}} über die gemeinsame Vorgabe hinaus: Sprachwechsel zur Laufzeit ({{sprache}}), ein Chip, der auch als umschaltbarer Filter mit Anzahl und Icons dient ({{chip}}), und Farbhelfer, die andere Fink-Komponenten nutzen ({{helfer}}). Bei gleichem Umfang bleiben {{gleich}} gegen {{aria}} (React Aria) und {{lion}} (Lion). Den Rest erklären zwei Dinge: {{umgehung}} Zeilen Farbauflösung, weil kol-badge nur Hex-Werte annimmt und keine Farben aus dem Theme (K9), und die Drop-Zone mit Dateiliste, die KoliBri nicht hat — kol-input-file ist nur das Dateifeld, während React Aria (DropZone, FileTrigger) und Lion (lion-input-file) beides mitbringen (K4).':
		'{{gezaehlt}} lines are counted, {{mehr}} of which go beyond the shared specification: switching language at runtime ({{sprache}}), a chip that also serves as a toggleable filter with count and icons ({{chip}}), and colour helpers used by other Fink components ({{helfer}}). With the same scope, {{gleich}} remain against {{aria}} (React Aria) and {{lion}} (Lion). Two things explain the rest: {{umgehung}} lines of colour resolution, because kol-badge only accepts hex values and no colours from the theme (K9), and the drop zone with file list that KoliBri lacks — kol-input-file is only the file field, while React Aria (DropZone, FileTrigger) and Lion (lion-input-file) bring both (K4).',
	'Grundlast (leere Seite)': 'Base load (empty page)',
	'KoliBri pur, React-Adapter ohne Lazy-Loader': 'KoliBri alone, React adapter without lazy loader',
	'Mehrere Frameworks, hoher Anspruch an Barrierefreiheit, breites gestaltetes Set: KoliBri. Es ist die einzige Basis im Vergleich, die Gestaltung, Hochkontrastmodus und Anzeige-Bausteine für alle vier Framework-Welten mitliefert.':
		'Several frameworks, high accessibility demands, a broad styled set: KoliBri. It is the only base in the comparison that delivers styling, high-contrast mode and display building blocks for all four framework worlds.',
	'Pflege: Jede eigene Zeile bleibt bei Fink — gepflegt, bei jedem Update geprüft, verantwortet. Für alle {{alle}} Komponenten sind das auf KoliBri {{kolibri}} Zeilen, auf den Headless-Basen {{min}} bis {{max}}. Beide Wege nutzen ihre Basis: Viele eigene Fink-Bausteine setzen sich aus KoliBri-Bausteinen zusammen, und die Headless-Basen liefern Verhalten für viele Bausteine. Der Unterschied ist, was obendrauf eigen bleibt — auf den Headless-Basen Gestaltung, Hochkontrastmodus und Texte in jedem Baustein. KI macht das Schreiben billig, die Prüfung durch Menschen und die Verantwortung nicht.':
		"Maintenance: every own line stays with Fink — maintained, checked with every update, owned. For all {{alle}} components that is {{kolibri}} lines on KoliBri and {{min}} to {{max}} on the headless bases. Both routes use their base: many of Fink's own building blocks are composed of KoliBri building blocks, and the headless bases supply behaviour for many building blocks. The difference is what stays your own on top — on the headless bases, styling, high-contrast mode and texts in every building block. AI makes writing cheap, but not human review and responsibility.",
	'Verhalten für viele Bausteine; Gestaltung, Hochkontrastmodus und Texte in jedem Baustein eigen':
		'Behaviour for many building blocks; styling, high-contrast mode and texts your own in every building block',
	'Volle Seite (die vier gemeinsamen Bausteine)': 'Full page (the four shared building blocks)',
	'Warum braucht Fink bei Tag-Eingabe und Datei-Upload mehr Zeilen?': 'Why does Fink need more lines for tag input and file upload?',
	'Was die Basis abnimmt': 'What the base takes off your hands',
	'Was die Bausteine selbst kosten': 'What the building blocks themselves cost',
	'Weniger dauerhafte Verantwortung: Für {{uebernommen}} Bausteine pflegt KoliBri Code, Gestaltung und Barrierefreiheit vollständig, und die eigenen Fink-Bausteine bauen auf KoliBri-Bausteinen auf. Auf den Headless-Basen bleiben Gestaltung und Ränder in jedem Baustein bei Fink (Schritt 6).':
		"Less lasting responsibility: for {{uebernommen}} building blocks KoliBri fully maintains code, styling and accessibility, and Fink's own building blocks build on KoliBri building blocks. On the headless bases, styling and edges stay with Fink in every building block (step 6).",
	'Wie groß wäre eine Seite mit allen 97 Komponenten? Eine solche Seite gibt es nicht; jede Seite lädt nur, was sie zeigt. Hochrechnen lässt sich deshalb nur der Zuwachs je Baustein, und der ist bei KoliBri nicht kleiner als bei den Headless-Basen: Mehr Bausteine auf einer Seite schließen den Abstand nicht. Bei KoliBri steckt die Gestaltung aller Komponenten schon im Theme und damit in der Grundlast; auf den Headless-Basen bringt jeder Baustein sein CSS selbst mit, es ist im Zuwachs enthalten.':
		'How large would a page with all 97 components be? No such page exists; every page loads only what it shows. So only the increase per building block can be extrapolated, and on KoliBri it is not smaller than on the headless bases: more building blocks on a page do not close the gap. With KoliBri, the styling of all components is already in the theme and thus in the base load; on the headless bases each building block brings its own CSS, which is included in the increase.',
	'Zeilen messen Menge, nicht Mühe. Deshalb vier repräsentative Features im Detail: was jede Basis selbst liefert und welche Hürden der Nachbau tatsächlich nahm. Die Stolpersteine sind die echten aus dem Experiment.':
		'Lines measure quantity, not effort. Hence four representative features in detail: what each base supplies itself and which hurdles the rebuild actually took. The stumbling blocks are the real ones from the experiment.',
	'Zentral behoben, überall angekommen: Korrekturen an Semantik und Übersetzungen ziehen in alle Komponenten und in jedes darauf gebaute System.':
		'Fixed centrally, arrives everywhere: corrections to semantics and translations flow into all components and into every system built on them.',
	'{{gezaehlt}} ({{gleich}} bei gleichem Umfang)': '{{gezaehlt}} ({{gleich}} with the same scope)',
	'{{uebernommen}} Bausteine fertig samt Gestaltung; die {{eigen}} eigenen setzen sich zum großen Teil aus KoliBri-Bausteinen zusammen':
		'{{uebernommen}} building blocks ready-made including styling; the {{eigen}} own ones are largely composed of KoliBri building blocks',
	'Fink lädt {{leer}} KB mehr als KoliBri pur mit einmal geladenem KoliBri (volle Seite: {{alle}} KB). Größter Posten der leeren Seite ist die Theme-Verwaltung (theme-store, 23 KB); der Rest verteilt sich auf kleine Module wie i18n, bem-registry, prop.validators und devtools, keines über 5 KB. Das Stylesheet der Seite wiegt 2 KB.':
		'Fink loads {{leer}} KB more than KoliBri alone with KoliBri loaded once (full page: {{alle}} KB). The largest item on the empty page is theme management (theme-store, 23 KB); the rest is spread over small modules such as i18n, bem-registry, prop.validators and devtools, none above 5 KB. The page stylesheet weighs 2 KB.',
	'Das Default-Theme wiegt allein {{theme}} KB gzip und lädt vollständig mit der leeren Seite — {{anteil}} % der {{leer}} KB von KoliBri pur. Nachladen beschränkt das auf die genutzten Bausteine.':
		'The default theme alone weighs {{theme}} KB gzip and loads in full with the empty page — {{anteil}} % of the {{leer}} KB of KoliBri alone. Lazy loading limits this to the building blocks in use.',
	'kol-badge nimmt nur Hex-Werte oder Farbpaare an und setzt sie als Inline-Style; Theme-Farben und CSS-Variablen kommen nicht an. Fink löst seine Token-Farben deshalb zur Laufzeit auf (utils/resolve-color.ts, 56 Zeilen, genutzt von Chip, Avatar-Gruppe und Status), allein im Chip {{zeilen}} Zeilen. Mit Varianten fällt das weg.':
		'kol-badge accepts only hex values or colour pairs and sets them as an inline style; theme colours and CSS variables do not get through. Fink therefore resolves its token colours at runtime (utils/resolve-color.ts, 56 lines, used by chip, avatar group and status), {{zeilen}} lines in the chip alone. Variants would remove this.',
	'Verhalten: Gleichstand — {{stabil}} von {{laufend}} Prüfungen bestehen stabil, dazu 14 Kalender-Prüfungen ohne Baustein bei Base UI. Keine Prüfung scheitert stabil; der frühere Tabs-Befund im Hochkontrastmodus besteht seit KoliBri 5.1.0-rc.1. Weil die Vorgabe KoliBris eigenes Verhalten ist, ist das Bestehen der Prüfungen kein Vorsprung für KoliBri.':
		'Behaviour: a tie — {{stabil}} of {{laufend}} checks pass consistently, plus 14 calendar checks without a building block on Base UI. No check fails consistently; the earlier tabs finding in high-contrast mode passes since KoliBri 5.1.0-rc.1. Because the specification is KoliBri’s own behaviour, passing the checks is no lead for KoliBri.',
	'Lade-Größe: KoliBri ist schwerer. Volle Seite mit den vier gemeinsamen Bausteinen, KoliBri mit genau einem Theme als Web Components: {{kolibri}} gegen {{min}} bis {{max}} auf den Headless-Basen. Fink {{version}} lädt auf derselben Seite {{fink}}: KoliBri {{kolibri}}, der React-Weg +{{react}} und die Fink-Schicht +{{schicht}}; KoliBri kommt dabei nur einmal an.':
		'Load size: KoliBri is heavier. Full page with the four shared building blocks, KoliBri with exactly one theme as web components: {{kolibri}} against {{min}} to {{max}} on the headless bases. Fink {{version}} loads {{fink}} on the same page: KoliBri {{kolibri}}, the React route +{{react}} and the Fink layer +{{schicht}}; KoliBri arrives only once.',
	'Tree-Shaking greift: Ein einzelner Import aus KoliBris React-Adapter lädt {{kb}} und {{klassen}} Komponentenklassen, nicht die ganze Bibliothek. Aus Finks React-Paket sind es {{finkKb}} ohne Komponentenklasse: Finks native Wrapper rendern nur den fink-*-Tag, die Definition kommt über die Registrierung.':
		'Tree shaking works: a single import from KoliBri’s React adapter loads {{kb}} and {{klassen}} component classes, not the whole library. From Fink’s React package it is {{finkKb}} without a component class: Fink’s native wrappers render only the fink-* tag; the definition comes via registration.',
	'Alle Basen laufen in ihrer neuesten Fassung vom {{stand}}: Fink {{fink}}, {{aria}}, {{lion}}, {{ark}}, {{base}} (Paket @base-ui/react), dazu React 19.3.1. Alle KoliBri-Seiten, auch Fink {{fink}}, laufen mit KoliBri {{kolibri}}. Fink registriert nur das eigene Theme; gemessen wird also mit genau einem Theme.':
		'All bases run in their newest version as of {{stand}}: Fink {{fink}}, {{aria}}, {{lion}}, {{ark}}, {{base}} (package @base-ui/react), plus React 19.3.1. All KoliBri pages, Fink {{fink}} included, run on KoliBri {{kolibri}}. Fink registers only its own theme, so measurements use exactly one theme.',
	'Die Vorgabe ist KoliBris Verhalten, also besteht KoliBri seine eigenen Verhaltensprüfungen zwangsläufig. Unabhängig von KoliBri sind nur axe-core, Reflow, Konsolenfehler und die Fokusanzeige im Hochkontrastmodus. Die Nachbauten bilden nur den geprüften Ausschnitt nach — die Tabelle etwa ohne Blättern, Auswahl und Spalteneinstellungen —, was die Headless-Werte eher drückt. Fink und dieser Bericht entstehen im Umfeld des KoliBri-Teams; jede Aussage zugunsten von KoliBri ist deshalb an Rohdaten des Experiments belegt.':
		'The specification is KoliBri’s behaviour, so KoliBri necessarily passes its own behaviour checks. Only axe-core, reflow, console errors and the focus indicator in high-contrast mode are independent of KoliBri. The rebuilds cover only the tested slice — the table, for instance, without paging, selection and column settings — which tends to lower the headless figures. Fink and this report come from the KoliBri team’s environment; every statement in KoliBri’s favour is therefore backed by raw data from the experiment.',
	'Sterne: GitHub, Stand {{stand}} (KoliBri: public-ui/kolibri, React Aria: adobe/react-spectrum). {{base}} ist auf Kalender und Tabelle geprüft: Beides fehlt. Weitere Headless-Bibliotheken (Radix, Reka UI, Ariakit, Headless UI, Angular CDK) sind als Kandidaten geprüft, aber nicht gemessen; die Auswahl ist im Experiment dokumentiert (VARIANTEN-AUSWAHL.md).':
		'Stars: GitHub, as of {{stand}} (KoliBri: public-ui/kolibri, React Aria: adobe/react-spectrum). {{base}} was checked for calendar and table: both are missing. Further headless libraries (Radix, Reka UI, Ariakit, Headless UI, Angular CDK) were checked as candidates but not measured; the selection is documented in the experiment (VARIANTEN-AUSWAHL.md).',
	'Genau das misst der Rest dieser Seite: Jede Spalte ist Fink auf dieser Basis — die KoliBri-Spalte ist die Realität (Fink {{fink}}), die anderen vier Spalten sind die Nachbauten mit denselben fünf Komponenten, derselben Vorgabe und denselben Prüfungen.':
		'That is exactly what the rest of this page measures: each column is Fink on that base — the KoliBri column is reality (Fink {{fink}}), the other four columns are the rebuilds with the same five components, the same specification and the same checks.',
	'Die Headless-Basen bestehen jede laufende Prüfung in allen drei Läufen; zusammen {{stabil}} von {{laufend}}, dazu {{offen}} Prüfungen ohne Baustein. Kein Ergebnis schwankt zwischen den Läufen.':
		'The headless bases pass every running check in all three runs; together {{stabil}} of {{laufend}}, plus {{offen}} checks without a building block. No result varies between runs.',
	'KoliBri besteht {{bestanden}} von {{laufend}}. Die bis 5.0.0 stabil gescheiterte Prüfung, der Fokus auf dem gewählten Reiter im Hochkontrastmodus, besteht seit 5.1.0-rc.1 in allen drei Läufen.':
		'KoliBri passes {{bestanden}} of {{laufend}}. The check that failed consistently up to 5.0.0, focus on the selected tab in high-contrast mode, passes in all three runs since 5.1.0-rc.1.',
	'Die bestandenen Prüfungen belegen keinen Vorsprung von KoliBri: Die Vorgabe ist KoliBris eigenes Verhalten. Belegt ist, dass die Headless-Basen dieses Verhalten vollständig erreichen.':
		'The passed checks show no lead for KoliBri: the specification is KoliBri’s own behaviour. What they show is that the headless bases fully reach this behaviour.',
	'Übergänge: axe prüft den eingeschwungenen Zustand. KoliBris Default-Theme blendet Hintergrund, Text und Rahmen über 0,5 s; der Prüfstand wartet deshalb vor jeder axe-Prüfung 600 ms, für alle Basen gleich. Der Übergang steht als Hebel K5 im Optimierungsplan.':
		'Transitions: axe checks the settled state. KoliBri’s default theme fades background, text and border over 0.5 s; the test bench therefore waits 600 ms before every axe check, the same for all bases. The transition is listed as lever K5 in the optimisation plan.',
	'Gemessen wird die ganze Seite in Chromium, gzip, ohne Schriften. Jede Seite ist ein eigener Build, so wie eine Anwendung mit genau dieser Seite ausgeliefert würde; so lädt keine Seite Code mit, den nur eine andere braucht. Fink {{fink}} registriert nur das Fink-Theme und wird über seinen React-Adapter eingebunden. Daneben steht KoliBri pur als Referenz: KoliBri {{kolibri}} mit genau einem Theme (@public-ui/theme-default), denselben Tokens und derselben Methode — mit KoliBris React-Adapter plus Lazy-Loader, mit dem Adapter ohne Lazy-Loader (so sieht es KoliBris Anleitung für Adapter vor: register mit [] statt des Loaders) und als reine Web Components, ohne Fink. Die volle Seite enthält die vier Bausteine, die alle Basen und KoliBri haben; der Kalender steht in einer eigenen Zeile, weil weder KoliBri noch Base UI einen haben.':
		'The whole page is measured in Chromium, gzip, without fonts. Each page is its own build, as an application with exactly this page would ship; that way no page loads code only another page needs. Fink {{fink}} registers only the Fink theme and is integrated via its React adapter. Alongside it is plain KoliBri as a reference: KoliBri {{kolibri}} with exactly one theme (@public-ui/theme-default), the same tokens and the same method — with KoliBri’s React adapter plus the lazy loader, with the adapter without the lazy loader (as KoliBri’s guide intends for adapters: register with [] instead of the loader), and as plain web components, without Fink. The full page contains the four building blocks that all bases and KoliBri have; the calendar has its own row because neither KoliBri nor Base UI has one.',
	'Die Fink-Seiten laden zusätzlich Schriften (bis {{schriften}}). Alle React-Seiten — Fink, KoliBri mit Adapter, React Aria, Ark UI, Base UI — tragen die React-Laufzeit, KoliBri als Web Components und Lion keine. Das Default-Theme von KoliBri wiegt allein {{theme}} KB gzip, {{anteil}} % der leeren Web-Components-Seite. Lions Bibliothek lädt erst mit dem ersten Baustein.':
		'The Fink pages also load fonts (up to {{schriften}}). All React pages — Fink, KoliBri with adapter, React Aria, Ark UI, Base UI — carry the React runtime; KoliBri as web components and Lion do not. KoliBri’s default theme alone weighs {{theme}} KB gzip, {{anteil}} % of the empty web components page. Lion’s library loads only with the first building block.',
	'Die Fink-Schicht: Fink {{version}} lädt {{leer}} (leer) und {{alle}} (volle Seite) mehr als KoliBri pur mit einmal geladenem KoliBri (React-Adapter ohne Lazy-Loader) — Fink-Theme mit Tokens und Overrides, Theme-Verwaltung und Fink-Adapter. KoliBri selbst kommt dabei nur einmal an: Die Fink-React-Komponenten sind native Wrapper auf die fink-*-Tags statt Re-Exporte aus dem Custom-Elements-Build.':
		'The Fink layer: Fink {{version}} loads {{leer}} (empty) and {{alle}} (full page) more than plain KoliBri with KoliBri loaded once (React adapter without lazy loader) — Fink theme with tokens and overrides, theme management and the Fink adapter. KoliBri itself arrives only once: the Fink React components are native wrappers around the fink-* tags rather than re-exports from the custom elements build.',
	'So ist die Tabelle zu lesen: Die Spalten messen Verschiedenes. Die KoliBri-Spalte zählt nur Finks eigenen Code — die 1:1-Bausteine kommen von KoliBri und kosten 0. Die Headless-Spalten rechnen den Nachbau aller Komponenten der Art hoch, denn dort liefert die Basis nichts vor. Beispiel „Überlagerungen“: KoliBris {{kolibri}} Zeilen sind die vier eigenen Komponenten (Consent-Banner, Menü, Popconfirm, Tour); React Aria {{aria}} Zeilen sind der Dialog-Nachbau mal 9. Damit kosten auf der Headless-Seite auch Tour und Menü nur so viel wie ein Dialog — genau diesen Einwand prüft Schritt 5 mit drei Modellen.':
		'How to read the table: the columns measure different things. The KoliBri column counts only Fink’s own code — the 1:1 building blocks come from KoliBri and cost 0. The headless columns extrapolate the rebuild of all components of the kind, because there the base supplies nothing up front. Example “overlays”: KoliBri’s {{kolibri}} lines are the four own components (consent banner, menu, popconfirm, tour); React Aria’s {{aria}} lines are the dialog rebuild times 9. On the headless side tour and menu thus cost only as much as a dialog — exactly this objection is tested by step 5 with three models.',
	'Base UI: keine Datumswahl in {{version}} — die Monatsansicht wäre ein kompletter Eigenbau wie auf KoliBri.':
		'Base UI: no date picker in {{version}} — the month view would be a complete custom build, as on KoliBri.',
	'Base UI: keine Tabelle in {{version}} — Eigenbau. 132 Zeilen.': 'Base UI: no table in {{version}} — custom build. 132 lines.',
	'Lade-Größe: Mit genau einem Theme lädt die volle Seite {{kolibri}} als Web Components, gegen {{min}} bis {{max}} auf den Headless-Basen. Die leere Seite trägt {{leer}}, davon {{theme}} KB Theme. Auch der Zuwachs je Baustein ist größer als auf den Headless-Basen.':
		'Load size: with exactly one theme, the full page loads {{kolibri}} as web components, against {{min}} to {{max}} on the headless bases. The empty page carries {{leer}}, {{theme}} KB of it theme. The increase per building block is also larger than on the headless bases.',
	'Langsame Farbübergänge: Das Default-Theme blendet Hintergrund, Text und Rahmen gleichzeitig über 0,5 s; tauscht ein Zustand Vorder- und Hintergrund, kann der Kontrast im Übergang kurz einbrechen (K5).':
		'Slow colour transitions: the default theme fades background, text and border simultaneously over 0.5 s; if a state swaps foreground and background, the contrast can briefly drop during the transition (K5).',
	'Die offenen Hebel, nach gemessener Wirkung sortiert und dem Ort zugeordnet, an dem sie zu beheben sind: F für Fink, K für KoliBri. KoliBri-Hebel werden nur in KoliBri behoben; die Spalte Issue verlinkt den Stand dort. „Gemessen“ heißt in diesem Messlauf belegt, „geschätzt“ aus Paketinhalten abgeleitet, „gefolgert“ aus Code oder Regeln abgeleitet.':
		'The open levers, sorted by measured effect and assigned to the place where they are to be fixed: F for Fink, K for KoliBri. KoliBri levers are fixed only in KoliBri; the Issue column links their status there. “Measured” means backed by this measurement run, “estimated” derived from package contents, “inferred” derived from code or rules.',
	'Eine volle Fink-Seite lädt heute {{fink}}. KoliBri pur lädt mit demselben React-Adapter {{react}}, ohne Lazy-Loader {{ohne}}, als Web Components {{wc}}. F1 zielt auf den Abstand zwischen Fink und KoliBri pur, K1 auf das Theme, das jede KoliBri-Seite vorab lädt. Zum Vergleich: React Aria {{aria}}, Ark UI {{ark}}, Base UI {{base}}, Lion {{lion}}.':
		'A full Fink page loads {{fink}} today. Plain KoliBri loads {{react}} with the same React adapter, {{ohne}} without the lazy loader, {{wc}} as web components. F1 targets the gap between Fink and plain KoliBri, K1 the theme every KoliBri page loads up front. For comparison: React Aria {{aria}}, Ark UI {{ark}}, Base UI {{base}}, Lion {{lion}}.',
	'Die Waage in einem Bild: KoliBri spart {{min}} bis {{max}} Zeilen eigenen Code und kostet dafür, mit einem Theme als Web Components gemessen, {{kbMin}} bis {{kbMax}} KB mehr auf einer vollen Seite und hat die kleinste Gemeinde; die feste innere Struktur ist gewollt, sie macht Barrierefreiheit verbindlich. Die Headless-Basen kaufen Lade-Größe, tiefere Widget-Logik und freies DOM mit dem Aufwand, Gestaltung, Hochkontrastmodus und Anzeige-Bausteine selbst zu bauen und auf Dauer zu pflegen und zu verantworten. Fink {{version}} lädt auf derselben Seite {{fink}}; {{schicht}} davon entfallen auf die Fink-Schicht — der größte offene Hebel bei Fink selbst (F1).':
		'The balance in one picture: KoliBri saves {{min}} to {{max}} lines of own code and in return costs, measured with one theme as web components, {{kbMin}} to {{kbMax}} KB more on a full page and has the smallest community; the fixed inner structure is intentional, it makes accessibility binding. The headless bases buy load size, deeper widget logic and a free DOM with the effort of building styling, high-contrast mode and display building blocks themselves and maintaining and owning them for good. Fink {{version}} loads {{fink}} on the same page; {{schicht}} of that is the Fink layer — the largest open lever with Fink itself (F1).',
	'Für Fink bleibt KoliBri die tragfähigere Basis. Der Preis ist die Lade-Größe; die größten offenen Hebel sind die Fink-Schicht (F1) und das Nachladen der Theme-Stile (K1).':
		'For Fink, KoliBri remains the more sustainable base. The price is load size; the largest open levers are the Fink layer (F1) and lazy loading of the theme styles (K1).',
	'Die Vorgabe ist KoliBris Verhalten; die Prüfungen belegen Gleichstand, keinen Vorsprung. Unabhängig von KoliBri sind nur axe-core, Reflow, Konsolenfehler und die Fokusanzeige im Hochkontrastmodus.':
		'The specification is KoliBri’s behaviour; the checks show a tie, no lead. Only axe-core, reflow, console errors and the focus indicator in high-contrast mode are independent of KoliBri.',
	'Die Referenz „KoliBri pur“ misst geladene Bytes und dass die Komponenten rendern; die Verhaltensprüfungen laufen auf den Fink-Seiten, nicht auf KoliBri pur.':
		'The “plain KoliBri” reference measures loaded bytes and that the components render; the behaviour checks run on the Fink pages, not on plain KoliBri.',
	'Fink auf KoliBri gegen React Aria, Lion, Ark UI und Base UI: Aufwand, Auslieferung und Empfehlung aus dem Experiment.':
		'Fink on KoliBri versus React Aria, Lion, Ark UI and Base UI: effort, delivery and recommendation from the experiment.',
	'Die Fink-Schicht über KoliBri verschlanken: die Theme-Verwaltung nur laden, wenn eine Seite Themes wechselt, und die kleinen Zusatzmodule der Registrierung prüfen.':
		'Slim down the Fink layer on top of KoliBri: load theme management only when a page switches themes, and review the small additional modules of the registration.',
	Issue: 'Issue',
	'kol-input-file um eine Dateiliste mit Entfernen je Datei und eine Größenbegrenzung ergänzen; Drag & Drop hat KoliBri schon.':
		'Extend kol-input-file with a file list with per-file removal and a size limit; KoliBri already has drag and drop.',
	'Finks Datei-Upload legt 156 Zeilen Logik und 165 Zeilen CSS (Komponente und Theme) um fink-input-file; React Aria (DropZone, FileTrigger) und Lion (lion-input-file) bringen Drop-Zone und Dateiliste mit.':
		'Fink’s file upload wraps fink-input-file in 156 lines of logic and 165 lines of CSS (component and theme); React Aria (DropZone, FileTrigger) and Lion (lion-input-file) ship drop zone and file list.',
	'62 Regeln im Default-Theme setzen transition-property: background-color, color, border-color mit 0,5 s; prefers-reduced-motion greift im Theme an 2 Stellen (gemessen). Tauscht ein Zustand Vorder- und Hintergrundfarbe, laufen beide Farben gleichzeitig ineinander und können in der Mitte fast gleich hell sein (gefolgert); eingeschwungen ist der Kontrast einwandfrei.':
		'62 rules in the default theme set transition-property: background-color, color, border-color at 0.5 s; prefers-reduced-motion applies in 2 places in the theme (measured). If a state swaps foreground and background colour, both colours blend at the same time and can be almost equally bright midway (inferred); once settled, the contrast is fine.',
	'gemessen (Regeln), Wirkung gefolgert': 'measured (rules), effect inferred',
	'Badge-Farben aus dem Theme: kol-badge feste Farbkombinationen je Theme geben, wie es das Issue zur Trennung von Badge und Chip vorsieht.':
		'Badge colours from the theme: give kol-badge fixed colour combinations per theme, as the issue on splitting badge and chip plans.',
	'Fokus im Hochkontrastmodus vom gewählten Reiter unterscheidbar machen (kol-tabs): Der gewählte Reiter trägt dort schon ohne Fokus einen Rahmen, der wie die Fokusanzeige aussieht.':
		'Make focus distinguishable from the selected tab in high-contrast mode (kol-tabs): there the selected tab already carries a border that looks like the focus indicator, even without focus.',
	'Die Fokus-Prüfung der Tabs scheitert auf KoliBri in allen drei Läufen: Mit erzwungenen Farben sind die Bildausschnitte des gewählten Reiters vor und nach dem Fokus gleich. KoliBri pur mit dem Default-Theme zeigt dasselbe; Fink erbt es. Alle vier Headless-Nachbauten bestehen die Prüfung.':
		'The tabs focus check fails on KoliBri in all three runs: with forced colours the image crops of the selected tab are identical before and after focus. Plain KoliBri with the default theme shows the same; Fink inherits it. All four headless rebuilds pass the check.',
	'Welche Basis trägt ein Design System wie Fink? KoliBri wird gegen React Aria, Lion, Ark UI und Base UI gestellt.':
		'Which base carries a design system like Fink? KoliBri is compared with React Aria, Lion, Ark UI and Base UI.',
	'Ergebnis mit vollem Funktionsumfang': 'Result with the full feature set',
	'{{anzahl}} Komponenten sind auf React Aria, Lion, Ark UI und Base UI mit dem Funktionsumfang von KoliBri 5.1.0-rc.2 und Fink 0.12.0 nachgebaut, je Basis mit denselben Prüfungen in drei Läufen. Messstand {{stand}}. Die frühere Stichprobe mit Teilumfang steht eingeklappt am Ende.':
		'{{anzahl}} components are rebuilt on React Aria, Lion, Ark UI and Base UI with the feature set of KoliBri 5.1.0-rc.2 and Fink 0.12.0, with the same checks on every base in three runs. Measured {{stand}}. The earlier sample with a partial feature set is collapsed at the end.',
	Nachgebaut: 'Rebuilt',
	'{{anzahl}} Komponenten × 4 Basen': '{{anzahl}} components × 4 bases',
	'Eigene Zeilen für 97, Headless (geschätzt)': 'Own lines for 97, headless (estimated)',
	'Eigene Zeilen heute auf KoliBri (gezählt)': 'Own lines on KoliBri today (counted)',
	'Hochrechnung auf {{alle}} Komponenten': 'Projection to {{alle}} components',
	'Die Headless-Werte sind geschätzt: je Art der Mittelwert der gemessenen Komponenten mal Anzahl. Der Fink-Wert von {{fink}} Zeilen ist gezählt (eigene Fink-Komponenten; die übernommenen kosten 0). Beide Zahlen sind deshalb nur grob vergleichbar.':
		'The headless figures are estimates: per kind, the mean of the measured components times their number. The Fink figure of {{fink}} lines is counted (Fink’s own components; adopted ones cost 0). The two are therefore only roughly comparable.',
	'Eigene Zeilen (Mittel)': 'Own lines (mean)',
	Spanne: 'Range',
	'Zuwachs KB gzip (Schätzung)': 'Increase KB gzip (estimate)',
	gezählt: 'counted',
	Befund: 'Finding',
	Prüfungen: 'Checks',
	'Wo KoliBri und Fink durchfallen': 'Where KoliBri and Fink fail',
	'KoliBri ohne Fink besteht {{kb}} von {{ka}} Prüfungen, Fink {{fb}} von {{fa}}. Beide scheitern in allen drei Läufen an denselben drei Prüfungen. Bei Fink schwanken zwei weitere: Die Tag-Eingabe leert das Feld nicht, wenn Enter unmittelbar auf die Eingabe folgt, und der Tooltip von input-text fehlte in einem Lauf.':
		'KoliBri without Fink passes {{kb}} of {{ka}} checks, Fink {{fb}} of {{fa}}. Both fail the same three checks in all three runs. Two more vary with Fink: the tag input does not clear the field when Enter follows the input immediately, and the input-text tooltip was missing in one run.',
	'Der Info-Knopf wird Teil des Feldnamens, etwa „Vorname Info“, weil er im label-Element liegt.':
		'The info button becomes part of the field name, for example “Vorname Info”, because it sits inside the label element.',
	'Wird _hideLabel nachträglich gesetzt, erscheint kein Tooltip.': 'When _hideLabel is set after the first render, no tooltip appears.',
	'name und value kommen beim Absenden nicht im Formular an.': 'name and value do not reach the form on submit.',
	'_inline hebt die Mindesthöhe von 44 Pixeln nicht auf.': '_inline does not lift the minimum height of 44 pixels.',
	'onClick wird nie aufgerufen, weder mit der Maus noch mit der Tastatur.': 'onClick is never called, neither by mouse nor by keyboard.',
	'Im Hochkontrastmodus sieht der Fokus auf dem gewählten Reiter aus wie die Auswahl.':
		'In forced colours, focus on the selected tab looks like the selection.',
	'aria-current sitzt auf einem umschließenden div statt auf dem Knopf.': 'aria-current sits on a wrapping div instead of the button.',
	'Folgt Enter oder Komma sofort auf die Eingabe, bleibt der Text zeitweise im Feld stehen (in 21 von 40 Wiederholungen). Das ist ein Fehler von Fink, nicht von KoliBri.':
		'If Enter or a comma follows typing immediately, the text sometimes stays in the field (in 21 of 40 repetitions). This is a fault in Fink, not in KoliBri.',
	'Die Zeilen sind eher zu hoch geschätzt: input-text enthält die gemeinsame Formularlogik und geht in den Mittelwert für 18 Komponenten ein. Zählt es nur einmal, sind es {{ohneMin}} bis {{ohneMax}} Zeilen. Überlagerungen, Datensammlungen und Datumswahl haben nur je einen Messwert; allein die Tabelle steht für {{tabMin}} bis {{tabMax}} % der Summe. Die KB sind linear aus dem Zuwachs je Baustein gerechnet und eher zu hoch. Der Abstand zwischen React Aria und Fink hängt davon ab, mit welcher der {{anzahl}} Komponenten die Rechnung beginnt (hier input-text). Samt leerer Seite bleibt React Aria in {{leichter}} von {{anzahl}} Fällen leichter.':
		'The line estimates tend to be too high: input-text carries the shared form logic and feeds the mean for 18 components. Counted only once, the range is {{ohneMin}} to {{ohneMax}} lines. Overlays, data collections and date picking have only one measurement each; the table alone accounts for {{tabMin}} to {{tabMax}}% of the total. KB figures are extrapolated linearly from the increase per block and tend to be too high. The gap between React Aria and Fink depends on which of the {{anzahl}} components the calculation starts from (here input-text). Including the empty page, React Aria stays lighter in {{leichter}} of {{anzahl}} cases.',
	'Eigene Codezeilen je Komponente': 'Own lines of code per component',
	'Geladen mit allen Komponenten auf einer Seite (KB gzip)': 'Loaded with all components on one page (KB gzip)',
	'Leere Seite': 'Empty page',
	Zuwachs: 'Increase',
	Zusammen: 'Total',
	'Prüfungen: in allen drei Läufen bestanden': 'Checks: passed in all three runs',
	'Begründet, kein Befund': 'Justified, not a finding',
	Verhalten: 'Behaviour',
	Begründung: 'Reason',
	'Bekannte, dokumentierte Einschränkung (KNOWN_ISSUES, dort bei kol-link-button als beabsichtigt). Die Prüfung zählt weiter als nicht bestanden.':
		'Known, documented limitation (KNOWN_ISSUES, described there for kol-link-button as intended). The check still counts as failed.',
	'_syncValueBySelector wirkt nur im experimentellen Modus.': '_syncValueBySelector only works in experimental mode.',
	'So dokumentiert; in 5.1.0-rc.1 ist die Eigenschaft intern und wird nicht mehr geprüft.':
		'Documented that way; in 5.1.0-rc.1 the property is internal and no longer checked.',
	'onBlur beim Verlassen über den Knopf im Feld.': 'onBlur when leaving the field via the button inside it.',
	'Mit 5.1.0-rc.2 (KoliBri PR 12137) in allen drei Läufen bestanden: onBlur kommt einmal, am ganzen Feld.':
		'Passes in all three runs with 5.1.0-rc.2 (KoliBri PR 12137): onBlur fires once, for the whole field.',
	'Befunde und Abweichungen': 'Findings and deviations',
	'Headless: React Aria besteht bei der Tabelle {{tabelle}} Prüfungen. Es führt sie als Raster, Pfeiltasten wandern über Zeilen statt zwischen den Auswahlfeldern; das scheitert in jedem Lauf. Die Prüfungen zum Blättern und zur Auswahl schwanken zwischen den Läufen. Base UI springt in der Combobox mit Pos1 und Ende nicht in der Liste. Bei Lion kommen name und value des Knopfs beim Absenden nicht im Formular an. Lion, Ark UI und Base UI haben keinen Tabellen-Baustein.':
		'Headless: React Aria passes {{tabelle}} table checks. It treats the table as a grid, so arrow keys move across rows instead of between the checkboxes; that fails in every run. The paging and selection checks vary between runs. Base UI’s combobox does not jump within the list with Home and End. With Lion, the button’s name and value do not reach the form on submit. Lion, Ark UI and Base UI have no table building block.',
	'Grenzen: Die Prüfungen stammen aus dem Experiment und erlauben an einzelnen Stellen Toleranzen je Basis. Nur Chromium, keine Screenreader. Fink und dieser Bericht entstehen im Umfeld des KoliBri-Teams.':
		'Limits: the checks were written within the experiment and allow tolerances per base in places. Chromium only, no screen readers. Fink and this report are produced in the orbit of the KoliBri team.',
	'Mit vollem Funktionsumfang liegt der Nachbau aller {{alle}} Komponenten auf einer Headless-Basis bei geschätzt {{min}} bis {{max}} eigenen Zeilen, der KoliBri-Weg heute bei {{fink}}. Lion braucht am wenigsten eigenen Code. Beim Gewicht lädt die Seite mit den {{anzahl}} nachgebauten Komponenten auf jeder Headless-Basis weniger als mit Fink. Der Vorsprung kommt bei React Aria fast nur aus der kleineren leeren Seite.':
		'With the full feature set, rebuilding all {{alle}} components on a headless base takes an estimated {{min}} to {{max}} own lines, against {{fink}} on the KoliBri path today. Lion needs the least own code. By weight, the page with the {{anzahl}} rebuilt components loads less on every headless base than with Fink. For React Aria that lead comes almost entirely from the smaller empty page.',
	'Frühere Stichprobe mit Teilumfang (Code- und Aufwandszahlen überholt)': 'Earlier sample with a partial feature set (code and effort figures superseded)',
	'Prüfungen bestanden, KoliBri': 'Checks passed, KoliBri',
	'Mit leerer Seite': 'Including the empty page',
	'Werden _tabs oder _selected neu gesetzt, springt der Fokus in die Reiterleiste.': 'When _tabs or _selected is set again, focus jumps into the tab list.',
	'Gemeinsame Hilfsdateien kommen je Basis einmal dazu: {{fink}} Zeilen bei Fink, {{min}} bis {{max}} bei den Nachbauten.':
		'Shared helper files are added once per base: {{fink}} lines for Fink, {{min}} to {{max}} for the rebuilds.',
	'KoliBri besteht {{kb}} von {{ka}} Prüfungen, Fink {{fb}} von {{fa}}, die Nachbauten je nach Basis {{nachbauten}} von {{fa}}. Dieser Abstand ist kein neutraler Vergleich: Die Nachbauten sind gegen genau diese Prüfungen entwickelt, KoliBri und Fink wurden unverändert geprüft. Die Fehlschläge stehen unten: Befunde und, getrennt davon, begründetes Verhalten.':
		'KoliBri passes {{kb}} of {{ka}} checks, Fink {{fb}} of {{fa}}, the rebuilds {{nachbauten}} of {{fa}} depending on the base. This gap is not a neutral comparison: the rebuilds were developed against exactly these checks, while KoliBri and Fink were tested unchanged. The failures are listed below: findings and, separately, justified behaviour.',
	'{{bestanden}} von {{alle}}': '{{bestanden}} of {{alle}}',
	' bis ': ' to ',
	'Bekannte Einschränkungen aus KoliBri develop': 'Known limitations from KoliBri develop',
	'KoliBri führt in KNOWN_ISSUES.de.md bekannte Einschränkungen durch Browser, Screenreader und Betriebssystem (Tag 5.1.0-rc.1, Commit a6409f6c82). Von den Fehlschlägen steht dort nur _inline (#11717), beschrieben für kol-link-button als beabsichtigt. Umgekehrt prüft unser Vergleich keine der Einschränkungen in der Tabelle, weil er nur in Chromium und ohne Screenreader läuft. Ein bestandener Test widerlegt sie also nicht.':
		'In KNOWN_ISSUES.md, KoliBri lists known limitations caused by browsers, screen readers and operating systems (tag 5.1.0-rc.1, commit a6409f6c82). Of the failures, only _inline (#11717) is listed, described for kol-link-button as intended. Conversely, our comparison checks none of the limitations in the table, because it runs only in Chromium and without a screen reader. A passing test therefore does not disprove them.',
	'Wen eine Einschränkung betrifft, ist aus ihrer Ursache abgeleitet und an den Nachbauten nicht gemessen. Einschränkungen der Plattform zählen deshalb weder für noch gegen eine Basis.':
		'Whom a limitation affects is inferred from its cause and not measured on the rebuilds. Platform limitations therefore count neither for nor against any base.',
	Einschränkung: 'Limitation',
	'Betrifft (eingeschätzt)': 'Affects (assessed)',
	'Vollständige Liste in KoliBri': 'Full list in KoliBri (German)',
	'Firefox: Textauswahl verhält sich in Web Components uneinheitlich.': 'Firefox: text selection behaves inconsistently in web components.',
	'Chrome unter Windows: Ein leeres Feld bekommt beim Klick neben das Eingabefeld manchmal keinen Fokus.':
		'Chrome on Windows: an empty field sometimes gets no focus when clicking next to the input.',
	'Suchfeld: Aussehen und Löschsymbol hängen vom Browser ab.': 'Search field: appearance and clear icon depend on the browser.',
	'NVDA liest Vorschläge zum automatischen Ausfüllen nicht immer vor.': 'NVDA does not always announce autofill suggestions.',
	'aria-details wird von VoiceOver, TalkBack und Narrator ignoriert.': 'aria-details is ignored by VoiceOver, TalkBack and Narrator.',
	'VoiceOver sagt eine externe Beschriftung über _ariaLabelledby nicht an.': 'VoiceOver does not announce an external label set via _ariaLabelledby.',
	'NVDA sagt eine geänderte Sortierung manchmal nicht an.': 'NVDA sometimes does not announce a changed sort order.',
	'Feste Tabellenköpfe werden nicht unterstützt.': 'Sticky table headers are not supported.',
	'Ein zweites Escape schließt den Dialog, auch wenn die Anwendung das Abbrechen verhindert.':
		'A second Escape closes the dialog even if the application prevents cancelling.',
	'NVDA liest einen neu fokussierten Reiter doppelt vor.': 'NVDA announces a newly focused tab twice.',
	'Web Components: KoliBri, Fink, vermutlich auch Lion': 'Web components: KoliBri, Fink, probably Lion too',
	'Basen mit nativem Suchfeld': 'Bases with a native search field',
	'Alle Basen': 'All bases',
	'KoliBri, Fink; bei den Nachbauten nicht geprüft': 'KoliBri, Fink; not checked for the rebuilds',
	'Basen mit nativem dialog-Element': 'Bases with a native dialog element',
	'Fehler in NVDA, vermutlich alle Basen': 'NVDA fault, probably all bases',
	'NVDA sagt bei einem nativen Klick-Listener am Host zusätzlich „anklickbar“ an.':
		'NVDA additionally announces “clickable” when a native click listener is on the host.',
	'Alle Findings im Verlauf': 'All findings over time',
	'{{alle}} Findings seit dem 05.12.: {{geloest}} gelöst, {{offen}} offen, {{begruendet}} begründet, {{ungeprueft}} nicht nachgeprüft. Erledigte Einträge bleiben stehen.':
		'{{alle}} findings since 05.12.: {{geloest}} resolved, {{offen}} open, {{begruendet}} justified, {{ungeprueft}} not re-checked. Closed entries stay listed.',
	'Kennzahlen je Messlauf': 'Key figures per measuring run',
	Messlauf: 'Run',
	'Stichprobe, alle Basen': 'Sample, all bases',
	'Voller Umfang, KoliBri': 'Full scope, KoliBri',
	'Voller Umfang, Fink': 'Full scope, Fink',
	'Volle Seite, KB gzip': 'Full page, KB gzip',
	'Am 31.12. wurde der Prüfumfang um die drei Prüfungen zu _syncValueBySelector verkleinert. Am 01.01. wurden vier Prüfungen auf das native Ereignisverhalten von 5.1.0-rc.2 umgestellt; mit der alten Vorgabe bestanden KoliBri 145 von 152 und Fink 169 von 177.':
		'On 31.12. the scope shrank by the three checks for _syncValueBySelector. On 01.01. four checks were adapted to the native event behaviour of 5.1.0-rc.2; with the old specification KoliBri passed 145 of 152 and Fink 169 of 177.',
	Seit: 'Since',
	Stand: 'Status',
	Nachweis: 'Evidence',
	'Verhalten von KoliBri und Fink': 'Behaviour of KoliBri and Fink',
	'Im Hochkontrastmodus sieht der Fokus auf dem gewählten Reiter aus wie die Auswahl (Hebel K10).':
		'In forced colours, focus on the selected tab looks like the selection (lever K10).',
	gelöst: 'resolved',
	'Seit KoliBri 5.1.0-rc.1 in allen drei Läufen bestanden.': 'Passes in all three runs since KoliBri 5.1.0-rc.1.',
	'_hideLabel nachträglich gesetzt: kein Tooltip.': '_hideLabel set later: no tooltip.',
	'Seit KoliBri 5.1.0-rc.1 bestanden.': 'Passes since KoliBri 5.1.0-rc.1.',
	'Neu gesetzte _tabs oder _selected ziehen den Fokus in die Reiterleiste.': 'Setting _tabs or _selected again pulls focus into the tab list.',
	'Der Info-Knopf wird Teil des Feldnamens.': 'The info button becomes part of the field name.',
	'Mit 5.1.0-rc.1 heißt das Feld „Vorname Info“.': 'With 5.1.0-rc.1 the field is named “Vorname Info”.',
	'onClick wird nie aufgerufen.': 'onClick is never called.',
	'name und value fehlen beim Absenden.': 'name and value are missing on submit.',
	'Kein onBlur, wenn der Fokus das Feld über den Knopf im Feld verlässt.': 'No onBlur when focus leaves the field via the button inside it.',
	'KoliBri PR 12097. Ausnahme: Ein Klick vom Knopf auf eine freie Fläche löst kein onBlur aus.':
		'KoliBri PR 12097. Exception: clicking from the button onto empty space fires no onBlur.',
	'aria-current sitzt auf einem umschließenden div.': 'aria-current sits on a wrapping div.',
	begründet: 'justified',
	'Bekannte Einschränkung in KNOWN_ISSUES (dort bei kol-link-button als beabsichtigt).':
		'Known limitation in KNOWN_ISSUES (described there for kol-link-button as intended).',
	'_syncValueBySelector überträgt den Wert nicht.': '_syncValueBySelector does not transfer the value.',
	'Nur experimentell und in 5.1.0-rc.1 intern; nicht mehr geprüft.': 'Experimental only and internal in 5.1.0-rc.1; no longer checked.',
	'Enter oder Komma direkt nach der Eingabe leert das Feld nicht.': 'Enter or comma right after typing does not clear the field.',
	'Seit Fink 0.11.0 in allen drei Läufen bestanden.': 'Passes in all three runs since Fink 0.11.0.',
	'Aufklappknopf ohne zugänglichen Namen.': 'Expand button without an accessible name.',
	'Laut Erkenntnissen in KoliBri 4.6.0 behoben.': 'Fixed in KoliBri 4.6.0 according to the findings notes.',
	'filename-text und action-running enden auf drei Punkte.': 'filename-text and action-running end in three dots.',
	'Laut Erkenntnissen in 4.7.0-rc.1 behoben.': 'Fixed in 4.7.0-rc.1 according to the findings notes.',
	'register({ translations }) ersetzte alle Standardtexte.': 'register({ translations }) replaced all default texts.',
	'Der Dateiname wird mit Auslassungspunkten gekürzt.': 'The file name is cut off with an ellipsis.',
	'nicht nachgeprüft': 'not re-checked',
	'Zuletzt offen; Fink überschreibt es im Theme.': 'Open when last checked; Fink overrides it in its theme.',
	'KoliBris Notfall-Stil gibt jedem Host eine Hintergrundfarbe.': 'KoliBri’s fallback style gives every host a background colour.',
	'Laut Erkenntnissen im Fink-Theme überschrieben.': 'Overridden in the Fink theme according to the findings notes.',
	'Ladegröße und Aufbau': 'Load size and structure',
	'Das Icon-CSS steckt in 40 Komponentenstilen.': 'Icon CSS is contained in 40 component styles.',
	'KoliBri 4.6.0: Icon-CSS nur noch einmal.': 'KoliBri 4.6.0: icon CSS only once.',
	'44 Komponenten laden markdown-it, genutzt wird es nur vom Badge.': '44 components load markdown-it, only the badge uses it.',
	'Seit 4.7 eigener Renderer; im 5.1.0-rc.1-Paket kein markdown-it.': 'Own renderer since 4.7; no markdown-it in the 5.1.0-rc.1 package.',
	'Jede Kopie legt einen eigenen Theme-Speicher an, Komponenten bleiben ungestaltet.': 'Every copy creates its own theme store, components stay unstyled.',
	'1.2.0-rc.11 übernimmt den vorhandenen Speicher (am Paketcode geprüft).': '1.2.0-rc.11 reuses the existing store (checked in the package code).',
	'Die Icon-Klassen liegen im globalen Stil, den jede Seite lädt.': 'The icon classes sit in the global style that every page loads.',
	'Mit 5.1.0-rc.1 sind es 119 KB CSS unkomprimiert im geteilten Teil.': 'With 5.1.0-rc.1 it is 119 KB of uncompressed CSS in the shared part.',
	'Fink lädt KoliBri über den Lazy-Loader mit vielen Anfragen.': 'Fink loads KoliBri through the lazy loader with many requests.',
	'Fink 0.11.0 nutzt weiter den Loader.': 'Fink 0.11.0 still uses the loader.',
	'Die Overrides sind nicht je Komponente aufgeteilt.': 'The overrides are not split per component.',
	'Seit Fink 0.6.0 Fragment-Listen.': 'Fragment lists since Fink 0.6.0.',
	'Hebel aus dem Optimierungsplan': 'Levers from the optimisation plan',
	'Die Fink-Schicht über KoliBri verschlanken.': 'Slim down the Fink layer on top of KoliBri.',
	'Gewachsen: 43 → 48 KB auf der vollen Seite (28.12. → 30.12.).': 'Grown: 43 → 48 KB on the full page (28.12. → 30.12.).',
	'Theme-Stile je Komponente nachladen.': 'Load theme styles per component.',
	'Das Theme lädt weiter vollständig (61 KB).': 'The theme still loads completely (61 KB).',
	'Datumswahl mit Kalender-Raster als Kernbaustein.': 'Date picking with a calendar grid as a core component.',
	'5.1.0-rc.1 hat keinen Kalender-Baustein.': '5.1.0-rc.1 has no calendar component.',
	'Tag-Eingabe, Einmalcode, Segment-Auswahl, Splitter, Stepper, Tour, Bewertung, Karussell aufnehmen.':
		'Add tag input, one-time code, segmented control, splitter, stepper, tour, rating, carousel.',
	'Keiner davon ist in 5.1.0-rc.1.': 'None of them is in 5.1.0-rc.1.',
	'kol-input-file: Dateiliste mit Entfernen und Größenbegrenzung.': 'kol-input-file: file list with removal and a size limit.',
	'Beide Eigenschaften fehlen in 5.1.0-rc.1.': 'Both features are missing in 5.1.0-rc.1.',
	'Langsame Farbübergänge im Default-Theme entschärfen.': 'Tone down the slow colour transitions in the default theme.',
	'5.1.0-rc.1 setzt weiter 62-mal 0,5 s.': '5.1.0-rc.1 still sets 0.5 s 62 times.',
	'Prüfnachweise je Komponente veröffentlichen.': 'Publish test evidence per component.',
	'Prozessthema, nicht messbar in diesem Prüfstand.': 'A process topic, not measurable in this test bench.',
	'Ökosystem und Sichtbarkeit stärken.': 'Strengthen ecosystem and visibility.',
	'296 GitHub-Sterne gegen 1.983 bis 16.185 (30.12.).': '296 GitHub stars against 1,983 to 16,185 (30.12.).',
	'Fokus- und Tastaturmuster als Helfer exportieren.': 'Export focus and keyboard patterns as helpers.',
	'Idee ohne Messwert.': 'An idea without a measurement.',
	'Badge-Farben aus dem Theme statt nur Hex-Werten.': 'Badge colours from the theme instead of hex values only.',
	'kol-badge hat weiter nur _color; #9311 ist als nicht geplant geschlossen.': 'kol-badge still only has _color; #9311 is closed as not planned.',
	'Headless-Basen': 'Headless bases',
	'Pfeiltasten wandern über Zeilen statt zwischen den Auswahlfeldern.': 'Arrow keys move across rows instead of between the checkboxes.',
	'Scheitert in jedem Lauf; Blättern und Auswahl schwanken.': 'Fails in every run; paging and selection vary.',
	'Pos1 und Ende springen nicht in der Liste.': 'Home and End do not jump within the list.',
	'Stand 31.12. weiter nicht bestanden.': 'Still failing as of 31.12.',
	'Kein Kalender-Baustein.': 'No calendar component.',
	'14 Kalender-Prüfungen ohne Baustein.': '14 calendar checks without a building block.',
	'Messmethode (Review vom 05.12.)': 'Measuring method (review of 05.12.)',
	'Hochrechnung füllte Lücken pauschal.': 'The extrapolation filled gaps with flat values.',
	'Behoben laut REVIEW.md.': 'Fixed according to REVIEW.md.',
	'Anzeige-Bausteine galten für Headless-Basen als kostenlos.': 'Display components counted as free for headless bases.',
	'Gezählter und gemessener Fink-Stand passten nicht zusammen.': 'The counted and the measured Fink state did not match.',
	'Texte und Helfer wurden pauschal verteilt.': 'Texts and helpers were distributed by flat rate.',
	'test.fixme versteckte unfertige Nachbauten.': 'test.fixme hid unfinished rebuilds.',
	'Ein Lauf mit Wiederholungen verdeckte Schwankungen.': 'One run with retries hid variation.',
	'Grundlast und Schriften waren vermischt.': 'Base load and fonts were mixed.',
	'Prüfstand-Code zählte mit.': 'Test bench code was counted.',
	'Die Zeilenzahl hing von der Formatierung ab.': 'The line count depended on formatting.',
	'Reportseite mit veralteten, von Hand kopierten Zahlen.': 'Report page with outdated, hand-copied numbers.',
	'{{titel}}: gelöst ({{anzahl}})': '{{titel}}: resolved ({{anzahl}})',
	'{{titel}}, gelöst': '{{titel}}, resolved',
	'type submit ruft onClick auf.': 'type submit calls onClick.',
	'onChange kommt erst beim Verlassen des Felds, auch nach dem Löschknopf.': 'onChange arrives only when the field is left, also after the clear button.',
	'type search: Nach dem Löschknopf kommt kein change.': 'type search: no change after the clear button.',
	'Seit 5.1.0-rc.2 verhält sich der Host wie ein natives Element, und ein nativer Absende-Knopf meldet den Klick. Die Prüfung ist seit 01.01.2027 darauf umgestellt und bestanden.':
		'Since 5.1.0-rc.2 the host behaves like a native element, and a native submit button reports the click. The check was adapted on 1 Jan 2027 and passes.',
	'Wie beim nativen Feld: Solange der Fokus im Baustein bleibt, hält KoliBri change zurück. Zwei Prüfungen sind seit 01.01.2027 darauf umgestellt und bestanden.':
		'Like the native field: while focus stays inside the component, KoliBri holds change back. Two checks were adapted on 1 Jan 2027 and pass.',
	'Wie beim nativen Suchfeld: Das Leeren kommt als input, der Wert ist wieder der zuletzt übernommene. Die Prüfung ist seit 01.01.2027 darauf umgestellt und bestanden.':
		'Like the native search field: clearing arrives as input, and the value is back to the last committed one. The check was adapted on 1 Jan 2027 and passes.',
	'Ein Tastendruck kommt bei Capture-Listenern über dem Host als zwei input-Events an.':
		'Every keystroke reaches capture listeners above the host as two input events.',
	'Mit 5.1.0-rc.2 gemessen: zwei Events im Capture, eines am Host, nativ eines.':
		'Measured with 5.1.0-rc.2: two events in capture, one on the host, one natively.',
	'Events am Host sind keine CustomEvent mehr, sondern haben den nativen Typ.': 'Events on the host are no longer CustomEvent but have the native type.',
	'Beabsichtigter Breaking Change (KoliBri PR 12137). Fink 0.11.0 übernahm damit keine Werte mehr; 0.12.0 ist angepasst.':
		'Intended breaking change (KoliBri PR 12137). Fink 0.11.0 no longer picked up values with it; 0.12.0 is adapted.',
	'Wie beim nativen Feld: change erst, wenn der Fokus den Baustein verlässt.': 'Like the native field: change only when focus leaves the component.',
	'Wie beim nativen Suchfeld: Der Wert ist wieder der zuletzt gemeldete.': 'Like the native search field: the value is back to the last reported one.',
	'Alle Felder': 'All fields',
	'Auch mit 5.1.0-rc.2 heißt das Feld „Vorname Info“.': 'With 5.1.0-rc.2 the field is still named “Vorname Info”.',
	'Seit KoliBri 5.1.0-rc.2 (PR 12137) in allen drei Läufen bestanden.': 'Passes in all three runs since KoliBri 5.1.0-rc.2 (PR 12137).',
	'Galt seit 0.11.0 als gelöst. Kommt Enter vor dem nächsten Rendern, bleibt der Text stehen; gezielt ausgelöst mit 0.11.0 und 0.12.0.':
		'Considered solved since 0.11.0. If Enter arrives before the next render, the text stays; triggered deliberately with 0.11.0 and 0.12.0.',
	'Fink 0.12.0 nutzt weiter den Loader.': 'Fink 0.12.0 still uses the loader.',
	'Gewachsen: 43 → 48 → 52 KB auf der vollen Seite (28.12. → 30.12. → 31.12.).': 'Grown: 43 → 48 → 52 KB on the full page (28.12. → 30.12. → 31.12.).',
	'Auch 5.1.0-rc.2 hat keinen Kalender-Baustein.': '5.1.0-rc.2 has no calendar component either.',
	'Auch in 5.1.0-rc.2 ist keiner davon.': 'None of them is in 5.1.0-rc.2 either.',
	'Beide Eigenschaften fehlen auch in 5.1.0-rc.2.': 'Both features are still missing in 5.1.0-rc.2.',
	'Seit 5.1.0-rc.1 62-mal 0,5 s; rc.2 ändert daran nichts.': '0.5 s 62 times since 5.1.0-rc.1; rc.2 does not change that.',
};
