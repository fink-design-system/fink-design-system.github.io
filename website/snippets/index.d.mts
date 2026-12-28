import type { Plugin } from 'vite';

export interface Snippet {
	react: string;
	html: string;
	css?: string;
}

export declare const createSnippets: (root: string, language: 'de' | 'en') => Promise<Record<string, Snippet>>;
export declare const compositionSources: (root: string, language: 'de' | 'en') => Promise<Record<string, import('@fink-ui/react').FinkCodeTab[]>>;
export declare const snippets: () => Plugin;
