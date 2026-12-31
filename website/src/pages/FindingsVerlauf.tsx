import type { ReactNode } from 'react';
import { t } from '../i18n';
import { findingGruppen, messlaeufe } from '../site/findings';

type Tab = (p: { id: string; kopf: string[]; zeilen: ReactNode[][] }) => ReactNode;

const issue = (n?: number) => (n ? <a href={`https://github.com/public-ui/kolibri/issues/${n}`}>#{n}</a> : '–');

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
			<p className="small muted">{t('Am 31.12. wurde der Prüfumfang um die drei Prüfungen zu _syncValueBySelector verkleinert.')}</p>
			{findingGruppen.map((g) => (
				<div key={g.id}>
					<h3 id={`verlauf-${g.id}`}>{t(g.titel)}</h3>
					<Tabelle
						id={`verlauf-${g.id}`}
						kopf={[t('Komponente'), t('Befund'), t('Seit'), t('Stand'), t('Nachweis'), t('Issue')]}
						zeilen={g.eintraege.map((f) => [f.wo, t(f.finding), f.seit, t(f.stand), t(f.nachweis), issue(f.issue)])}
					/>
				</div>
			))}
		</section>
	);
}
