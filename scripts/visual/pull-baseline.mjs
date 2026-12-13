/**
 * Lädt die Referenzbilder aus GitHub in die lokalen Snapshot-Ordner, damit `pnpm --filter <paket> test` gegen dieselben
 * Bilder vergleicht wie die CI. Braucht die GitHub CLI (`gh auth login`).
 *
 *   pnpm snapshots:pull                    # alle Pakete, neuestes Artifact von develop
 *   pnpm snapshots:pull theme-default      # ausgewählte Pakete
 *   pnpm snapshots:pull --branch <branch>  # anderer Basis-Branch
 *   pnpm snapshots:pull --sha <commit>     # Referenz genau eines Commits
 *
 * Achtung: Die Bilder entstehen mit Firefox unter Linux im Playwright-Container; lokal auf anderen Systemen weichen sie ab.
 */
import { spawnSync } from 'node:child_process';
import * as fs from 'node:fs';
import * as os from 'node:os';
import * as path from 'node:path';
import { installBaseline } from './install-baseline.mjs';
import { PACKAGES, artifactName, chooseBaseline, resolvePackage, snapshotDir } from './packages.mjs';

const parseArgs = (argv) => {
	const options = { packages: [], branch: 'develop', sha: null };
	for (let index = 0; index < argv.length; index += 1) {
		const arg = argv[index];
		if (arg === '--branch') options.branch = argv[++index];
		else if (arg === '--sha') options.sha = argv[++index];
		else if (arg.startsWith('--')) throw new Error(`Unbekannte Option ${arg}`);
		else options.packages.push(resolvePackage(arg));
	}
	if (options.packages.length === 0) options.packages = PACKAGES;
	if (options.sha && !/^[0-9a-f]{7,40}$/.test(options.sha)) throw new Error(`--sha erwartet einen Commit-Hash, nicht „${options.sha}“`);
	return options;
};

const gh = (args, { json = true } = {}) => {
	// Ohne Shell: Query-Strings enthalten `&`.
	const result = spawnSync('gh', args, { encoding: 'utf8', shell: false, windowsHide: true });
	if (result.error) throw new Error(`GitHub CLI (gh) nicht startbar: ${result.error.message}`);
	if (result.status !== 0) throw new Error(`gh ${args.join(' ')} fehlgeschlagen:\n${result.stderr}`);
	return json ? JSON.parse(result.stdout) : result.stdout;
};

const repository = () => process.env.FINK_REPO ?? gh(['repo', 'view', '--json', 'nameWithOwner', '--jq', '.nameWithOwner'], { json: false }).trim();

const pull = (repo, entry, options) => {
	const { artifacts = [] } = gh(['api', '-X', 'GET', `repos/${repo}/actions/artifacts`, '-f', `name=${artifactName(entry)}`, '-F', 'per_page=100']);
	const candidates = options.sha ? [gh(['api', `repos/${repo}/commits/${options.sha}`, '--jq', '.sha'], { json: false }).trim()] : [];
	const choice = chooseBaseline(artifacts, candidates, { branch: options.branch });
	if (options.sha && choice.fallback !== null) throw new Error(`${entry.name}: kein Artifact für ${options.sha} unter den neuesten ${artifacts.length}.`);
	if (!choice.artifact) throw new Error(`${entry.name}: kein Artifact auf ${options.branch}; ist der Workflow „Visual Baseline“ dort schon gelaufen?`);

	const download = fs.mkdtempSync(path.join(os.tmpdir(), 'visual-baseline-'));
	try {
		gh(['run', 'download', String(choice.artifact.workflow_run.id), '--repo', repo, '--name', choice.artifact.name, '--dir', download], { json: false });
		const meta = installBaseline(entry, download);
		console.log(`${entry.name}: ${meta.files} Referenzbilder von ${meta.ref}@${String(meta.sha).slice(0, 10)} (${meta.createdAt}) → ${snapshotDir(entry)}`);
	} finally {
		fs.rmSync(download, { recursive: true, force: true });
	}
};

try {
	const options = parseArgs(process.argv.slice(2));
	const repo = repository();
	for (const entry of options.packages) pull(repo, entry, options);
} catch (error) {
	console.error(error.message);
	process.exit(1);
}
