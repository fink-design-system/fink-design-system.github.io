/**
 * Stylelint-Regel für Theme-Pakete (ADR-15 in component-library/docs/arc42.de.md): Custom Properties als Tokens sind
 * nicht empfohlen, aber möglich. Im Theming wird möglichst darauf verzichtet, Werte stehen in SCSS-Variablen oder fest
 * im Stylesheet. Die Regel meldet jede Deklaration und Nutzung; als Warnung eingebunden bricht sie nichts ab. Wo eine
 * Custom Property sinnvoll ist, bleibt sie mit Begründung: `/* stylelint-disable-next-line fink/no-custom-properties *\/`.
 * Gegenstück im Components-Paket: ESLint-Regel `fink-theming/no-custom-properties`.
 */
import stylelint from 'stylelint';

const ruleName = 'fink/no-custom-properties';
const messages = stylelint.utils.ruleMessages(ruleName, {
	declare: (name) =>
		`Custom Property „${name}“ deklariert: im Theming möglichst vermeiden (ADR-15), Wert als SCSS-Variable; wo sinnvoll, mit Begründung erlauben.`,
	use: (name) => `Custom Property „${name}“ genutzt: im Theming möglichst vermeiden (ADR-15), Wert als SCSS-Variable; wo sinnvoll, mit Begründung erlauben.`,
});

const rule = (enabled) => (root, result) => {
	if (!enabled) return;
	root.walkDecls((decl) => {
		if (decl.prop.startsWith('--')) stylelint.utils.report({ ruleName, result, node: decl, message: messages.declare(decl.prop), word: decl.prop });
		for (const match of decl.value.matchAll(/var\(\s*(--[\w-]+)/gi)) {
			stylelint.utils.report({ ruleName, result, node: decl, message: messages.use(match[1]), word: match[1] });
		}
	});
};
rule.ruleName = ruleName;
rule.messages = messages;

export default stylelint.createPlugin(ruleName, rule);
