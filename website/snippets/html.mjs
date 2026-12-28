/*
 * Web-Component-Code der Live-Beispiele: Die Demos werden mit einem Platzhalter für @fink-ui/react auf dem Server
 * gerendert (Ausgangszustand) und als fink-*-HTML ausgegeben. Text, Zahlen und Schalter werden Attribute in
 * Kebab-Case, Listen und Objekte JSON-Attribute; Ereignisse stehen in einem Skript darunter.
 */
import react from '@vitejs/plugin-react';
import { createRequire } from 'node:module';
import { join } from 'node:path';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createServer } from 'vite';

const STUB = '\0fink-react-stub';
const I18N = '\0fink-i18n-stub';

const kebab = (name) => name.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);
const escapeAttribute = (text, quoteChar) => text.replace(/&/g, '&amp;').replaceAll(quoteChar, quoteChar === '"' ? '&quot;' : '&#39;');

/** Funktionen in Listen und Objekten lassen sich nicht als Attribut schreiben. */
const hasFunction = (value) => typeof value === 'function' || (value !== null && typeof value === 'object' && Object.values(value).some(hasFunction));

const stubPlugin = (root, language) => ({
	name: 'fink-snippet-stubs',
	enforce: 'pre',
	async resolveId(id, importer) {
		if (id === '@fink-ui/react') return STUB;
		if (/(^|\/)i18n$/.test(id) && importer?.startsWith(join(root, 'src'))) return I18N;
		return undefined;
	},
	load(id) {
		if (id === I18N) {
			return `import { en } from '/src/i18n/en.ts';
export const language = ${JSON.stringify(language)};
export const isEnglish = language === 'en';
export const locale = isEnglish ? 'en-GB' : 'de-DE';
export const pick = (de, value) => (isEnglish && value !== undefined ? value : de);
export const t = (key, options = {}) => ((isEnglish && en[key]) || key).replace(/\\{\\{(\\w+)\\}\\}/g, (match, name) => String(options[name] ?? match));`;
		}
		if (id !== STUB) return undefined;
		const names = Object.keys(createRequire(join(root, 'package.json'))('@fink-ui/react'));
		return `import { createElement } from 'react';
export const table = [];
const component = (tag) => ({ children, ref, ...props }) => {
	const own = {};
	const native = {};
	for (const [name, value] of Object.entries(props)) (/^(_|onFink)/.test(name) ? own : native)[name] = value;
	table.push(own);
	return createElement(tag, { 'data-snippet': table.length - 1, ...native }, children);
};
${names
	.map((name) =>
		/^Fink[A-Z]/.test(name)
			? `export const ${name} = component(${JSON.stringify(kebab(name).slice(1))});`
			: `export const ${name} = () => { throw new Error(${JSON.stringify(`${name} ist in Demos nicht vorgesehen`)}); };`,
	)
	.join('\n')}`;
	},
});

/**
 * Schreibweise einer Prop im HTML nach den Editor-Daten von @fink-ui/components: Attribut, oder `undefined`, wenn sie als
 * Property gesetzt werden muss (kein Attribut vorhanden, oder Text ist dort selbst ein gültiger Wert).
 */
const attribute = (info, name, value) => {
	const key = kebab(name);
	if (typeof value === 'boolean') {
		if (info && (info.defaultValue === String(value) || (!value && info.defaultValue === 'undefined'))) return '';
		if (!info || info.type.includes('string')) return undefined;
		return value ? key : `${key}="false"`;
	}
	if (typeof value === 'object') {
		if (!info || (name === '_value' && info.type.includes('StencilUnknown'))) return undefined;
		return `${key}='${escapeAttribute(JSON.stringify(value), "'")}'`;
	}
	return `${key}="${escapeAttribute(String(value), '"')}"`;
};

