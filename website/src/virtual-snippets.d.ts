declare module 'virtual:snippets/de' {
	const snippets: Record<string, import('./site/CodeBlock').CodeVariants>;
	export default snippets;
}

declare module 'virtual:snippets/en' {
	const snippets: Record<string, import('./site/CodeBlock').CodeVariants>;
	export default snippets;
}

declare module 'virtual:starters' {
	const starters: Record<string, import('@fink-ui/react').FinkCodeTab[]>;
	export default starters;
}
