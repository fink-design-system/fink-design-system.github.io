import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { FinkLink, FinkPageHeader } from '@fink-ui/react';
import report from '../content/dx-report.md?raw';

/**
 * Redaktionelle Fassung des DX-Reports für die Website: Ergebnis, Entscheidungstabelle, Zahlen, offene Punkte.
 * Quelle der Wahrheit ist das Rohdokument docs/dx-report-frameworks.md im Library-Repo — dort stehen alle Belege
 * (E-…-Messzeilen), die Kreuzverhör-Runden und der Verlauf. Die Zahlen dieser Fassung sind daraus übernommen.
 */
export function DxReport() {
	return (
		<>
			<FinkPageHeader _heading="DX-Report" />
			<p className="dx-report-meta">
				Redaktionelle Fassung für die Website. Das Rohdokument mit allen Belegen (E-…-Messzeilen), den Kreuzverhör-Runden und dem Verlauf der elf
				Report-Versionen liegt als{' '}
				<FinkLink
					_label="docs/dx-report-frameworks.md"
					_href="https://github.com/deleonio/component-library/blob/develop/docs/dx-report-frameworks.md"
					_target="_blank"
				/>{' '}
				im Repository <strong>component-library</strong>; die Rohdaten der Messreihen in{' '}
				<FinkLink
					_label="experiments/dx-adapter/history"
					_href="https://github.com/deleonio/component-library/tree/develop/experiments/dx-adapter/history"
					_target="_blank"
				/>
				.
			</p>
			<article className="dx-report">
				<ReactMarkdown remarkPlugins={[remarkGfm]}>{report}</ReactMarkdown>
			</article>
		</>
	);
}
