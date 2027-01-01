import { FinkGrid, FinkStatCard } from '@fink-ui/react';
import type { ReactNode } from 'react';
import { t } from '../i18n';
import { headlessErgebnis } from '../site/headless-ergebnis';
import { vollumfang as v } from '../site/vollumfang-ergebnis';

const NAMEN: Record<string, string> = { fink: 'Fink (KoliBri)', 'react-aria': 'React Aria', lion: 'Lion', ark: 'Ark UI', 'base-ui': 'Base UI' };
const SPALTEN = Object.values(NAMEN);
const PRUEFSPALTEN = ['Fink', 'KoliBri', ...SPALTEN.slice(1)];
const zahl = (n: number) => n.toLocaleString('de-DE');
const fink = headlessErgebnis.modelle.kolibri;
const min = Math.min(...v.hochrechnung.map((h) => h.mittel));
const max = Math.max(...v.hochrechnung.map((h) => h.mittel));

const spanne = (w: readonly number[]) => [Math.min(...w), Math.max(...w)] as const;
const [ohneMin, ohneMax] = spanne(v.hochrechnung.map((h) => h.ohneFormular));
const [tabMin, tabMax] = spanne(v.sammlungProzent);
const nachbauten = spanne(v.bilanz.nachbauten.map((b) => b.bestanden)).join(t(' bis '));
const issue = (n: number) => <a href={`https://github.com/public-ui/kolibri/issues/${n}`}>#{n}</a>;

type Tab = (p: { id: string; kopf: string[]; zeilen: ReactNode[][] }) => ReactNode;

