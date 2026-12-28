/** Von den React-Basen geteilt: Zustand, Rahmen mit Blätterung, Einstellungsdialog, und die eigene Tabelle. */
import { useImperativeHandle, useLayoutEffect, useRef, useState, type ComponentType, type ReactNode, type Ref } from 'react';
import { flushSync } from 'react-dom';
import { TEXTE, anfang, ansicht, blaetterEigenschaften, fixiere, gleicheStandAb, pfeilZwischenFeldern, positionen, schluessel, tabellenSteuerung, zeichen, type Eigenschaften, type Spalte, type Zeile } from './logik';
import { klartext } from '../input-text/logik';
import { Text } from '../basis/text';
import '../basis/basis.css';
import './stil.css';

export type TabelleProps = Eigenschaften & { ref?: Ref<{ getSelection: () => Zeile[] | null; resetSort: () => void }> };
export interface Teile {
	Dialog: ComponentType<any>;
	Blaettern: ComponentType<any>;
}

export function useTabelle(p: TabelleProps) {
	const [stand, setStand] = useState(() => anfang(p));
	const [vorher, setVorher] = useState(() => zeichen(p));
	if (JSON.stringify(vorher) !== JSON.stringify(zeichen(p))) {
		setVorher(zeichen(p));
		setStand(gleicheStandAb(stand, p, vorher));
	}
	const aktuell = useRef({ p, stand });
	aktuell.current = { p, stand };
	const [t] = useState(() =>
		tabellenSteuerung(
			() => aktuell.current.p,
			() => aktuell.current.stand,
			(s) => {
				aktuell.current.stand = s;
				flushSync(() => setStand(s));
			},
		),
	);
	useImperativeHandle(p.ref, () => ({ getSelection: t.getSelection, resetSort: t.resetSort }), [t]);
	const tabelle = useRef<HTMLDivElement>(null);
	// React Aria baut seine Zeilen erst nach dem ersten Durchlauf auf: im nächsten Bild nachziehen.
	useLayoutEffect(() => void requestAnimationFrame(() => fixiere(tabelle.current, p.fixedCols, !!p.selection)));
	const a = ansicht(p, stand);
	const war = useRef(false);
	war.current ||= !!p.loading;
	const laedt = p.loading ? TEXTE.laedt(klartext(p.label)) : war.current ? TEXTE.geladen(klartext(p.label)) : '';
	return { p, stand, t, a, tabelle, laedt };
}
export type Tabellenstand = ReturnType<typeof useTabelle>;

function Einstellungen({ c, Dialog }: { c: Tabellenstand; Dialog: Teile['Dialog'] }) {
	const dialog = useRef<{ openModal: () => void; close: () => void }>(null);
	const [entwurf, setEntwurf] = useState<Spalte[]>([]);
	const [fehler, setFehler] = useState('');
	const aendere = (key: string, werte: Partial<Spalte>) => setEntwurf((alt) => alt.map((s) => (s.key === key ? { ...s, ...werte } : s)));
	const schiebe = (i: number, um: number) =>
		setEntwurf((alt) => {
			const neu = [...alt];
			neu.splice(i + um, 0, ...neu.splice(i, 1));
			return neu;
		});
	return (
		<>
			<button
				type="button"
				className="vu-knopf"
				aria-label={TEXTE.einstellungen}
				onClick={() => {
					flushSync(() => {
						setEntwurf(c.stand.spalten);
						setFehler('');
					});
					dialog.current?.openModal();
				}}
			>
				<span aria-hidden="true">⚙</span>
			</button>
			<Dialog ref={dialog} label={TEXTE.einstellungen} variant="card" width="fit-content">
				{fehler && (
					<p className="ts-fehler" role="alert">
						{fehler}
					</p>
				)}
				<form
					onSubmit={(e) => {
						e.preventDefault();
						if (!entwurf.some((s) => s.visible !== false)) return setFehler(TEXTE.alleUnsichtbar);
						c.t.spalten(entwurf);
						dialog.current?.close();
					}}
				>
					{entwurf.map((s, i) => {
						const hoch = s.sortable !== false && i > 0;
						const runter = s.sortable !== false && i < entwurf.length - 1;
						return (
							<div key={s.key} className="ts-spalte">
								<input type="checkbox" aria-label={TEXTE.ausblenden(s.label, s.hidable !== false)} checked={s.visible !== false} disabled={s.hidable === false} onChange={(e) => aendere(s.key, { visible: e.target.checked })} />
								<span>{s.label}</span>
								<input type="number" min={1} aria-label={TEXTE.breite(s.label)} value={s.width ?? ''} disabled={s.resizable === false} onChange={(e) => aendere(s.key, { width: Number(e.target.value) > 0 ? Number(e.target.value) : undefined })} />
								<button type="button" className="vu-knopf" aria-label={TEXTE.verschieben(s.label, true, hoch)} disabled={!hoch} onClick={() => schiebe(i, -1)}>
									<span aria-hidden="true">↑</span>
								</button>
								<button type="button" className="vu-knopf" aria-label={TEXTE.verschieben(s.label, false, runter)} disabled={!runter} onClick={() => schiebe(i, 1)}>
									<span aria-hidden="true">↓</span>
								</button>
							</div>
						);
					})}
					<button type="button" className="vu-knopf" onClick={() => dialog.current?.close()}>
						{TEXTE.abbrechen}
					</button>
					<button type="submit" className="vu-knopf">
						{TEXTE.uebernehmen}
					</button>
				</form>
			</Dialog>
		</>
	);
}

