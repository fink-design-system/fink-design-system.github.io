import { FinkButton } from '@fink-ui/react';
import { useState, type ReactNode } from 'react';
import { t } from '../i18n';
import { CodeBlock } from './CodeBlock';
import { useSnippet } from './snippets';

interface DemoProps {
	title: string;
	children: ReactNode;
	/** Schlüssel des erzeugten Codes (siehe ./snippets). */
	snippet: string;
	plain?: boolean;
	/** Code direkt ausgeklappt zeigen. */
	codeOpen?: boolean;
}

/** Live-Beispiel mit umschaltbarem Quellcode in Tabs (React, Web Component, CSS); der Code entsteht aus dem Beispiel selbst. */
export function Demo({ title, children, snippet, plain, codeOpen = false }: DemoProps) {
	const [showCode, setShowCode] = useState(codeOpen);
	const code = useSnippet(snippet, showCode);
	return (
		<section className="demo" aria-label={t('Beispiel: {{title}}', { title })}>
			<div className="demo-head">
				<h2>{title}</h2>
				<FinkButton
					_label={showCode ? t('Code ausblenden') : t('Code anzeigen')}
					_icons="codicon codicon-code"
					_variant="tertiary"
					_ariaExpanded={showCode}
					_on={{ onClick: () => setShowCode((v) => !v) }}
				/>
			</div>
			<div className={plain ? 'demo-stage demo-stage--plain' : 'demo-stage'}>{children}</div>
			{showCode && code && (
				<div className="demo-code">
					<CodeBlock code={code} />
				</div>
			)}
		</section>
	);
}
