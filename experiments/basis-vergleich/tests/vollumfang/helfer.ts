/** Rahmen der Vollumfang-Prüfungen: dieselben Tests für alle Varianten. */
import { expect, test, type Page } from '@playwright/test';
import { axeSauber, ereignisse, keinSeitlichesScrollen, keineKonsolenfehler, sammleFehler, texteDeutsch } from '../stichprobe/helfer';

export * from '../stichprobe/helfer';

export const VARIANTEN = [
	['fink', 'Fink'],
	['kolibri', 'KoliBri'],
	['react-aria', 'React Aria'],
	['lion', 'Lion'],
	['ark', 'Ark UI'],
	['base-ui', 'Base UI'],
] as const;

/** Eigene Fink-Komponenten: Dafür gibt es bei KoliBri keinen Baustein. */
const NUR_FINK = ['tag-input', 'calendar'];
/** Fink registriert KoliBris Bausteine unverändert; dokumentierte Abweichungen gelten für beide. */
export const istKolibri = (id: string) => id === 'fink' || id === 'kolibri';

export const setze = (page: Page, p: Record<string, unknown>) => page.evaluate((werte) => window.setze(werte), p);
export const methode = (page: Page, name: string, ...args: unknown[]) => page.evaluate(async ([n, a]) => (window.feld as any)[n as string](...(a as unknown[])), [name, args] as const);
export const namen = async (page: Page) => (await ereignisse(page)).map((e) => e.name);

export function je(komponente: string, pruefungen: (id: string) => void, gesamt?: Record<string, unknown>, oeffnen?: string) {
	for (const [id, name] of VARIANTEN) {
		if (id === 'kolibri' && NUR_FINK.includes(komponente)) continue;
		test.describe(name, () => {
			let konsole: string[];
			test.beforeEach(async ({ page }) => {
				konsole = sammleFehler(page);
				await page.goto(`/vollumfang/${komponente}-${id}.html`);
				await page.waitForFunction(() => typeof window.setze === 'function');
				await page.waitForTimeout(400);
			});
			pruefungen(id);
			test('Keine axe-Funde, deutsche Texte, kein Scrollen bei 320 Pixeln, keine Konsolenfehler', async ({ page }) => {
				if (gesamt) await setze(page, gesamt);
				if (oeffnen) {
					await methode(page, oeffnen);
					await page.waitForTimeout(400);
				}
				// Bei offener Überlagerung ist der Hintergrund zu Recht verborgen: die Regeln zur Seitengliederung greifen dann nicht.
				await axeSauber(page, 'alles gesetzt', oeffnen ? ['landmark-one-main', 'page-has-heading-one', 'region'] : []);
				await texteDeutsch(page);
				await keinSeitlichesScrollen(page);
				keineKonsolenfehler(konsole);
			});
		});
	}
}