export function Rahmen({ c, Dialog, Blaettern, children }: Teile & { c: Tabellenstand; children: ReactNode }) {
	const { p, a, stand, t } = c;
	const wo = positionen(p, a);
	const blaettern = (oben: boolean) => <Blaettern {...blaetterEigenschaften(p, stand, t, klartext(p.label), oben)} />;
	return (
		<div className={`ts${p.variant ? ` ts--${p.variant}` : ''}`}>
			{p.hasSettingsMenu && <Einstellungen c={c} Dialog={Dialog} />}
			{wo.oben && blaettern(true)}
			<div ref={c.tabelle} className="ts-rollen" aria-busy={p.loading || undefined} onKeyDownCapture={(e) => pfeilZwischenFeldern(e.nativeEvent, e.currentTarget)}>
				{children}
			</div>
			{wo.unten && blaettern(false)}
			<span className="vu-nurlesen" role="status">
				{c.laedt}
			</span>
		</div>
	);
}

/** Inhalt eines Spaltenkopfs: Beschriftung, Richtungszeichen und bei Mehrfachsortierung die Priorität. */
export const Kopfinhalt = ({ s }: { s: Tabellenstand['a']['spalten'][number] }) => (
	<>
		{s.label}
		{s.sortierbar && <span aria-hidden="true"> {s.symbol}</span>}
		{s.prio && <span aria-hidden="true">{s.prio}</span>}
	</>
);

export function Auswahlfeld({ c, zeile }: { c: Tabellenstand; zeile: Zeile }) {
	const k = schluessel(c.p, zeile);
	const einfach = c.p.selection!.multiple === false;
	return (
		<label className="ts-wahl">
			<input type={einfach ? 'radio' : 'checkbox'} name="auswahl" aria-label={c.p.selection!.label(zeile)} checked={c.stand.wahl.includes(k)} disabled={c.a.gesperrt.has(k)} onChange={(e) => c.t.waehleZeile(k, e.target.checked)} />
		</label>
	);
}

/** Eigene Tabelle für die Basen ohne Tabellen-Baustein. */
export function Tabelle({ c }: { c: Tabellenstand }) {
	const { p, a, t } = c;
	const spaltenzahl = a.spalten.length + (p.selection ? 1 : 0);
	const zelle = (z: Zeile, s: (typeof a.spalten)[number], i: number) =>
		i === 0 ? (
			<th key={s.key} scope="row" style={s.stil}>
				{z[s.key]}
			</th>
		) : (
			<td key={s.key} style={s.stil}>
				{z[s.key]}
			</td>
		);
	return (
		<table aria-labelledby={p.ariaLabelledby}>
			{!p.ariaLabelledby && (
				<caption>
					<Text label={p.label} />
				</caption>
			)}
			<thead>
				<tr>
					{p.selection && (
						<th scope="col">
							<span className="vu-nurlesen">{TEXTE.auswahl}</span>
							{p.selection.multiple !== false && (
								<label className="ts-wahl">
									<input
										type="checkbox"
										name="auswahl"
										aria-label={a.alle === 'alle' ? TEXTE.keine : a.alle === 'teil' ? TEXTE.teilweise : TEXTE.alle}
										checked={a.alle === 'alle'}
										ref={(el) => void (el && (el.indeterminate = a.alle === 'teil'))}
										onChange={(e) => t.waehleAlle(e.target.checked)}
									/>
								</label>
							)}
						</th>
					)}
					{a.spalten.map((s) => (
						<th key={s.key} scope="col" style={s.stil} aria-sort={s.ariaSort}>
							{s.sortierbar ? (
								<button type="button" className="ts-sort" aria-description={s.beschreibung} onClick={() => t.sortiere(s.key)}>
									<Kopfinhalt s={s} />
								</button>
							) : (
								s.label
							)}
						</th>
					))}
				</tr>
			</thead>
			<tbody>
				{a.zeilen.map((z) => (
					<tr key={schluessel(p, z)}>
						{p.selection && (
							<td>
								<Auswahlfeld c={c} zeile={z} />
							</td>
						)}
						{a.spalten.map((s, i) => zelle(z, s, i))}
					</tr>
				))}
				{!a.zeilen.length && (
					<tr>
						<td colSpan={spaltenzahl}>{TEXTE.leer}</td>
					</tr>
				)}
			</tbody>
			{p.dataFoot && (
				<tfoot>
					{p.dataFoot.map((z, n) => (
						<tr key={n}>
							{p.selection && <td />}
							{a.spalten.map((s, i) => zelle(z, s, i))}
						</tr>
					))}
				</tfoot>
			)}
		</table>
	);
}
