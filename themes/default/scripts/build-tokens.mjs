import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const source = JSON.parse(readFileSync(join(root, 'src/tokens/tokens.json'), 'utf8'));
mkdirSync(join(root, 'src/tokens'), { recursive: true });

/** KoliBri-Theme-Hooks von @public-ui/theme-default, die aus Fink-Tokens gespeist werden. */
const kolibriHooks = {
	'--kolibri-border-radius': 'var(--fink-radius-md)',
	'--kolibri-border-width': 'var(--fink-border-width)',
	'--kolibri-font-family': 'var(--fink-font-family)',
	'--kolibri-font-size': 'var(--fink-font-size)',
	'--kolibri-spacing': 'var(--fink-space-base)',
	...Object.fromEntries(
		[
			'backdrop',
			'danger',
			'edge',
			'ink',
			'light',
			'mute',
			'mute-variant',
			'overlay',
			'primary',
			'primary-variant',
			'secondary',
			'shadow',
			'subtle',
			'success',
			'surface',
			'text',
			'visited',
			'warning',
		].map((name) => [`--kolibri-color-${name}`, `var(--fink-color-${name})`]),
	),
};

/** Liefert die CSS-Deklarationen und die flache Token-Tabelle eines Token-Satzes. */
const compile = (set) => {
	const entries = [];
	const flat = {};
	for (const [group, tokens] of Object.entries(set)) {
		if (group.startsWith('$')) continue;
		for (const [name, token] of Object.entries(tokens)) {
			const cssName = `--fink-${group}-${name}`;
			const value = 'light' in token ? `light-dark(${token.light}, ${token.dark})` : token.value;
			entries.push([cssName, value]);
			flat[`${group}.${name}`] = {
				cssVar: cssName,
				description: token.$description ?? '',
				...('light' in token ? { light: token.light, dark: token.dark } : { value: token.value }),
			};
		}
	}
	return { entries, flat };
};

const declare = (entries) => [...entries, ...Object.entries(kolibriHooks)].map(([k, v]) => `\t${k}: ${v};`).join('\n');

const { entries, flat } = compile(source);
const declarations = declare(entries);

/*
 * Nur das Fink-Theme ist eingebaut. Weitere Themes (Stil-Adaptionen, KoliBri-Default, externe KoliBri-Themes) sind
 * eigene Module außerhalb der Bibliothek und bringen ihren Token-Block über defineFinkTheme mit. Der Block wiederholt
 * die --kolibri-*-Hooks; der Selektor [data-theme='fink'] setzt die Basis-Tokens innerhalb eines anderen Themes zurück.
 */
const themeCss = `:root,\n[data-theme='fink'] {\n${declarations}\n}`;

// Dokumentebene: von @fink-ui/components als tokens.css neben fink.css ausgeliefert.
const css = `/* Generiert aus src/tokens/tokens.json – nicht bearbeiten. */
${themeCss}
`;
writeFileSync(join(root, 'tokens.css'), css);

const keys = Object.keys(flat)
	.map((k) => JSON.stringify(k))
	.join(' | ');
const ts = `/* Generiert von scripts/build-tokens.mjs aus src/tokens – nicht bearbeiten. */
export type TokenPath = ${keys};
export interface TokenInfo {
	cssVar: string;
	description: string;
	light?: string;
	dark?: string;
	value?: string;
}
export const tokens: Record<TokenPath, TokenInfo> = ${JSON.stringify(flat, null, '\t')};
/** Token-Deklarationen ohne Selektor, z. B. für :host im Theme. */
export const tokenDeclarations: string = ${JSON.stringify(declarations)};
/** Stylesheet der Basis-Tokens auf :root und [data-theme='fink']. */
export const themeCss: string = ${JSON.stringify(themeCss)};
export const cssVar = (path: TokenPath): string => \`var(\${tokens[path].cssVar})\`;
/** Zuordnung der KoliBri-Theme-Hooks zu Fink-Tokens; jeder Theme-Block wiederholt sie. */
export const kolibriHooks: Record<string, string> = ${JSON.stringify(kolibriHooks, null, '\t')};
`;
writeFileSync(join(root, 'src/tokens/generated.ts'), ts);
console.log(`@fink-ui/theme-default tokens: ${entries.length} Tokens, ${Object.keys(kolibriHooks).length} KoliBri-Hooks`);
