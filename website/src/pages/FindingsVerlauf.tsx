import { FinkDetails, FinkStatus } from '@fink-ui/react';
import type { ReactNode } from 'react';
import { t } from '../i18n';
import { type Finding, findingGruppen, messlaeufe, type Stand } from '../site/findings';

type Tab = (p: { id: string; kopf: string[]; zeilen: ReactNode[][] }) => ReactNode;

const issue = (n?: number) => (n ? <a href={`https://github.com/public-ui/kolibri/issues/${n}`}>#{n}</a> : '–');

/** Reihenfolge der Anzeige: was noch zu tun ist, zuerst. */
const STAENDE: { stand: Stand; tone: 'warning' | 'brand' | 'neutral' | 'success' }[] = [
	{ stand: 'offen', tone: 'warning' },
	{ stand: 'nicht nachgeprüft', tone: 'brand' },
	{ stand: 'begründet', tone: 'neutral' },
	{ stand: 'gelöst', tone: 'success' },
];

const rang = (stand: Stand) => STAENDE.findIndex((s) => s.stand === stand);

const status = (stand: Stand, anzahl?: number) => (
	<FinkStatus key={stand} _label={anzahl === undefined ? t(stand) : `${anzahl} ${t(stand)}`} _tone={STAENDE[rang(stand)].tone} />
);

const kopf = () => [t('Komponente'), t('Stand'), t('Befund'), t('Nachweis'), t('Seit'), t('Issue')];

const zeile = (f: Finding) => [f.wo, status(f.stand), t(f.finding), t(f.nachweis), f.seit, issue(f.issue)];

/** Alle Findings aus allen Messphasen mit ihrem Stand; Daten in findings.ts. */
export function FindingsVerlauf({ Tabelle }: { Tabelle: Tab }) {
	const alle = findingGruppen.flatMap((g) => g.eintraege);
	const zahl = (stand: string) => alle.filter((f) => f.stand === stand).length;
	return (
		<section className="section" aria-labelledby="verlauf-findings">
			<h2 id="verlauf-findings">{t('Alle Findings im Verlauf')}</h2>
			<p className="section-intro">
				{t(
					'{{alle}} Findings seit dem 05.12.: {{geloest}} gelöst, {{offen}} offen, {{begruendet}} begründet, {{ungeprueft}} nicht nachgeprüft. Erledigte Einträge bleiben stehen.',
					{
						alle: alle.length,
						geloest: zahl('gelöst'),
						offen: zahl('offen'),
						begruendet: zahl('begründet'),
						ungeprueft: zahl('nicht nachgeprüft'),
					},
				)}
			</p>
			<h3 id="verlauf-laeufe">{t('Kennzahlen je Messlauf')}</h3>
			<Tabelle
				id="verlauf-laeufe"
				kopf={[t('Messlauf'), 'KoliBri', t('Stichprobe, alle Basen'), t('Voller Umfang, KoliBri'), t('Voller Umfang, Fink'), t('Volle Seite, KB gzip')]}
				zeilen={messlaeufe.map((m) => [m.datum, m.kolibri, m.stichprobe, m.vollumfang, m.fink, m.kb])}
			/>
			<p className="small muted">
				{t(
					'Am 31.12. wurde der Prüfumfang um die drei Prüfungen zu _syncValueBySelector verkleinert. Am 01.01. wurden vier Prüfungen auf das native Ereignisverhalten von 5.1.0-rc.2 umgestellt; mit der alten Vorgabe bestanden KoliBri 145 von 152 und Fink 169 von 177.',
				)}
			</p>
			{findingGruppen.map((g) => {
				const id = `verlauf-${g.id}`;
				const aktuell = g.eintraege.filter((f) => f.stand !== 'gelöst').sort((a, b) => rang(a.stand) - rang(b.stand));
				const geloest = g.eintraege.filter((f) => f.stand === 'gelöst');
				return (
					<div className="findings-group" key={g.id}>
						<h3 id={id}>{t(g.titel)}</h3>
						<div className="findings-counts">
							{STAENDE.map(({ stand }) => {
								const anzahl = g.eintraege.filter((f) => f.stand === stand).length;
								return anzahl > 0 && status(stand, anzahl);
							})}
						</div>
						{aktuell.length > 0 && <Tabelle id={id} kopf={kopf()} zeilen={aktuell.map(zeile)} />}
						{geloest.length > 0 && (
							<FinkDetails _label={t('{{titel}}: gelöst ({{anzahl}})', { titel: t(g.titel), anzahl: geloest.length })}>
								<span id={`${id}-geloest`} className="visually-hidden">
									{t('{{titel}}, gelöst', { titel: t(g.titel) })}
								</span>
								<Tabelle id={`${id}-geloest`} kopf={kopf()} zeilen={geloest.map(zeile)} />
							</FinkDetails>
						)}
					</div>
				);
			})}
		</section>
	);
}
