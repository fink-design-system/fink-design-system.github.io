import { Fragment, type MouseEvent } from 'react';
import ReactMarkdown from 'react-markdown';
import rehypeSlug from 'rehype-slug';
import remarkGfm from 'remark-gfm';
import { FinkLink, FinkPageHeader } from '@fink-ui/react';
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

/**
 * Redaktionelle Fassung des DX-Reports für die Website: Ergebnis, Entscheidungstabelle, Zahlen, offene Punkte.
 * Quelle der Wahrheit ist das Rohdokument docs/dx-report-frameworks.md im Library-Repo — dort stehen alle Belege
 * (E-…-Messzeilen), die Kreuzverhör-Runden und der Verlauf. Die Zahlen dieser Fassung sind daraus übernommen.
 */
export function DxReport() {
	return (
		<>
			<FinkPageHeader _heading="DX-Report" />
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
					{report}
				</ReactMarkdown>
			</article>
		</>
	);
}
