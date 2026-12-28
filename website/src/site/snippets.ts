import { useEffect, useState } from 'react';
import { language } from '../i18n';
import type { CodeVariants } from './CodeBlock';

type Snippets = Record<string, CodeVariants>;

let loading: Promise<Snippets> | undefined;

/** Erzeugte Snippets der Sprache (website/snippets), als eigener Chunk erst beim ersten Aufklappen geladen. */
const loadSnippets = () => (loading ??= (language === 'en' ? import('virtual:snippets/en') : import('virtual:snippets/de')).then((module) => module.default));

/**
 * Code zu einer Demo: `<Komponente>/<Nummer der Demo>` im Katalog, `pattern/<id>` in den Patterns. Er entsteht beim Build
 * aus dem Quelltext der Demo und passt damit immer zur Anzeige.
 */
export function useSnippet(key: string, active: boolean): CodeVariants | undefined {
	const [snippets, setSnippets] = useState<Snippets>();
	useEffect(() => {
		if (active && !snippets) void loadSnippets().then(setSnippets);
	}, [active, snippets]);
	return snippets?.[key];
}
