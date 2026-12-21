import { expect, test, type Locator, type Page } from '@playwright/test';
import { axeSauber, ausnahme, ereignisse, fuer, fokusSichtbar, keinSeitlichesScrollen, keineKonsolenfehler, oeffnen, ruhigerFokus, sammleFehler, texteDeutsch, tiefFokus } from './helfer';

const GEWAEHLT = 'Montag, 16. März 2026';
const GESPERRT = 'Samstag, 21. März 2026';
const FEHLT = 'Base UI 1.10.0 liefert keinen Kalender; die Datumswahl wäre vollständig selbst zu bauen.';

/** Der Tag über seinen Namen: Fink, Lion und Ark nennen „Montag, 16. März 2026“, React Aria hängt „ausgewählt“ an. */
const tag = (page: Page, name: string) => page.getByLabel(new RegExp(`${name}($|,| )`)).first();
const voriger = (page: Page) => page.getByRole('button', { name: /^Vorheriger Monat/ });
const naechster = (page: Page) => page.getByRole('button', { name: /^Nächster Monat/ });

/** Der angezeigte Monat im zugänglichen Baum: als Name des Gitters oder als Überschrift. */
const monat = (page: Page) => page.locator('main').ariaSnapshot();

/** Name und Beschreibung des Tages: die Erklärung einer Markierung darf in beiden stehen. */
const nameUndBeschreibung = (locator: Locator) =>
	locator.evaluate((el) => {
		const text = (id: string) => {
			const wurzel = el.getRootNode() as Document | ShadowRoot;
			return (wurzel.getElementById?.(id) ?? document.getElementById(id))?.textContent ?? '';
		};
		return `${el.getAttribute('aria-label') ?? ''} ${(el.getAttribute('aria-describedby') ?? '').split(/\s+/).filter(Boolean).map(text).join(' ')}`;
	});

/** Fokus auf das gewählte Datum legen, ohne etwas auszuwählen. */
async function fokussieren(page: Page) {
	await tag(page, GEWAEHLT).focus();
	await expect.poll(() => tiefFokus(page)).toContain(GEWAEHLT);
}

/** Taste drücken und abwarten, bis der Fokus den Namen des Tages trägt. */
async function taste(page: Page, key: string, ziel: string) {
	await page.keyboard.press(key);
	await expect.poll(() => tiefFokus(page)).toContain(ziel);
}

const istFokussiert = (locator: Locator) => locator.evaluate((el) => el.matches(':focus'));

