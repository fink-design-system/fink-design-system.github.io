/**
 * Packt die frisch erzeugten Referenzbilder eines Pakets für das Artifact `visual-baseline-<name>`:
 * snapshots/<themeDir>/*.png plus meta.json (Branch, Commit, Zeitpunkt, Anzahl). Schreibt den Ordner nach $GITHUB_OUTPUT (dir).
 *
 *   node scripts/visual/pack-baseline.mjs theme-default
 */
import * as fs from 'node:fs';
import * as path from 'node:path';
import { META_FILE, REPO_ROOT, resolvePackage, snapshotDir } from './packages.mjs';

const entry = resolvePackage(process.argv[2] ?? '');
const source = path.join(REPO_ROOT, snapshotDir(entry));
const files = fs.existsSync(source) ? fs.readdirSync(source).filter((file) => file.endsWith('.png')) : [];
if (files.length === 0) {
	console.error(`${entry.name}: keine Referenzbilder in ${snapshotDir(entry)}`);
	process.exit(1);
}

const out = path.join(process.env.RUNNER_TEMP ?? REPO_ROOT, `visual-baseline-${entry.name}`);
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(path.join(out, 'snapshots'), { recursive: true });
fs.cpSync(source, path.join(out, 'snapshots', entry.themeDir), { recursive: true });
const meta = {
	package: entry.name,
	ref: process.env.GITHUB_REF_NAME ?? null,
	sha: process.env.GITHUB_SHA ?? null,
	run: process.env.GITHUB_RUN_ID ?? null,
	createdAt: new Date().toISOString(),
	files: files.length,
};
fs.writeFileSync(path.join(out, META_FILE), `${JSON.stringify(meta, null, '\t')}\n`);
console.log(`${entry.name}: ${files.length} Referenzbilder → ${out}`);
if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, `dir=${out}\n`);
