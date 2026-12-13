/**
 * CI (pull_request): wählt das Referenz-Artifact für den Vergleich. Kandidaten sind der Basis-Commit des Pull Requests und
 * seine Vorgänger (nächster zuerst), sonst das neueste Artifact des Basis-Branches. Ausgabe nach $GITHUB_OUTPUT:
 * artifact_id, run_id, sha, fallback (leer | ancestor | latest | none).
 *
 *   GITHUB_TOKEN=… node scripts/visual/select-baseline.mjs theme-default
 */
import * as fs from 'node:fs';
import { artifactName, chooseBaseline, resolvePackage } from './packages.mjs';

const CANDIDATES = 50;

const entry = resolvePackage(process.argv[2] ?? '');
const { GITHUB_API_URL = 'https://api.github.com', GITHUB_REPOSITORY, GITHUB_TOKEN, GITHUB_EVENT_PATH } = process.env;
if (!GITHUB_REPOSITORY || !GITHUB_TOKEN || !GITHUB_EVENT_PATH) {
	console.error('GITHUB_REPOSITORY, GITHUB_TOKEN und GITHUB_EVENT_PATH werden gebraucht (nur in GitHub Actions).');
	process.exit(1);
}

const api = async (route) => {
	const response = await fetch(`${GITHUB_API_URL}/repos/${GITHUB_REPOSITORY}/${route}`, {
		headers: { Accept: 'application/vnd.github+json', Authorization: `Bearer ${GITHUB_TOKEN}`, 'X-GitHub-Api-Version': '2022-11-28' },
	});
	if (!response.ok) throw new Error(`GET ${route}: ${response.status} ${await response.text()}`);
	return response.json();
};

const event = JSON.parse(fs.readFileSync(GITHUB_EVENT_PATH, 'utf8'));
const base = event.pull_request?.base;
if (!base) {
	console.error('Kein pull_request-Ereignis: die Auswahl braucht den Basis-Commit.');
	process.exit(1);
}

const commits = await api(`commits?sha=${base.sha}&per_page=${CANDIDATES}`);
const candidates = commits.map((commit) => commit.sha);
const { artifacts = [] } = await api(`actions/artifacts?name=${artifactName(entry)}&per_page=100`);
const choice = chooseBaseline(artifacts, candidates, { branch: base.ref, repositoryId: base.repo?.id });

const output = {
	artifact_id: choice.artifact?.id ?? '',
	run_id: choice.artifact?.workflow_run?.id ?? '',
	sha: choice.sha ?? '',
	fallback: choice.fallback ?? '',
};
const described = {
	null: `Basis-Commit ${base.sha.slice(0, 10)}`,
	ancestor: `Vorgänger ${String(choice.sha).slice(0, 10)} (${choice.distance} Commits unter der Basis)`,
	latest: `neuestes Artifact auf ${base.ref} (${String(choice.sha).slice(0, 10)}), kein Vorgänger der Basis hat eines`,
	none: `keine Referenz: der Workflow „Visual Baseline“ ist auf ${base.ref} noch nicht gelaufen`,
}[choice.fallback];
console.log(`${entry.name}: ${described}`);
if (choice.fallback === 'none') console.log(`::warning::${entry.name}: ${described}; alle Bilder erscheinen als neu.`);
if (process.env.GITHUB_OUTPUT) {
	fs.appendFileSync(
		process.env.GITHUB_OUTPUT,
		Object.entries(output)
			.map(([key, value]) => `${key}=${value}\n`)
			.join(''),
	);
}
