/**
 * Theme-Pakete mit Screenshot-Tests (@public-ui/visual-tests). Die Referenzbilder liegen nicht im Git (wie bei KoliBri,
 * docs: https://github.com/public-ui/kolibri/blob/develop/docs/visual-review.md): Der Workflow „Visual Baseline“ legt sie
 * je Push auf develop als Artifact `visual-baseline-<name>` ab, Pull Requests vergleichen gegen das ihres Basis-Commits.
 */
import * as path from 'node:path';
import { fileURLToPath } from 'node:url';

export const REPO_ROOT = path.resolve(fileURLToPath(new URL('../..', import.meta.url)));
export const ARTIFACT_PREFIX = 'visual-baseline-';
export const META_FILE = 'meta.json';

/** name: Artifact- und Kurzname; dir: Paketordner; themeDir: Ordner unter snapshots/ (theme-<THEME_EXPORT kleingeschrieben>). */
export const PACKAGES = [{ name: 'theme-default', pkg: '@fink-ui/theme-default', dir: 'themes/default', themeDir: 'theme-fink' }];

export const resolvePackage = (name) => {
	const found = PACKAGES.find((entry) => entry.name === name || entry.pkg === name);
	if (!found) throw new Error(`Unbekanntes Paket „${name}“; bekannt: ${PACKAGES.map((entry) => entry.name).join(', ')}`);
	return found;
};

export const artifactName = (entry) => `${ARTIFACT_PREFIX}${entry.name}`;
/** Ordner der Referenzbilder, relativ zum Repository. */
export const snapshotDir = (entry) => `${entry.dir}/snapshots/${entry.themeDir}`;
/** Ordner von visual-report/report.json (src/visual-reporter.js von @public-ui/visual-tests). */
export const reportDir = (entry) => `${entry.dir}/visual-report`;

/** Nicht abgelaufene Artifacts aus Läufen dieses Repositorys (keine Forks), optional nur eines Branches. */
export const usableArtifacts = (artifacts, { branch, repositoryId } = {}) =>
	artifacts.filter((artifact) => {
		if (artifact.expired) return false;
		const run = artifact.workflow_run ?? {};
		if (branch && run.head_branch !== branch) return false;
		if (repositoryId !== undefined && run.head_repository_id !== undefined && run.head_repository_id !== repositoryId) return false;
		return true;
	});

const newest = (artifacts) => [...artifacts].sort((a, b) => Date.parse(b.created_at) - Date.parse(a.created_at))[0] ?? null;

/**
 * Wählt die Referenz: das Artifact des nächsten Kandidaten-Commits (Basis-Commit zuerst, dann seine Vorgänger), sonst das
 * neueste des Basis-Branches (`latest`), sonst keines.
 */
export const chooseBaseline = (artifacts, candidates, { branch, repositoryId } = {}) => {
	const usable = usableArtifacts(artifacts, { repositoryId });
	for (const [distance, sha] of candidates.entries()) {
		const match = newest(usable.filter((artifact) => artifact.workflow_run?.head_sha === sha));
		if (match) return { artifact: match, sha, distance, fallback: distance === 0 ? null : 'ancestor' };
	}
	const latest = newest(usableArtifacts(artifacts, { branch, repositoryId }));
	if (latest) return { artifact: latest, sha: latest.workflow_run?.head_sha ?? null, distance: null, fallback: 'latest' };
	return { artifact: null, sha: null, distance: null, fallback: 'none' };
};