/** Die Ergebnisse mit vollem Funktionsumfang; Zahlen aus vollumfang-ergebnis.ts. */
export function Vollumfang({ Tabelle }: { Tabelle: Tab }) {
	const anzahl = v.code.length;
	return (
		<>
			<p className="section-intro">
				{t(
					'{{anzahl}} Komponenten sind auf React Aria, Lion, Ark UI und Base UI mit dem Funktionsumfang von KoliBri 5.1.0-rc.2 und Fink 0.12.0 nachgebaut, je Basis mit denselben Prüfungen in drei Läufen. Messstand {{stand}}. Die frühere Stichprobe mit Teilumfang steht eingeklappt am Ende.',
					{ anzahl, stand: v.stand },
				)}
			</p>
			<p className="section-intro">
				{t(
					'KoliBri besteht {{kb}} von {{ka}} Prüfungen, Fink {{fb}} von {{fa}}, die Nachbauten je nach Basis {{nachbauten}} von {{fa}}. Dieser Abstand ist kein neutraler Vergleich: Die Nachbauten sind gegen genau diese Prüfungen entwickelt, KoliBri und Fink wurden unverändert geprüft. Die Fehlschläge stehen unten: Befunde und, getrennt davon, begründetes Verhalten.',
					{ kb: v.bilanz.kolibri.bestanden, ka: v.bilanz.kolibri.alle, fb: v.bilanz.fink.bestanden, fa: v.bilanz.fink.alle, nachbauten },
				)}
			</p>
			<FinkGrid _min="12rem">
				<FinkStatCard
					_level={2}
					_label={t('Nachgebaut')}
					_value={t('{{anzahl}} Komponenten × 4 Basen', { anzahl })}
					_icons="codicon codicon-beaker"
					_tone="brand"
				/>
				<FinkStatCard
					_level={2}
					_label={t('Eigene Zeilen für 97, Headless (geschätzt)')}
					_value={`${zahl(min)} – ${zahl(max)}`}
					_icons="codicon codicon-code"
					_tone="neutral"
				/>
				<FinkStatCard _level={2} _label={t('Eigene Zeilen heute auf KoliBri (gezählt)')} _value={zahl(fink)} _icons="codicon codicon-code" _tone="success" />
				<FinkStatCard
					_level={2}
					_label={t('Prüfungen bestanden, KoliBri')}
					_value={t('{{bestanden}} von {{alle}}', v.bilanz.kolibri)}
					_icons="codicon codicon-checklist"
					_tone="neutral"
				/>
			</FinkGrid>

			<section className="section" aria-labelledby="vu-hoch">
				<h2 id="vu-hoch">{t('Hochrechnung auf {{alle}} Komponenten', { alle: v.komponenten })}</h2>
				<p className="section-intro">
					{t(
						'Mit vollem Funktionsumfang liegt der Nachbau aller {{alle}} Komponenten auf einer Headless-Basis bei geschätzt {{min}} bis {{max}} eigenen Zeilen, der KoliBri-Weg heute bei {{fink}}. Lion braucht am wenigsten eigenen Code. Beim Gewicht lädt die Seite mit den {{anzahl}} nachgebauten Komponenten auf jeder Headless-Basis weniger als mit Fink. Der Vorsprung kommt bei React Aria fast nur aus der kleineren leeren Seite.',
						{ alle: v.komponenten, anzahl, min: zahl(min), max: zahl(max), fink: zahl(fink) },
					)}
				</p>
				<p className="section-intro">
					{t(
						'Die Headless-Werte sind geschätzt: je Art der Mittelwert der gemessenen Komponenten mal Anzahl. Der Fink-Wert von {{fink}} Zeilen ist gezählt (eigene Fink-Komponenten; die übernommenen kosten 0). Beide Zahlen sind deshalb nur grob vergleichbar.',
						{ fink: zahl(fink) },
					)}
				</p>
				<Tabelle
					id="vu-hoch"
					kopf={[t('Basis'), t('Eigene Zeilen (Mittel)'), t('Spanne'), t('Zuwachs KB gzip (Schätzung)'), t('Mit leerer Seite')]}
					zeilen={[
						[NAMEN.fink, zahl(fink), t('gezählt'), zahl(v.finkKb), zahl(v.finkKbGesamt)],
						...v.hochrechnung.map((h) => [NAMEN[h.id], zahl(h.mittel), `${zahl(h.min)} – ${zahl(h.max)}`, zahl(h.kb), zahl(h.kbGesamt)]),
					]}
				/>
				<p className="small muted">
					{t(
						'Die Zeilen sind eher zu hoch geschätzt: input-text enthält die gemeinsame Formularlogik und geht in den Mittelwert für 18 Komponenten ein. Zählt es nur einmal, sind es {{ohneMin}} bis {{ohneMax}} Zeilen. Überlagerungen, Datensammlungen und Datumswahl haben nur je einen Messwert; allein die Tabelle steht für {{tabMin}} bis {{tabMax}} % der Summe. Die KB sind linear aus dem Zuwachs je Baustein gerechnet und eher zu hoch. Der Abstand zwischen React Aria und Fink hängt davon ab, mit welcher der {{anzahl}} Komponenten die Rechnung beginnt (hier input-text). Samt leerer Seite bleibt React Aria in {{leichter}} von {{anzahl}} Fällen leichter.',
						{ ohneMin: zahl(ohneMin), ohneMax: zahl(ohneMax), tabMin, tabMax, anzahl, leichter: v.ariaLeichter },
					)}
				</p>
			</section>

			<section className="section" aria-labelledby="vu-code">
				<h2 id="vu-code">{t('Eigene Codezeilen je Komponente')}</h2>
				<Tabelle id="vu-code" kopf={[t('Komponente'), ...SPALTEN]} zeilen={v.code.map((k) => [<code key="k">{k.id}</code>, ...k.werte.map(zahl)])} />
				<p className="small muted">
					{t('Gemeinsame Hilfsdateien kommen je Basis einmal dazu: {{fink}} Zeilen bei Fink, {{min}} bis {{max}} bei den Nachbauten.', {
						fink: v.gemeinsam[0],
						min: Math.min(...v.gemeinsam.slice(1)),
						max: Math.max(...v.gemeinsam.slice(1)),
					})}
				</p>
			</section>

			<section className="section" aria-labelledby="vu-kb">
				<h2 id="vu-kb">{t('Geladen mit allen Komponenten auf einer Seite (KB gzip)')}</h2>
				<Tabelle
					id="vu-kb"
					kopf={[t('Basis'), t('Leere Seite'), t('Zuwachs'), t('Zusammen')]}
					zeilen={v.seiteKb.map((s) => [NAMEN[s.id], zahl(s.leer), zahl(s.zuwachs), zahl(Math.round(s.leer + s.zuwachs))])}
				/>
			</section>

			<section className="section" aria-labelledby="vu-pruef">
				<h2 id="vu-pruef">{t('Prüfungen: in allen drei Läufen bestanden')}</h2>
				<Tabelle id="vu-pruef" kopf={[t('Komponente'), ...PRUEFSPALTEN]} zeilen={v.pruefungen.map((k) => [<code key="k">{k.id}</code>, ...k.werte])} />
			</section>

			<section className="section" aria-labelledby="vu-fehler">
				<h2 id="vu-fehler">{t('Wo KoliBri und Fink durchfallen')}</h2>
				<p className="section-intro">
					{t(
						'KoliBri ohne Fink besteht {{kb}} von {{ka}} Prüfungen, Fink {{fb}} von {{fa}}. Beide scheitern in allen drei Läufen an denselben drei Prüfungen. Bei Fink schwanken zwei weitere: Die Tag-Eingabe leert das Feld nicht, wenn Enter unmittelbar auf die Eingabe folgt, und der Tooltip von input-text fehlte in einem Lauf.',
						{ kb: v.bilanz.kolibri.bestanden, ka: v.bilanz.kolibri.alle, fb: v.bilanz.fink.bestanden, fa: v.bilanz.fink.alle },
					)}
				</p>
				<Tabelle
					id="vu-fehler"
					kopf={[t('Komponente'), t('Befund'), t('Prüfungen'), t('Issue')]}
					zeilen={[
						['input-text, input-checkbox', t('Der Info-Knopf wird Teil des Feldnamens, etwa „Vorname Info“, weil er im label-Element liegt.'), 2, issue(12065)],
					]}
				/>
			</section>

			<section className="section" aria-labelledby="vu-begruendet">
				<h2 id="vu-begruendet">{t('Begründet, kein Befund')}</h2>
				<Tabelle
					id="vu-begruendet"
					kopf={[t('Komponente'), t('Verhalten'), t('Begründung'), t('Issue')]}
					zeilen={[
						[
							'button',
							t('_inline hebt die Mindesthöhe von 44 Pixeln nicht auf.'),
							t(
								'Bekannte, dokumentierte Einschränkung (KNOWN_ISSUES, dort bei kol-link-button als beabsichtigt). Die Prüfung zählt weiter als nicht bestanden.',
							),
							issue(11717),
						],
						[
							'button, input-text, input-checkbox',
							t('_syncValueBySelector wirkt nur im experimentellen Modus.'),
							t('So dokumentiert; in 5.1.0-rc.1 ist die Eigenschaft intern und wird nicht mehr geprüft.'),
							'–',
						],
						[
							'input-text',
							t('onBlur beim Verlassen über den Knopf im Feld.'),
							t('Mit 5.1.0-rc.2 (KoliBri PR 12137) in allen drei Läufen bestanden: onBlur kommt einmal, am ganzen Feld.'),
							issue(12068),
						],
						[
							'button',
							t('type submit ruft onClick auf.'),
							t(
								'Seit 5.1.0-rc.2 verhält sich der Host wie ein natives Element, und ein nativer Absende-Knopf meldet den Klick. Die Prüfung ist seit 01.01.2027 darauf umgestellt und bestanden.',
							),
							'–',
						],
						[
							'combobox',
							t('onChange kommt erst beim Verlassen des Felds, auch nach dem Löschknopf.'),
							t(
								'Wie beim nativen Feld: Solange der Fokus im Baustein bleibt, hält KoliBri change zurück. Zwei Prüfungen sind seit 01.01.2027 darauf umgestellt und bestanden.',
							),
							'–',
						],
						[
							'input-text',
							t('type search: Nach dem Löschknopf kommt kein change.'),
							t(
								'Wie beim nativen Suchfeld: Das Leeren kommt als input, der Wert ist wieder der zuletzt übernommene. Die Prüfung ist seit 01.01.2027 darauf umgestellt und bestanden.',
							),
							'–',
						],
					]}
				/>
			</section>

			<section className="section" aria-labelledby="vu-bekannt">
				<h2 id="vu-bekannt">{t('Bekannte Einschränkungen aus KoliBri develop')}</h2>
				<p className="section-intro">
					{t(
						'KoliBri führt in KNOWN_ISSUES.de.md bekannte Einschränkungen durch Browser, Screenreader und Betriebssystem (Tag 5.1.0-rc.1, Commit a6409f6c82). Von den Fehlschlägen steht dort nur _inline (#11717), beschrieben für kol-link-button als beabsichtigt. Umgekehrt prüft unser Vergleich keine der Einschränkungen in der Tabelle, weil er nur in Chromium und ohne Screenreader läuft. Ein bestandener Test widerlegt sie also nicht.',
					)}
				</p>
				<Tabelle
					id="vu-bekannt"
					kopf={[t('Komponente'), t('Einschränkung'), t('Betrifft (eingeschätzt)')]}
					zeilen={[
						[
							'button',
							t('NVDA sagt bei einem nativen Klick-Listener am Host zusätzlich „anklickbar“ an.'),
							t('Web Components: KoliBri, Fink, vermutlich auch Lion'),
						],
						['input-text', t('Firefox: Textauswahl verhält sich in Web Components uneinheitlich.'), t('Web Components: KoliBri, Fink, vermutlich auch Lion')],
						[
							'input-text',
							t('Chrome unter Windows: Ein leeres Feld bekommt beim Klick neben das Eingabefeld manchmal keinen Fokus.'),
							t('Web Components: KoliBri, Fink, vermutlich auch Lion'),
						],
						['input-text', t('Suchfeld: Aussehen und Löschsymbol hängen vom Browser ab.'), t('Basen mit nativem Suchfeld')],
						['input-text', t('NVDA liest Vorschläge zum automatischen Ausfüllen nicht immer vor.'), t('Alle Basen')],
						['input-text, input-checkbox', t('aria-details wird von VoiceOver, TalkBack und Narrator ignoriert.'), t('Alle Basen')],
						[
							'table-stateful',
							t('VoiceOver sagt eine externe Beschriftung über _ariaLabelledby nicht an.'),
							t('Web Components: KoliBri, Fink, vermutlich auch Lion'),
						],
						['table-stateful', t('NVDA sagt eine geänderte Sortierung manchmal nicht an.'), t('Alle Basen')],
						['table-stateful', t('Feste Tabellenköpfe werden nicht unterstützt.'), t('KoliBri, Fink; bei den Nachbauten nicht geprüft')],
						['dialog', t('Ein zweites Escape schließt den Dialog, auch wenn die Anwendung das Abbrechen verhindert.'), t('Basen mit nativem dialog-Element')],
						['tabs', t('NVDA liest einen neu fokussierten Reiter doppelt vor.'), t('Fehler in NVDA, vermutlich alle Basen')],
					]}
				/>
				<p className="small muted">
					{t(
						'Wen eine Einschränkung betrifft, ist aus ihrer Ursache abgeleitet und an den Nachbauten nicht gemessen. Einschränkungen der Plattform zählen deshalb weder für noch gegen eine Basis.',
					)}
				</p>
				<p className="small">
					<a href="https://github.com/public-ui/kolibri/blob/develop/KNOWN_ISSUES.de.md">{t('Vollständige Liste in KoliBri')}</a>
				</p>
			</section>

			<section className="section" aria-labelledby="vu-befunde">
				<h2 id="vu-befunde">{t('Befunde und Abweichungen')}</h2>
				<ul className="prose">
					<li>
						{t(
							'Headless: React Aria besteht bei der Tabelle {{tabelle}} Prüfungen. Es führt sie als Raster, Pfeiltasten wandern über Zeilen statt zwischen den Auswahlfeldern; das scheitert in jedem Lauf. Die Prüfungen zum Blättern und zur Auswahl schwanken zwischen den Läufen. Base UI springt in der Combobox mit Pos1 und Ende nicht in der Liste. Bei Lion kommen name und value des Knopfs beim Absenden nicht im Formular an. Lion, Ark UI und Base UI haben keinen Tabellen-Baustein.',
							{ tabelle: v.pruefungen.find((p) => p.id === 'table-stateful')!.werte[2].replace('/', ' / ') },
						)}
					</li>
					<li>
						{t(
							'Grenzen: Die Prüfungen stammen aus dem Experiment und erlauben an einzelnen Stellen Toleranzen je Basis. Nur Chromium, keine Screenreader. Fink und dieser Bericht entstehen im Umfeld des KoliBri-Teams.',
						)}
					</li>
				</ul>
			</section>
		</>
	);
}
