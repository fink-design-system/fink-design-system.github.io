import { expect, test } from './fixtures';
import { attach, formatFindings, openRoute, runFinkChecks } from './helpers';

/** DEBUG (Branch debug/reflow-320): nur die Headless-Report-Route mit dem geschärften Reflow-Scan. */
test('DEBUG reflow /reuse/headless', async ({ page, variant, checkReflow }, testInfo) => {
	await openRoute(page, '/reuse/headless', variant);
	const findings = [...(await runFinkChecks(page, { reflow: checkReflow }))];
	if (checkReflow) {
		// Vollseiten-Screenshot nur im 320-px-Projekt: zeigt den Überlauf direkt im Report-Artefakt.
		const shot = await page.screenshot({ fullPage: true });
		await testInfo.attach('fullpage.png', { body: shot, contentType: 'image/png' });
	}
	await attach(testInfo, findings);
	expect(findings, formatFindings(findings)).toEqual([]);
});
