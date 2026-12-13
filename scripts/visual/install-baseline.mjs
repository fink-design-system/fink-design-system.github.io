/**
 * Legt ein heruntergeladenes Referenz-Artifact an die Stelle, an der die Screenshot-Tests es suchen
 * (snapshots/<themeDir>), und schreibt meta.json als visual-report/baseline.json; der Reporter von
 * @public-ui/visual-tests trägt sie in report.json ein. Ohne Download bleibt der Ordner leer. Ausgabe: pkg_dir.
 *
 *   node scripts/visual/install-baseline.mjs theme-default baseline-download
 */
import * as fs from 'node:fs';
import * as path from 'node:path';
import { pathToFileURL } from 'node:url';
import { META_FILE, REPO_ROOT, reportDir, resolvePackage, snapshotDir } from './packages.mjs';

export const installBaseline = (entry, download) => {
	const target = path.join(REPO_ROOT, snapshotDir(entry));
	const reportFolder = path.join(REPO_ROOT, reportDir(entry));
	fs.rmSync(target, { recursive: true, force: true });
	fs.mkdirSync(target, { recursive: true });
	fs.rmSync(path.join(reportFolder, 'baseline.json'), { force: true });
	const metaFile = download ? path.join(download, META_FILE) : null;
	if (!metaFile || !fs.existsSync(metaFile)) return null;

	const meta = JSON.parse(fs.readFileSync(metaFile, 'utf8'));
	fs.cpSync(path.join(download, 'snapshots', entry.themeDir), target, { recursive: true });
	fs.mkdirSync(reportFolder, { recursive: true });
	fs.writeFileSync(path.join(reportFolder, 'baseline.json'), `${JSON.stringify(meta, null, '\t')}\n`);
	return meta;
};

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
	const entry = resolvePackage(process.argv[2] ?? '');
	const download = process.argv[3] ? path.resolve(process.argv[3]) : null;
	const meta = installBaseline(entry, download);
	console.log(
		meta
			? `${entry.name}: ${meta.files} Referenzbilder von ${meta.ref}@${String(meta.sha).slice(0, 10)} (${meta.createdAt}) → ${snapshotDir(entry)}`
			: `${entry.name}: keine Referenz installiert, ${snapshotDir(entry)} ist leer`,
	);
	if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, `pkg_dir=${entry.dir}\n`);
}
