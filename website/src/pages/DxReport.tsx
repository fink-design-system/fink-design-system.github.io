import { Fragment, type MouseEvent } from 'react';
import ReactMarkdown from 'react-markdown';
import rehypeSlug from 'rehype-slug';
import remarkGfm from 'remark-gfm';
import { FinkBarChart, FinkGrid, FinkLink, FinkPageHeader } from '@fink-ui/react';
import { t } from '../i18n';
import report from '../content/dx-report.md?raw';

/** Abschnitte des Reports mit den Anker-IDs, die rehype-slug aus den h2-Überschriften erzeugt. */
const SECTIONS: Array<[string, string]> = [
	['das-ergebnis-in-fünf-sätzen', 'Das Ergebnis'],
	['welcher-weg-für-wen', 'Welcher Weg für wen?'],
	['wo-die-adapter-heute-stehen', 'Wo die Adapter heute stehen'],
	['die-entwicklung-was-sich-in-welcher-version-verbessert-hat', 'Die Entwicklung'],
	['gewicht-und-ladezeit', 'Gewicht und Ladezeit'],
	['formulare-ohne-rezept', 'Formulare ohne Rezept'],
	['was-noch-offen-ist', 'Was noch offen ist'],
	['wie-der-report-entstanden-ist', 'Wie der Report entstanden ist'],
];

/**
 * Die Anker-Links scrollen im Seitenkontext, statt den Hash zu ändern: Der Hash-Router der Website würde einen
 * bloßen `#abschnitt`-Href als Route lesen und auf die Startseite werfen.
 */
const scrollTo = (id: string) => (event: MouseEvent<HTMLAnchorElement>) => {
	event.preventDefault();
	document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
};

function DxDevChart() {
	const versions = ['0.1.12', '0.1.13', '0.6.1', '0.6.2', '0.11.0 / 0.12.1'];
	const points: Array<[string, number[]]> = [
		['React', [10, 15, 16, 17, 17]],
		['Vue', [11, 15, 16, 16, 16]],
		['Angular', [10, 15, 16, 16, 15]],
	];
	return (
		<FinkGrid _min="18rem">
			{points.map(([framework, values]) => (
				<FinkBarChart
					key={framework}
					_label={`${framework}: Punktestand je Version`}
					_labelHeader="Stand"
					_valueHeader="Punkte"
					_unit="von 24"
					_data={[
						...versions.map((version, index) => ({ label: version, value: values[index] })),
						{ label: 'nativ (Referenz)', value: 22, tone: 'warning' as const },
					]}
				/>
			))}
		</FinkGrid>
	);
}

const chartMarker = 'Die Einzelmaßnahmen, in der Version in der sie kamen:';
const reportBeforeChart = report.slice(0, report.indexOf(chartMarker));
const reportAfterChart = report.slice(report.indexOf(chartMarker));

/**
 * Redaktionelle Fassung des DX-Reports für die Website: Ergebnis, Entscheidungstabelle, Zahlen, offene Punkte.
 * Quelle der Wahrheit ist das Rohdokument docs/dx-report-frameworks.md im Library-Repo — dort stehen alle Belege
 * (E-…-Messzeilen), die Kreuzverhör-Runden und der Verlauf. Die Zahlen dieser Fassung sind daraus übernommen.
 */
export function DxReport() {
	return (
		<>
			<p className="report-back">
				<a href="#/reuse">{t('← Zurück zur Übersicht')}</a>
			</p>
			<FinkPageHeader
				_heading="DX-Report"
				_description="Developer Experience der Adapter in React, Vue und Angular: Hürden, Nachmessungen je Release, Punkte gegen native Komponenten. Redaktionelle Fassung; das Rohdokument mit allen Belegen steht im Library-Repo."
			/>
			<nav className="dx-report-toc" aria-label="Inhalt des DX-Reports">
				<strong>Auf dieser Seite:</strong>{' '}
				{SECTIONS.map(([id, label], index) => (
					<Fragment key={id}>
						{index > 0 && ' · '}
						<a href={`#${id}`} onClick={scrollTo(id)}>
							{label}
						</a>
					</Fragment>
				))}
			</nav>
			<p className="dx-report-meta">
				Diese Seite ist die redaktionelle Fassung. Das Rohdokument mit allen Belegen (E-…-Messzeilen), den Kreuzverhör-Runden und dem Verlauf der elf
				Report-Versionen steht als{' '}
				<FinkLink
					_label="docs/dx-report-frameworks.md"
					_href="https://github.com/deleonio/component-library/blob/develop/docs/dx-report-frameworks.md"
					_target="_blank"
				/>{' '}
				im Repository <strong>component-library</strong>; die Rohdaten der Messreihen liegen in{' '}
				<FinkLink
					_label="experiments/dx-adapter/history"
					_href="https://github.com/deleonio/component-library/tree/develop/experiments/dx-adapter/history"
					_target="_blank"
				/>
				.
			</p>
			<article className="dx-report">
				<ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeSlug]}>
					{reportBeforeChart}
				</ReactMarkdown>
				<DxDevChart />
				<ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeSlug]}>
					{reportAfterChart}
				</ReactMarkdown>
			</article>
		</>
	);
}
