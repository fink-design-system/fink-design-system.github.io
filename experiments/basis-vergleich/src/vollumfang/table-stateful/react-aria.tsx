/** Tabelle auf React Aria: Table mit Sortierung, Auswahl und Fußzeile; Blätterung und Dialog aus derselben Basis. */
import { useId } from 'react';
import { Cell, Checkbox, Column, Row, Table, TableBody, TableFooter, TableHeader } from 'react-aria-components';
import { Baustein as Dialog } from '../dialog/react-aria';
import { Baustein as Blaettern } from '../pagination/react-aria';
import { TEXTE, schluessel, type Zeile } from './logik';
import { klartext } from '../input-text/logik';
import { Text } from '../basis/text';
import { Auswahlfeld, Kopfinhalt, Rahmen, useTabelle, type TabelleProps, type Tabellenstand } from './react';

const Kasten = ({ label, teil }: { label: string; teil?: boolean }) => (
	<Checkbox slot="selection" name="auswahl" className="ts-kasten" aria-label={label}>
		{({ isSelected }) => <span aria-hidden="true">{teil ? '–' : isSelected ? '✓' : ''}</span>}
	</Checkbox>
);

function Inhalt({ c }: { c: Tabellenstand }) {
	const { p, a, t } = c;
	const titel = useId();
	const mehrfach = !!p.selection && p.selection.multiple !== false;
	const zellen = (z: Zeile) =>
		a.spalten.map((s) => (
			<Cell key={s.key} style={s.stil}>
				{z[s.key]}
			</Cell>
		));
	return (
		<>
			{!p.ariaLabelledby && (
				<div id={titel} className="ts-titel">
					<Text label={p.label} />
				</div>
			)}
			<Table
				aria-labelledby={p.ariaLabelledby ?? titel}
				aria-label={klartext(p.label)}
				selectionMode={mehrfach ? 'multiple' : 'none'}
				selectionBehavior="toggle"
				disabledBehavior="selection"
				disabledKeys={[...a.gesperrt]}
				selectedKeys={c.stand.wahl}
				onSelectionChange={(k) => (k === 'all' ? t.waehleAlle(true) : t.waehle([...k].map(String)))}
				sortDescriptor={undefined}
				onSortChange={(d) => t.sortiere(String(d.column))}
			>
				<TableHeader>
					{p.selection && (
						<Column id="__wahl">
							<span className="vu-nurlesen">{TEXTE.auswahl}</span>
							{mehrfach && <Kasten label={a.alle === 'alle' ? TEXTE.keine : a.alle === 'teil' ? TEXTE.teilweise : TEXTE.alle} teil={a.alle === 'teil'} />}
						</Column>
					)}
					{a.spalten.map((s, i) => (
						<Column key={s.key} id={s.key} isRowHeader={i === 0} allowsSorting={s.sortierbar} style={s.stil} textValue={s.label} ref={(el: Element | null) => void (s.ariaSort ? el?.setAttribute('aria-sort', s.ariaSort) : el?.setAttribute('aria-sort', 'none'))}>
							<span aria-description={s.sortierbar ? s.beschreibung : undefined}>
								<Kopfinhalt s={s} />
							</span>
						</Column>
					))}
				</TableHeader>
				<TableBody renderEmptyState={() => TEXTE.leer} dependencies={[a.spalten.map((s) => `${s.key}${s.width}`).join(), c.stand.wahl.join()]}>
					{a.zeilen.map((z) => (
						<Row key={schluessel(p, z)} id={schluessel(p, z)}>
							{p.selection && <Cell>{mehrfach ? <Kasten label={p.selection.label(z)} /> : <Auswahlfeld c={c} zeile={z} />}</Cell>}
							{zellen(z)}
						</Row>
					))}
				</TableBody>
				{p.dataFoot && (
					<TableFooter>
						{p.dataFoot.map((z, n) => (
							<Row key={n} id={`fuss-${n}`}>
								{p.selection && <Cell />}
								{zellen(z)}
							</Row>
						))}
					</TableFooter>
				)}
			</Table>
		</>
	);
}

export function Baustein(p: TabelleProps) {
	const c = useTabelle(p);
	return (
		<Rahmen c={c} Dialog={Dialog} Blaettern={Blaettern}>
			<Inhalt c={c} />
		</Rahmen>
	);
}