const toHtml = (markup, table, attributes, note) => {
	const properties = [];
	const events = new Map();
	const handlers = new Map();
	const counts = new Map();
	let unsupported = false;
	const add = (map, tag, name) => map.set(tag, (map.get(tag) ?? new Set()).add(name));
	const html = markup.replace(/<([\w-]+) data-snippet="(\d+)"/g, (_match, tag, index) => {
		const position = counts.get(tag) ?? 0;
		counts.set(tag, position + 1);
		const list = [];
		for (const [name, value] of Object.entries(table[Number(index)])) {
			if (value === undefined || value === null) continue;
			if (name.startsWith('onFink')) add(events, tag, name[2].toLowerCase() + name.slice(3));
			else if (name === '_on') Object.keys(value).forEach((key) => value[key] && add(handlers, tag, key));
			else if (hasFunction(value)) unsupported = true;
			else {
				const text = attribute(attributes.get(tag)?.get(kebab(name)), name, value);
				if (text === undefined) properties.push([tag, position, name, value]);
				else if (text) list.push(text);
			}
		}
		return [`<${tag}`, ...list].join(' ');
	});
	if (unsupported) return undefined;
	const script = properties.map(([tag, position, name, value]) => {
		const element = counts.get(tag) === 1 ? `document.querySelector('${tag}')` : `document.querySelectorAll('${tag}')[${position}]`;
		return `${element}.${name} = ${JSON.stringify(value)};`;
	});
	const tags = [...new Set([...events.keys(), ...handlers.keys()])];
	if (tags.length) script.push(`// ${note}`);
	for (const tag of tags) {
		const lines = [...(events.get(tag) ?? [])].map((name) => `element.addEventListener('${name}', (event) => console.log(event.detail));`);
		if (handlers.has(tag))
			lines.push(`element._on = { ${[...handlers.get(tag)].map((name) => `${name}: (event, value) => console.log(event, value)`).join(', ')} };`);
		script.push(`for (const element of document.querySelectorAll('${tag}')) {\n${lines.join('\n')}\n}`);
	}
	return script.length ? `${html}\n\n<script type="module">\n${script.join('\n')}\n</script>` : html;
};

/**
 * `html`: Schlüssel → HTML für alle Demos in Katalog und Patterns; ohne Eintrag, wenn eine Demo Funktionen in Daten braucht.
 * `translate`: Texte der Website in der Sprache.
 */
export const htmlSnippets = async (root, language) => {
	const server = await createServer({
		root,
		configFile: false,
		logLevel: 'error',
		appType: 'custom',
		cacheDir: join(root, `node_modules/.vite-snippets-${language}`),
		server: { middlewareMode: true, hmr: false, ws: false, watch: null },
		optimizeDeps: { noDiscovery: true, include: [] },
		// Sonst lädt Vite das echte Paket an den Platzhaltern vorbei.
		ssr: { noExternal: ['@fink-ui/react'] },
		plugins: [stubPlugin(root, language), react()],
	});
	try {
		const { table } = await server.ssrLoadModule('@fink-ui/react');
		const { catalog } = await server.ssrLoadModule('/src/catalog/index.ts');
		const { patterns } = await server.ssrLoadModule('/src/patterns/index.ts');
		const { en } = await server.ssrLoadModule('/src/i18n/en.ts');
		const translate = (text) => (language === 'en' && en[text]) || text;
		const note = translate('Ereignisse; das Verhalten dazu steht im React-Beispiel.');
		const demos = [
			...catalog.flatMap((entry) => entry.demos.map((demo, index) => [`${entry.id}/${index}`, demo.render])),
			...patterns.map((pattern) => [`pattern/${pattern.id}`, pattern.demo]),
		];
		const elements = createRequire(join(root, 'package.json'))('@fink-ui/components/dist/custom-elements.json');
		const attributes = new Map(elements.tags.map((tag) => [tag.name, new Map(tag.attributes.map((entry) => [entry.name, entry]))]));
		const result = new Map();
		for (const [key, render] of demos) {
			table.length = 0;
			// Als Komponente rendern, damit auch Hooks in der Pfeilfunktion funktionieren.
			const html = toHtml(renderToStaticMarkup(createElement(() => render())), table, attributes, note);
			if (html) result.set(key, html);
		}
		return { html: result, translate };
	} finally {
		await server.close();
	}
};
