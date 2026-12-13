/**
 * Fasst visual-report/report.json (geschrieben vom Reporter aus @public-ui/visual-tests) in der Job-Zusammenfassung
 * zusammen. Bildunterschiede lassen den Job nicht scheitern, sie stehen im Artifact `visual-review-<name>` zur Durchsicht.
 * Er scheitert nur, wenn der Vergleich selbst nicht ging: fehlender Bericht, Fehler einer Route (Ausnahme, unsichtbarer
 * Block, Zeitüberschreitung) oder fehlgeschlagene andere Tests.
 *
 *   node scripts/visual/assert-no-errors.mjs theme-default
 */
import * as fs from 'node:fs';
import * as path from 'node:path';
import { REPO_ROOT, reportDir, resolvePackage } from './packages.mjs';

const entry = resolvePackage(process.argv[2] ?? '');
const file = path.join(REPO_ROOT, reportDir(entry), 'report.json');
const lines = [`### Screenshots ${entry.pkg}`, ''];
let failed = false;

if (fs.existsSync(file)) {
	const report = JSON.parse(fs.readFileSync(file, 'utf8'));
	const meta = report.baseline?.meta;
	const { unchanged = 0, changed = 0, added = 0, removed = 0, error = 0 } = report.summary ?? {};
	lines.push(
		meta ? `Referenz: \`${meta.ref}@${String(meta.sha).slice(0, 10)}\` vom ${meta.createdAt}, ${report.baseline.files} Bilder` : 'Referenz: keine',
		'',
		'| unverändert | geändert | neu | entfallen | Fehler |',
		'| ---: | ---: | ---: | ---: | ---: |',
		`| ${unchanged} | ${changed} | ${added} | ${removed} | ${error} |`,
		'',
	);
	const changes = (report.items ?? []).filter((item) => item.status !== 'unchanged');
	if (changes.length > 0) {
		lines.push('<details><summary>Abweichungen</summary>', '', ...changes.map((item) => `- ${item.status}: \`${item.name}\``), '', '</details>', '');
	}
	const problems = [
		...(report.errors ?? []).map((item) => `${item.route ?? item.test}: ${item.message}`),
		...(report.otherFailures ?? []).map((item) => `${item.file} › ${item.test}: ${item.message}`),
	];
	if (problems.length > 0) {
		failed = true;
		lines.push('**Vergleich nicht möglich:**', '', ...problems.map((problem) => `- ${problem}`), '');
	}
} else {
	failed = true;
	lines.push(`Kein Bericht unter \`${path.relative(REPO_ROOT, file)}\`: der Testlauf ist vor dem Vergleich abgebrochen.`, '');
}

const text = lines.join('\n');
console.log(text);
if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, `${text}\n`);
process.exit(failed ? 1 : 0);