for (const v of fuer('calendar')) {
	test.describe(v.name, () => {
		test('Aufbau: Raster mit sieben Wochentagen, Monatstitel, Monatsknöpfen und Legende', async ({ page }) => {
			ausnahme(v.id === 'base-ui', 'baustein-fehlt', FEHLT);
			await oeffnen(page, v.url, tag(page, GEWAEHLT));
			await expect(page.getByRole('grid')).toHaveCount(1);
			await expect(page.locator('th')).toHaveCount(7);
			expect(await monat(page)).toContain('März 2026');
			await expect(voriger(page)).toHaveCount(1);
			await expect(naechster(page)).toHaveCount(1);
			await expect(page.getByText('freie Termine').first()).toBeVisible();
		});

		test('Das gewählte Datum ist ausgewählt und der Einstieg per Tab', async ({ page }) => {
			ausnahme(v.id === 'base-ui', 'baustein-fehlt', FEHLT);
			await oeffnen(page, v.url, tag(page, GEWAEHLT));
			await expect(tag(page, GEWAEHLT)).toHaveAttribute('tabindex', '0');
			await expect(tag(page, 'Dienstag, 17. März 2026')).toHaveAttribute('tabindex', '-1');
			await expect(tag(page, GEWAEHLT).locator('..')).toHaveAttribute('aria-selected', 'true');
			await expect(tag(page, 'Dienstag, 17. März 2026').locator('..')).not.toHaveAttribute('aria-selected', 'true');
		});

		test('Markierte Tage tragen ihre Erklärung im Namen oder in der Beschreibung', async ({ page }) => {
			ausnahme(v.id === 'base-ui', 'baustein-fehlt', FEHLT);
			await oeffnen(page, v.url, tag(page, GEWAEHLT));
			expect(await nameUndBeschreibung(tag(page, 'Mittwoch, 18. März 2026'))).toMatch(/freie Termine/);
			expect(await nameUndBeschreibung(tag(page, 'Mittwoch, 25. März 2026'))).toMatch(/freie Termine/);
			expect(await nameUndBeschreibung(tag(page, GEWAEHLT))).not.toMatch(/freie Termine/);
		});

		test('Pfeiltasten bewegen den Fokus, ohne zu wählen', async ({ page }) => {
			ausnahme(v.id === 'base-ui', 'baustein-fehlt', FEHLT);
			await oeffnen(page, v.url, tag(page, GEWAEHLT));
			await fokussieren(page);
			for (const [key, ziel] of [
				['ArrowRight', 'Dienstag, 17. März 2026'],
				['ArrowDown', 'Dienstag, 24. März 2026'],
				['ArrowUp', 'Dienstag, 17. März 2026'],
				['ArrowLeft', GEWAEHLT],
			] as const) {
				await taste(page, key, ziel);
			}
			await expect(tag(page, GEWAEHLT).locator('..')).toHaveAttribute('aria-selected', 'true');
			expect(await ereignisse(page)).toEqual([]);
		});

		test('Pos1 und Ende führen an den Wochenanfang und das Wochenende', async ({ page }) => {
			ausnahme(v.id === 'base-ui', 'baustein-fehlt', FEHLT);
			await oeffnen(page, v.url, tag(page, GEWAEHLT));
			await fokussieren(page);
			await taste(page, 'End', 'Sonntag, 22. März 2026');
			await taste(page, 'Home', GEWAEHLT);
		});

		test('Bild auf und Bild ab wechseln den Monat', async ({ page }) => {
			ausnahme(v.id === 'base-ui', 'baustein-fehlt', FEHLT);
			await oeffnen(page, v.url, tag(page, GEWAEHLT));
			await fokussieren(page);
			await taste(page, 'PageDown', 'Donnerstag, 16. April 2026');
			expect(await monat(page)).toContain('April 2026');
			await taste(page, 'PageUp', GEWAEHLT);
			expect(await monat(page)).toContain('März 2026');
		});

		test('Enter wählt das fokussierte Datum und meldet es', async ({ page }) => {
			ausnahme(v.id === 'base-ui', 'baustein-fehlt', FEHLT);
			await oeffnen(page, v.url, tag(page, GEWAEHLT));
			await fokussieren(page);
			await taste(page, 'ArrowRight', 'Dienstag, 17. März 2026');
			await page.keyboard.press('Enter');
			await expect(tag(page, 'Dienstag, 17. März 2026').locator('..')).toHaveAttribute('aria-selected', 'true');
			await expect(tag(page, GEWAEHLT).locator('..')).not.toHaveAttribute('aria-selected', 'true');
			expect(await ereignisse(page)).toEqual([{ name: 'datum', detail: '2026-03-17' }]);
		});

		test('Gesperrte Tage sind nicht wählbar, weder per Klick noch per Enter', async ({ page }) => {
			ausnahme(v.id === 'base-ui', 'baustein-fehlt', FEHLT);
			await oeffnen(page, v.url, tag(page, GEWAEHLT));
			const gesperrt = tag(page, GESPERRT);
			await expect(gesperrt).toHaveAttribute('aria-disabled', 'true');
			await gesperrt.click({ force: true });
			await fokussieren(page);
			// Erreicht die Tastaturführung den Tag nicht (React Aria überspringt gesperrte Tage), wird er direkt fokussiert.
			// Nach jedem Tastendruck wartet die Prüfung den Fokus ab: er folgt erst im nächsten Bild.
			for (let i = 0; i < 10 && !(await istFokussiert(gesperrt)); i++) {
				await page.keyboard.press('ArrowRight');
				await ruhigerFokus(page);
			}
			if (!(await istFokussiert(gesperrt))) await gesperrt.focus();
			await page.keyboard.press('Enter');
			await expect(tag(page, GEWAEHLT).locator('..')).toHaveAttribute('aria-selected', 'true');
			expect(await ereignisse(page)).toEqual([]);
		});

		test('Die Monatsknöpfe blättern', async ({ page }) => {
			ausnahme(v.id === 'base-ui', 'baustein-fehlt', FEHLT);
			await oeffnen(page, v.url, tag(page, GEWAEHLT));
			await naechster(page).click();
			expect(await monat(page)).toContain('April 2026');
			await voriger(page).click();
			expect(await monat(page)).toContain('März 2026');
		});

		test('Fokus ist im Hochkontrastmodus sichtbar', async ({ page }) => {
			ausnahme(v.id === 'base-ui', 'baustein-fehlt', FEHLT);
			await oeffnen(page, v.url, tag(page, GEWAEHLT));
			await fokusSichtbar(page, [
				['Tag', tag(page, GEWAEHLT)],
				['Monatsknopf', naechster(page)],
			]);
		});

		test('Keine axe-Funde (geladen, nach der Wahl, nach dem Monatswechsel)', async ({ page }) => {
			ausnahme(v.id === 'base-ui', 'baustein-fehlt', FEHLT);
			await oeffnen(page, v.url, tag(page, GEWAEHLT));
			await axeSauber(page, 'geladen');
			await fokussieren(page);
			await taste(page, 'ArrowRight', 'Dienstag, 17. März 2026');
			await page.keyboard.press('Enter');
			await axeSauber(page, 'nach der Wahl');
			await naechster(page).click();
			await axeSauber(page, 'nach dem Monatswechsel');
		});

		test('Alle Texte deutsch', async ({ page }) => {
			ausnahme(v.id === 'base-ui', 'baustein-fehlt', FEHLT);
			await oeffnen(page, v.url, tag(page, GEWAEHLT));
			await fokussieren(page);
			await page.keyboard.press('ArrowRight');
			await page.keyboard.press('Enter');
			await naechster(page).click();
			await texteDeutsch(page);
		});

		test('Kein seitliches Scrollen bei 320 Pixeln', async ({ page }) => {
			ausnahme(v.id === 'base-ui', 'baustein-fehlt', FEHLT);
			await oeffnen(page, v.url, tag(page, GEWAEHLT));
			await keinSeitlichesScrollen(page);
		});

		test('Keine Konsolenfehler', async ({ page }) => {
			ausnahme(v.id === 'base-ui', 'baustein-fehlt', FEHLT);
			const konsolen = sammleFehler(page);
			await oeffnen(page, v.url, tag(page, GEWAEHLT));
			await fokussieren(page);
			await page.keyboard.press('ArrowRight');
			await page.keyboard.press('Enter');
			await naechster(page).click();
			await page.waitForTimeout(300);
			keineKonsolenfehler(konsolen);
		});
	});
}
