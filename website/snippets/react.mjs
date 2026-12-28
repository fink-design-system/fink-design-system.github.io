/*
 * React-Code der Live-Beispiele, direkt aus deren Quelltext: Zu jeder Demo (`render` im Katalog, `demo` in den Patterns)
 * entsteht ein vollständiges Modul mit Importen, Daten, Helfern und Komponente. t('…') wird durch den Text der Sprache
 * ersetzt. Anzeige und Code haben damit dieselbe Quelle und können nicht auseinanderlaufen.
 */
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import ts from 'typescript';

const ENTRY = { render: 'Beispiel', demo: 'Beispiel' };

const parse = (file) => ts.createSourceFile(file, readFileSync(file, 'utf8'), ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);

const resolveLocal = (from, spec) => {
	const base = join(dirname(from), spec);
	const file = [`${base}.tsx`, `${base}.ts`, join(base, 'index.ts')].find((path) => existsSync(path));
	if (!file) throw new Error(`${from}: ${spec} nicht gefunden`);
	return file;
};

const isI18n = (file) => /[\\/]i18n[\\/]index\.ts$/.test(file);

const modules = new Map();

/** Modul mit Importen (Name → Herkunft) und Deklarationen auf oberster Ebene (Name → Anweisung). */
const loadModule = (file) => {
	if (modules.has(file)) return modules.get(file);
	const source = parse(file);
	const imports = new Map();
	const declarations = new Map();
	for (const statement of source.statements) {
		if (ts.isImportDeclaration(statement) && statement.importClause) {
			const spec = statement.moduleSpecifier.text;
			const from = spec.startsWith('.') ? resolveLocal(file, spec) : spec;
			const bindings = statement.importClause.namedBindings;
			for (const element of bindings && ts.isNamedImports(bindings) ? bindings.elements : []) {
				imports.set(element.name.text, {
					from,
					local: spec.startsWith('.'),
					name: (element.propertyName ?? element.name).text,
					type: Boolean(statement.importClause.isTypeOnly || element.isTypeOnly),
				});
			}
		} else if (ts.isVariableStatement(statement)) {
			for (const declaration of statement.declarationList.declarations) {
				if (ts.isIdentifier(declaration.name)) declarations.set(declaration.name.text, statement);
			}
		} else if (statement.name && ts.isIdentifier(statement.name)) {
			declarations.set(statement.name.text, statement);
		}
	}
	const module = { file, source, imports, declarations };
	modules.set(file, module);
	return module;
};

/** Bezeichner, die ein Knoten liest – ohne Eigenschaftsnamen und JSX-Attributnamen. */
const references = (node) => {
	const names = new Set();
	const visit = (child) => {
		if (ts.isIdentifier(child)) {
			const { parent } = child;
			const isName =
				(ts.isPropertyAccessExpression(parent) && parent.name === child) ||
				(ts.isPropertyAssignment(parent) && parent.name === child) ||
				(ts.isPropertySignature(parent) && parent.name === child) ||
				(ts.isBindingElement(parent) && parent.propertyName === child) ||
				ts.isJsxAttribute(parent);
			if (!isName) names.add(child.text);
		}
		ts.forEachChild(child, visit);
	};
	visit(node);
	return names;
};

const quote = (text) => `'${text.replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\n/g, '\\n')}'`;
const literalText = (node) => (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node) ? node.text : undefined);

