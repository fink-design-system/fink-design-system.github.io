import { FinkGrid, FinkStatCard } from '@fink-ui/react';
import type { ReactNode } from 'react';
import { t } from '../i18n';
import { headlessErgebnis } from '../site/headless-ergebnis';
import { vollumfang as v } from '../site/vollumfang-ergebnis';

const NAMEN: Record<string, string> = { fink: 'Fink (KoliBri)', 'react-aria': 'React Aria', lion: 'Lion', ark: 'Ark UI', 'base-ui': 'Base UI' };
const SPALTEN = Object.values(NAMEN);
const PRUEFSPALTEN = ['Fink', 'KoliBri', ...SPALTEN.slice(1)];
const leer = (id: string) => zahl(v.seiteKb.find((s) => s.id === id)!.leer);
const zahl = (n: number) => n.toLocaleString('de-DE');
const fink = headlessErgebnis.modelle.kolibri;
const min = Math.min(...v.hochrechnung.map((h) => h.mittel));
const max = Math.max(...v.hochrechnung.map((h) => h.mittel));

type Tab = (p: { id: string; kopf: string[]; zeilen: ReactNode[][] }) => ReactNode;

/** Die Ergebnisse mit vollem Funktionsumfang; Zahlen aus vollumfang-ergebnis.ts. */
export function Vollumfang({ Tabelle }: { Tabelle: Tab }) {
	const anzahl = v.code.length;
	return (
		<>
			<p className="section-intro">
				{t(
					'{{anzahl}} Komponenten sind auf React Aria, Lion, Ark UI und Base UI mit dem Funktionsumfang von KoliBri 5.0.0 und Fink 0.10.1 nachgebaut, je Basis mit denselben Prüfungen in drei Läufen. Messstand {{stand}}. Die frühere Stichprobe mit Teilumfang steht eingeklappt am Ende.',
					{ anzahl, stand: v.stand },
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
					_label={t('Eigene Zeilen für 97, Headless')}
					_value={`${zahl(min)} – ${zahl(max)}`}
					_icons="codicon codicon-code"
					_tone="neutral"
				/>
				<FinkStatCard _level={2} _label={t('Eigene Zeilen heute auf KoliBri')} _value={zahl(fink)} _icons="codicon codicon-code" _tone="success" />
			</FinkGrid>

			<section className="section" aria-labelledby="vu-hoch">
				<h2 id="vu-hoch">{t('Hochrechnung auf {{alle}} Komponenten', { alle: v.komponenten })}</h2>
				<p className="section-intro">
					{t(
						'Mit vollem Funktionsumfang liegt der Nachbau aller {{alle}} Komponenten auf einer Headless-Basis bei geschätzt {{min}} bis {{max}} eigenen Zeilen, der KoliBri-Weg heute bei {{fink}}. Lion braucht am wenigsten eigenen Code. Beim Gewicht lädt die Seite mit den {{anzahl}} nachgebauten Komponenten auf jeder Headless-Basis weniger als mit Fink. Der Vorsprung kommt bei React Aria fast nur aus der kleineren leeren Seite; je weiterem Baustein wächst React Aria stärker als Fink.',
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
					kopf={[t('Basis'), t('Eigene Zeilen (Mittel)'), t('Spanne'), t('Zuwachs KB gzip (Schätzung)')]}
					zeilen={[
						[NAMEN.fink, zahl(fink), t('gezählt'), zahl(v.finkKb)],
						...v.hochrechnung.map((h) => [NAMEN[h.id], zahl(h.mittel), `${zahl(h.min)} – ${zahl(h.max)}`, zahl(h.kb)]),
					]}
				/>
				<p className="small muted">
					{t(
						'Überlagerungen, Datensammlungen und Datumswahl haben nur je einen Messwert. Bei den einfachen Elementen enthält input-text die gemeinsame Formularlogik, was den Mittelwert eher anhebt. Die KB sind der Zuwachs gegenüber der leeren Seite, linear aus dem Zuwachs je Baustein gerechnet und eher zu hoch. Die leere Seite kommt dazu, bei Fink {{fink}} KB, bei React Aria {{aria}} KB.',
						{ fink: leer('fink'), aria: leer('react-aria') },
					)}
				</p>
			</section>

			<section className="section" aria-labelledby="vu-code">
				<h2 id="vu-code">{t('Eigene Codezeilen je Komponente')}</h2>
				<Tabelle id="vu-code" kopf={[t('Komponente'), ...SPALTEN]} zeilen={v.code.map((k) => [<code key="k">{k.id}</code>, ...k.werte.map(zahl)])} />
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
						'KoliBri ohne Fink besteht {{kb}} von {{ka}} Prüfungen, Fink {{fb}} von {{fa}}. Fink scheitert an denselben Prüfungen wie KoliBri und zusätzlich an der eigenen Tag-Eingabe. Die gemeinsamen Fehlschläge treten in allen drei Läufen auf, der Fehler der Tag-Eingabe nur zeitweise.',
						{ kb: v.bilanz.kolibri.bestanden, ka: v.bilanz.kolibri.alle, fb: v.bilanz.fink.bestanden, fa: v.bilanz.fink.alle },
					)}
				</p>
				<Tabelle
					id="vu-fehler"
					kopf={[t('Komponente'), t('Befund'), t('Prüfungen')]}
					zeilen={[
						['input-text, input-checkbox', t('Der Info-Knopf wird Teil des Feldnamens, etwa „Vorname Info“, weil er im label-Element liegt.'), 2],
						['input-text, input-checkbox, tabs', t('Wird _hideLabel nachträglich gesetzt, erscheint kein Tooltip.'), 3],
						['button, input-text, input-checkbox', t('_syncValueBySelector überträgt den Wert nur im experimentellen Modus (so dokumentiert).'), 3],
						['button', t('name und value kommen beim Absenden nicht im Formular an.'), 1],
						['button', t('_inline hebt die Mindesthöhe von 44 Pixeln nicht auf.'), 1],
						['input-checkbox', t('onClick wird nie aufgerufen, weder mit der Maus noch mit der Tastatur.'), 1],
						['input-text', t('Verlässt der Fokus das Feld über den Knopf im Feld, fehlt onBlur.'), 1],
						['tabs', t('Im Hochkontrastmodus sieht der Fokus auf dem gewählten Reiter aus wie die Auswahl.'), 1],
						['pagination', t('aria-current sitzt auf einem umschließenden div statt auf dem Knopf.'), 1],
						[
							'tag-input',
							t(
								'Folgt Enter oder Komma sofort auf die Eingabe, bleibt der Text zeitweise im Feld stehen (in 21 von 40 Wiederholungen). Das ist ein Fehler von Fink, nicht von KoliBri.',
							),
							1,
						],
					]}
				/>
			</section>

			<section className="section" aria-labelledby="vu-befunde">
				<h2 id="vu-befunde">{t('Befunde und Abweichungen')}</h2>
				<ul className="prose">
					<li>
						{t(
							'Headless: React Aria führt die Tabelle als Raster, Pfeiltasten wandern über Zeilen; die Prüfung zum Blättern schwankt zwischen den Läufen, in früheren Läufen auch die zur Auswahl. Base UI springt in der Combobox mit Pos1 und Ende nicht in der Liste. Bei Lion kommen name und value des Knopfs beim Absenden nicht im Formular an. Lion, Ark UI und Base UI haben keinen Tabellen-Baustein.',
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
