import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { FinkPageHeader } from '@fink-ui/react';
import report from '../content/dx-report-frameworks.md?raw';

/**
 * Der DX-Report als Kopie von docs/dx-report-frameworks.md im Library-Repo (dort liegt die Quelle der Wahrheit).
 * Bei jeder Nachmessung im Library-Repo die Kopie mitschieben; der Stand-Kopf in der Datei zeigt das Datum.
 */
export function DxReport() {
	return (
		<>
			<FinkPageHeader _heading="DX-Report" />
			<p className="dx-report-meta">
				Quelle: <code>docs/dx-report-frameworks.md</code> im Repository <strong>component-library</strong> (Quelle der Wahrheit). Diese Kopie folgt dem Stand
				01.01.2027 — Version 4.7, Fink 0.12.1, KoliBri 5.1.0-rc.2. Text auf Deutsch.
			</p>
			<article className="dx-report">
				<ReactMarkdown remarkPlugins={[remarkGfm]}>{report}</ReactMarkdown>
			</article>
		</>
	);
}
