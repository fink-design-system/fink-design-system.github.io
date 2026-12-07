import { expect, test, type Page } from '@playwright/test';
import { axeSauber, ereignisse, fuer, fokusSichtbar, keinSeitlichesScrollen, keineKonsolenfehler, oeffnen, sammleFehler, texteDeutsch, tiefFokus } from './helfer';

const LABEL = 'Antragsdetails';
const REITER = ['Allgemein', 'Fristen', 'Unterlagen', 'Bescheid'];
const INHALTE = ['Stammdaten und Fördersumme des Antrags.', 'Die Frist endet am 31. März 2026.', 'Drei Nachweise wurden hochgeladen.', 'Der Bescheid ist noch nicht erstellt.'];

const reiter = (page: Page, name: string) => page.getByRole('tab', { name, exact: true });

/** Gewählter Reiter und Fokus in einem Schritt. */
async function gewaehlt(page: Page, name: string) {
	await expect(reiter(page, name)).toHaveAttribute('aria-selected', 'true');
	await expect.poll(() => tiefFokus(page)).toBe(name);
}

/** Wählt einen Reiter mit der Maus; die Tastaturführung von KoliBri rechnet erst nach einem Klick von der Wahl aus. */
async function waehleMaus(page: Page, name: string) {
	await reiter(page, name).click();
	await gewaehlt(page, name);
}

for (const v of fuer('tabs')) {
	test.describe(v.name, () => {
		test('Aufbau: Liste mit vier Reitern, der erste ist gewählt', async ({ page }) => {
			await oeffnen(page, v.url, reiter(page, REITER[0]));
			await expect(page.getByRole('tablist', { name: LABEL })).toHaveCount(1);
			await expect(page.getByRole('tab')).toHaveCount(4);
			for (const [i, name] of REITER.entries()) {
				await expect(reiter(page, name)).toHaveAttribute('aria-selected', i === 0 ? 'true' : 'false');
			}
			// Der aktive Einstieg ist der gewählte Reiter; der deaktivierte ist nicht per Tab erreichbar.
			await expect(reiter(page, 'Allgemein')).toHaveAttribute('tabindex', '0');
			expect(['-1', null], 'deaktivierter Reiter per Tab erreichbar').toContain(await reiter(page, 'Bescheid').getAttribute('tabindex'));
			await expect(reiter(page, 'Bescheid')).toBeDisabled();
			await expect(page.getByText(INHALTE[0])).toBeVisible();
			await expect(page.getByText(INHALTE[1])).toBeHidden();
			await expect(page.getByText(INHALTE[3])).toBeHidden();
		});

		test('Ein Klick wählt den Reiter und zeigt seinen Inhalt', async ({ page }) => {
			await oeffnen(page, v.url, reiter(page, REITER[0]));
			await reiter(page, 'Fristen').click();
			await gewaehlt(page, 'Fristen');
			await expect(page.getByText(INHALTE[1])).toBeVisible();
			await expect(page.getByText(INHALTE[0])).toBeHidden();
			expect((await ereignisse(page)).at(-1)).toEqual({ name: 'tab', detail: 1 });
		});

		test('Pfeil rechts wählt den nächsten freien Reiter', async ({ page }) => {
			await oeffnen(page, v.url, reiter(page, REITER[0]));
			await waehleMaus(page, 'Allgemein');
			await page.keyboard.press('ArrowRight');
			await gewaehlt(page, 'Fristen');
			await expect(page.getByText(INHALTE[1])).toBeVisible();
			await page.keyboard.press('ArrowRight');
			// Pfeil rechts von Fristen erreicht Unterlagen, nie den deaktivierten Reiter.
			await gewaehlt(page, 'Unterlagen');
			await expect(reiter(page, 'Bescheid')).toHaveAttribute('aria-selected', 'false');
			await expect(page.getByText(INHALTE[2])).toBeVisible();
			expect((await ereignisse(page)).at(-1)).toEqual({ name: 'tab', detail: 2 });
		});

		test('Pfeil links wählt den vorigen Reiter', async ({ page }) => {
			await oeffnen(page, v.url, reiter(page, REITER[0]));
			await waehleMaus(page, 'Unterlagen');
			await page.keyboard.press('ArrowLeft');
			await gewaehlt(page, 'Fristen');
			await page.keyboard.press('ArrowLeft');
			await gewaehlt(page, 'Allgemein');
		});

		test('Der deaktivierte Reiter wird übersprungen und ist nicht wählbar', async ({ page }) => {
			await oeffnen(page, v.url, reiter(page, REITER[0]));
			await waehleMaus(page, 'Fristen');
			await page.keyboard.press('ArrowRight');
			await gewaehlt(page, 'Unterlagen');
			// aria-disabled macht den Knopf für Playwright unklickbar: der Klick der Maus wird erzwungen.
			await reiter(page, 'Bescheid').click({ force: true });
			await page.waitForTimeout(300);
			await expect(reiter(page, 'Bescheid')).toHaveAttribute('aria-selected', 'false');
		});

		test('Fokus ist im Hochkontrastmodus sichtbar', async ({ page }) => {
			await oeffnen(page, v.url, reiter(page, REITER[0]));
			await fokusSichtbar(page, [['Reiter', reiter(page, 'Allgemein')]]);
			// Der gewählte Reiter ist der Tab-Stopp; nur ihn erreicht die Tastatur.
			await waehleMaus(page, 'Fristen');
			await fokusSichtbar(page, [['gewählter Reiter', reiter(page, 'Fristen')]]);
		});

		test('Keine axe-Funde (nach Klick und Pfeiltaste)', async ({ page }) => {
			await oeffnen(page, v.url, reiter(page, REITER[0]));
			await axeSauber(page, 'geladen');
			await reiter(page, 'Fristen').click();
			await page.keyboard.press('ArrowRight');
			await gewaehlt(page, 'Unterlagen');
			await axeSauber(page, 'nach Klick und Pfeiltaste');
		});

		test('Alle Texte deutsch', async ({ page }) => {
			await oeffnen(page, v.url, reiter(page, REITER[0]));
			await texteDeutsch(page);
		});

		test('Kein seitliches Scrollen bei 320 Pixeln', async ({ page }) => {
			await oeffnen(page, v.url, reiter(page, REITER[0]));
			await keinSeitlichesScrollen(page);
		});

		test('Keine Konsolenfehler', async ({ page }) => {
			const konsolen = sammleFehler(page);
			await oeffnen(page, v.url, reiter(page, REITER[0]));
			await reiter(page, 'Fristen').click();
			await page.keyboard.press('ArrowRight');
			keineKonsolenfehler(konsolen);
		});
	});
}
