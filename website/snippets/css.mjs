/*
 * CSS-Regeln der Website, die eine Demo über ihre Klassennamen nutzt. Regeln, die nur für Website-Bereiche gelten, bleiben
 * außen vor: Jede Klasse des Selektors muss in der Demo vorkommen.
 */
import { readFileSync } from 'node:fs';
import postcss from 'postcss';

const classesOf = (selector) => [...selector.matchAll(/\.([\w-]+)/g)].map((match) => match[1]);

export const cssSnippet = (file, classes) => {
	if (!classes.size) return undefined;
	const keep = (selector) => {
		const names = classesOf(selector);
		return names.length > 0 && names.every((name) => classes.has(name) && !name.startsWith('codicon'));
	};
	const root = postcss.parse(readFileSync(file, 'utf8'));
	root.walkComments((comment) => comment.remove());
	root.walkRules((rule) => {
		if (rule.parent.type === 'atrule' && /keyframes$/.test(rule.parent.name)) return;
		if (rule.parent.type === 'rule') return;
		const selectors = rule.selectors.filter(keep);
		if (selectors.length) rule.selectors = selectors;
		else rule.remove();
	});
	const used = root.toString();
	root.walkAtRules((atRule) => {
		if (/keyframes$/.test(atRule.name)) {
			if (!new RegExp(`animation[^;]*\\b${atRule.params}\\b`).test(used)) atRule.remove();
		} else if (atRule.parent.type === 'root' && !atRule.nodes?.length) atRule.remove();
	});
	return root.nodes.length ? root.toString() : undefined;
};
