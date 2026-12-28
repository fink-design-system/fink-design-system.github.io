/** Erzeugt die Prüfseiten (HTML und Einstieg) der generisch angebundenen Komponenten. */
import { writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
/** Komponente → Export im React-Adapter von Fink (bzw. von KoliBri). */
export const GENERISCH = { alert: 'Alert', card: 'Card', pagination: 'Pagination', tabs: 'Tabs', dialog: 'Dialog', combobox: 'Combobox', 'tag-input': 'TagInput', calendar: 'Calendar', 'table-stateful': 'TableStateful', button: 'Button', 'input-checkbox': 'InputCheckbox' };
const REACT = { 'react-aria': ['reactAriaSeite', 'react-aria'], ark: ['arkSeite', 'ark'], 'base-ui': ['baseUiSeite', 'base-ui'] };

for (const [k, name] of Object.entries(GENERISCH)) {
	const seite = (v, endung, code) => {
		writeFileSync(resolve(root, `src/vollumfang/seiten/${k}-${v}.${endung}`), code);
		writeFileSync(
			resolve(root, `vollumfang/${k}-${v}.html`),
			`<!doctype html>\n<html lang="de">\n\t<head>\n\t\t<meta charset="UTF-8" />\n\t\t<meta name="viewport" content="width=device-width, initial-scale=1.0" />\n\t\t<title>Vollumfang: ${k}-${v}</title>\n\t</head>\n\t<body>\n\t\t<div id="app"></div>\n\t\t<script type="module" src="/src/vollumfang/seiten/${k}-${v}.${endung}"></script>\n\t</body>\n</html>\n`,
		);
	};
	for (const [v, [fn, g]] of Object.entries(REACT)) {
		seite(v, 'tsx', `import { ${fn} } from '../../stichprobe/geruest-${g}';\nimport { Baustein } from '../${k}/${v}';\nimport { Anwendung } from './generisch';\nimport { pruef } from './pruef/${k}';\n\n${fn}('Baustein', '', <Anwendung pruef={pruef} baustein={Baustein} />);\n`);
	}
	seite('lion', 'ts', `import '../${k}/lion';\nimport { lionAnwendung } from './generisch-lion';\nimport { pruef } from './pruef/${k}';\n\nlionAnwendung('fink-lion-${k}${['tabs', 'dialog'].includes(k) ? '-voll' : ''}', pruef);\n`);
	seite('fink', 'tsx', `import { Fink${name} } from '@fink-ui/react';\nimport { finkSeite } from '../../stichprobe/geruest-fink';\nimport { Anwendung } from './generisch';\nimport { pruef } from './pruef/${k}';\n\nfinkSeite('Baustein', '', <Anwendung pruef={pruef} baustein={Fink${name}} unterstrich />);\n`);
}

/** KoliBri ohne Lazy-Loader als zweite Referenz (nur übernommene Komponenten) und je Basis eine Seite mit allen zehn. */
const UEBERNOMMEN = ['alert', 'card', 'pagination', 'tabs', 'dialog', 'combobox', 'table-stateful', 'button', 'input-checkbox'];
const html = (n, endung) =>
	writeFileSync(
		resolve(root, `vollumfang/${n}.html`),
		`<!doctype html>\n<html lang="de">\n\t<head>\n\t\t<meta charset="UTF-8" />\n\t\t<meta name="viewport" content="width=device-width, initial-scale=1.0" />\n\t\t<title>Vollumfang: ${n}</title>\n\t</head>\n\t<body>\n\t\t<div id="app"></div>\n\t\t<script type="module" src="/src/vollumfang/seiten/${n}.${endung}"></script>\n\t</body>\n</html>\n`,
	);
const schreibe = (n, code) => {
	writeFileSync(resolve(root, `src/vollumfang/seiten/${n}.tsx`), code);
	html(n, 'tsx');
};
for (const k of UEBERNOMMEN) {
	const name = `Kol${GENERISCH[k]}`;
	schreibe(`${k}-kolibri`, `import { ${name} } from '@public-ui/react';\nimport { kolibriSeite } from '../../ein-theme-ce/geruest';\nimport { Anwendung } from './generisch';\nimport { pruef } from './pruef/${k}';\n\nvoid kolibriSeite('Baustein', '', <Anwendung pruef={pruef} baustein={${name} as any} unterstrich />);\n`);
}

const ALLE = ['input-text', ...Object.keys(GENERISCH)];
const ident = (k) => k.replace(/-(\w)/g, (_, c) => c.toUpperCase());
const pruefImporte = Object.keys(GENERISCH).map((k) => `import { pruef as ${ident(k)} } from './pruef/${k}';`).join('\n');
const seitenKoerper = (baustein, unterstrich) => Object.keys(GENERISCH).map((k) => `<Anwendung pruef={${ident(k)}} baustein={${baustein(k)} as any}${unterstrich ? ' unterstrich' : ''} />`).join('');
for (const [v, [fn, g]] of Object.entries(REACT)) {
	const importe = Object.keys(GENERISCH).map((k) => `import { Baustein as B_${ident(k)} } from '../${k}/${v}';`).join('\n');
	schreibe(`alle-${v}`, `import { ${fn} } from '../../stichprobe/geruest-${g}';\nimport { Textfeld } from '../input-text/${v}';\nimport { Anwendung } from './generisch';\nimport { Anwendung as Feld } from './react';\n${importe}\n${pruefImporte}\n\n${fn}('Baustein', '', <><Feld feld={(p, expert) => <Textfeld {...(p as any)}>{expert}</Textfeld>} />${seitenKoerper((k) => `B_${ident(k)}`)}</>);\n`);
}
for (const [v, paket, praefix, geruest, start] of [
	['fink', '@fink-ui/react', 'Fink', "import { finkSeite } from '../../stichprobe/geruest-fink';", 'finkSeite'],
	['kolibri', '@public-ui/react', 'Kol', "import { kolibriSeite } from '../../ein-theme-ce/geruest';", 'void kolibriSeite'],
]) {
	// KoliBri hat keine Tag-Eingabe und keinen Kalender: dort nur die übernommenen Komponenten.
	const liste = v === 'fink' ? Object.keys(GENERISCH) : UEBERNOMMEN;
	const namen = [`${praefix}InputText`, ...liste.map((k) => `${praefix}${GENERISCH[k]}`)];
	const koerper = liste.map((k) => `<Anwendung pruef={${ident(k)}} baustein={${praefix}${GENERISCH[k]} as any} unterstrich />`).join('');
	schreibe(`alle-${v}`, `import { ${namen.join(', ')} } from '${paket}';\n${geruest}\nimport { Anwendung } from './generisch';\n${liste.map((k) => `import { pruef as ${ident(k)} } from './pruef/${k}';`).join('\n')}\n\n${start}('Baustein', '', <><${praefix}InputText _label="Vorname" />${koerper}</>);\n`);
}
writeFileSync(resolve(root, 'src/vollumfang/seiten/alle-lion.ts'), `import '../input-text/lion';\n${Object.keys(GENERISCH).map((k) => `import '../${k}/lion';`).join('\n')}\nimport { lionAnwendung } from './generisch-lion';\n${pruefImporte}\n\nconst feld = document.createElement('fink-lion-input-text') as any;\nfeld.p = { label: 'Vorname' };\n${Object.keys(GENERISCH).map((k) => `lionAnwendung('fink-lion-${k}${['tabs', 'dialog'].includes(k) ? '-voll' : ''}', ${ident(k)});`).join('\n')}\ndocument.body.append(feld);\n`);
html('alle-lion', 'ts');