/** Quelltext eines Knotens; t('…'), locale und isEnglish der Website sind durch ihre Werte in der Sprache ersetzt. */
const print = (node, module, { language, translate }) => {
	const { source, file } = module;
	const text = source.text;
	const edits = [];
	const fail = (at, message) => {
		const { line } = source.getLineAndCharacterOfPosition(at.getStart());
		throw new Error(`${file}:${line + 1}: ${message}`);
	};
	const fromI18n = (name) => {
		const entry = module.imports.get(name);
		return entry?.local && isI18n(entry.from);
	};
	const visit = (child) => {
		if (ts.isCallExpression(child) && ts.isIdentifier(child.expression) && child.expression.text === 't' && fromI18n('t')) {
			const key = literalText(child.arguments[0]);
			if (key === undefined) fail(child, 't() braucht in Demos einen festen Text; Daten schon bei der Definition übersetzen');
			const value = translate(key);
			const options = child.arguments[1];
			const { parent } = child;
			if (options) {
				if (!ts.isObjectLiteralExpression(options)) fail(child, 't()-Werte müssen ein Objektliteral sein');
				const values = new Map(
					options.properties.map((property) => [
						property.name.text,
						ts.isShorthandPropertyAssignment(property) ? property.name.text : print(property.initializer, module, { language, translate }),
					]),
				);
				const template = value
					.replace(/[`\\]|\$\{/g, '\\$&')
					.replace(/\{\{(\w+)\}\}/g, (_match, name) => `\${${values.get(name) ?? fail(child, `Wert für {{${name}}} fehlt`)}}`);
				edits.push([child.getStart(), child.getEnd(), `\`${template}\``]);
			} else if (ts.isJsxExpression(parent) && ts.isJsxAttribute(parent.parent) && !/["\\\n]/.test(value)) {
				edits.push([parent.getStart(), parent.getEnd(), `"${value}"`]);
			} else if (ts.isJsxExpression(parent) && !ts.isJsxAttribute(parent.parent) && !/[{}<>&\n]|^\s|\s$/.test(value)) {
				edits.push([parent.getStart(), parent.getEnd(), value]);
			} else {
				edits.push([child.getStart(), child.getEnd(), quote(value)]);
			}
			return;
		}
		if (ts.isIdentifier(child) && fromI18n(child.text) && !ts.isPropertyAccessExpression(child.parent)) {
			if (child.text === 'locale') edits.push([child.getStart(), child.getEnd(), quote(language === 'en' ? 'en-GB' : 'de-DE')]);
			else fail(child, `${child.text} aus i18n ist in Demos nicht vorgesehen`);
			return;
		}
		ts.forEachChild(child, visit);
	};
	visit(node);
	let result = '';
	let position = node.getStart(source, true);
	for (const [start, end, replacement] of edits.sort((a, b) => a[0] - b[0])) {
		result += text.slice(position, start) + replacement;
		position = end;
	}
	return result + text.slice(position, node.getEnd());
};

/** Alle Deklarationen (auch aus anderen Modulen der Website) und Paket-Importe, die ein Knoten braucht. */
const collect = (roots, module) => {
	const statements = new Map();
	const packages = new Map();
	const visit = (node, current) => {
		for (const name of references(node)) {
			const imported = current.imports.get(name);
			if (imported && !imported.local) {
				if (!packages.has(imported.from)) packages.set(imported.from, new Map());
				const names = packages.get(imported.from);
				names.set(imported.name, imported.type && (names.get(imported.name) ?? true));
			} else if (imported && !isI18n(imported.from)) {
				const target = loadModule(imported.from);
				const statement = target.declarations.get(imported.name);
				if (!statement) throw new Error(`${current.file}: ${name} fehlt in ${imported.from}`);
				add(statement, target);
			} else if (current.declarations.has(name)) {
				add(current.declarations.get(name), current);
			}
		}
	};
	const add = (statement, current) => {
		if (statements.has(statement)) return;
		statements.set(statement, current);
		visit(statement, current);
	};
	for (const root of roots) visit(root, module);
	return { statements, packages };
};

const isExported = (statement) => statement.modifiers?.some((modifier) => modifier.kind === ts.SyntaxKind.ExportKeyword);

const unwrap = (node) => (ts.isParenthesizedExpression(node) ? unwrap(node.expression) : node);

const build = (render, module, context) => {
	const body = ts.isBlock(render.body) ? render.body : unwrap(render.body);
	// `() => <SearchDemo />`: Die Komponente selbst ist das Beispiel.
	const direct =
		ts.isJsxSelfClosingElement(body) && body.attributes.properties.length === 0 && module.declarations.has(body.tagName.getText())
			? module.declarations.get(body.tagName.getText())
			: undefined;
	const { statements, packages } = collect([body], module);
	const files = [...new Set(statements.values())];
	const order = (file) => (file === module.file ? files.length : files.findIndex((entry) => entry.file === file));
	const sorted = [...statements].sort(([a, x], [b, y]) => order(x.file) - order(y.file) || a.pos - b.pos);
	const names = sorted.flatMap(([statement]) =>
		ts.isVariableStatement(statement) ? statement.declarationList.declarations.map((entry) => entry.name.getText()) : [statement.name.text],
	);
	const duplicate = names.find((name, index) => names.indexOf(name) !== index);
	if (duplicate) throw new Error(`${module.file}: ${duplicate} kommt in mehreren Modulen vor`);

	const imports = [...packages]
		.sort(([a], [b]) => a.localeCompare(b))
		.map(([from, entries]) => {
			const list = [...entries].sort(([a], [b]) => a.localeCompare(b));
			const onlyTypes = list.every(([, type]) => type);
			return `import ${onlyTypes ? 'type ' : ''}{ ${list.map(([name, type]) => (type && !onlyTypes ? `type ${name}` : name)).join(', ')} } from '${from}';`;
		})
		.join('\n');
	const parts = sorted.map(([statement, owner]) => {
		const code = print(statement, owner, context);
		if (statement === direct) return isExported(statement) ? code : code.replace(/^((?:\/\*[\s\S]*?\*\/\s*)?)function /, '$1export function ');
		return isExported(statement) ? code.replace(/^((?:\/\*[\s\S]*?\*\/\s*)?)export /, '$1') : code;
	});
	if (!direct) {
		const code = print(body, module, context);
		const isJsxChild = !ts.isJsxElement(body) && !ts.isJsxSelfClosingElement(body) && !ts.isJsxFragment(body);
		parts.push(
			ts.isBlock(body)
				? `export function ${ENTRY.render}() ${code}`
				: `export function ${ENTRY.render}() {\nreturn (${isJsxChild ? `<>{${code}}</>` : code});\n}`,
		);
	}
	const nodes = [body, ...statements.keys()];
	return { code: [imports, ...parts].filter(Boolean).join('\n\n'), classes: classNames(nodes) };
};

/** Alle Wörter aus className, auch aus Ausdrücken. */
const classNames = (nodes) => {
	const names = new Set();
	const add = (text) => text.split(/\s+/).forEach((name) => name && names.add(name));
	const strings = (node) => {
		if (ts.isStringLiteral(node) || ts.isTemplateHead(node) || ts.isTemplateTail(node) || ts.isTemplateMiddle(node) || ts.isNoSubstitutionTemplateLiteral(node))
			add(node.text);
		ts.forEachChild(node, strings);
	};
	const visit = (node) => {
		if (ts.isJsxAttribute(node) && node.name.getText() === 'className' && node.initializer) strings(node.initializer);
		ts.forEachChild(node, visit);
	};
	nodes.forEach(visit);
	return names;
};

const property = (object, name) => object.properties.find((entry) => ts.isPropertyAssignment(entry) && entry.name.getText() === name)?.initializer;
const textProperty = (object, name) => {
	const value = property(object, name);
	return value && literalText(value);
};

/**
 * Schlüssel → { code, classes } für alle Demos einer Datei. Schlüssel: `<Eintrag>/<Nummer der Demo>` im Katalog,
 * `pattern/<id>` in den Patterns (siehe src/site/snippets.ts).
 */
export const reactSnippets = (file, context) => {
	const module = loadModule(file);
	const result = new Map();
	const add = (key, render) => {
		if (!ts.isArrowFunction(render)) throw new Error(`${relative('.', file)}: ${key} braucht eine Pfeilfunktion`);
		if (result.has(key)) throw new Error(`${relative('.', file)}: ${key} doppelt`);
		result.set(key, build(render, module, context));
	};
	const visit = (node) => {
		if (ts.isObjectLiteralExpression(node)) {
			const demo = property(node, 'demo');
			const render = property(node, 'render');
			const demos = property(node, 'demos');
			if (demo && textProperty(node, 'id')) return add(`pattern/${textProperty(node, 'id')}`, demo);
			if (demos && textProperty(node, 'id') && ts.isArrayLiteralExpression(demos)) {
				return demos.elements.forEach((entry, index) => add(`${textProperty(node, 'id')}/${index}`, property(entry, 'render')));
			}
			if (render && textProperty(node, 'tag')) return add(`${textProperty(node, 'tag')}/0`, render);
		}
		ts.forEachChild(node, visit);
	};
	visit(module.source);
	return result;
};

export const resetModules = () => modules.clear();
