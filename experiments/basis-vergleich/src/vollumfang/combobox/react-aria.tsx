/** Combobox auf React Aria: ComboBox, Input, Popover, ListBox. */
import { Button, ComboBox, Input, Label, ListBox, ListBoxItem, Popover } from 'react-aria-components';
import { TEXTE } from './logik';
import { Leeren, Vorschlag, useCombobox, type ComboboxProps } from './react';
import { Fuss, LabelInhalt, Zeile } from '../input-text/teile';
import { Info } from '../basis/info-react-aria';
import { Hinweisblase } from '../basis/tipp-react-aria';

export function Baustein(props: ComboboxProps) {
	const c = useCombobox(props);
	const { p, z } = c;
	return (
		<div ref={z.wurzel} className={`${z.klassen} cb`}>
			<ComboBox
				inputValue={z.wert}
				onInputChange={(w) => w !== z.wert && c.tippe(w)}
				selectedKey={c.liste.includes(z.wert) ? z.wert : null}
				onSelectionChange={(k) => k !== null && c.waehle(String(k))}
				allowsCustomValue
				shouldFocusWrap
				isDisabled={p.disabled}
				isRequired={p.required}
				isInvalid={c.attribute['aria-invalid'] === 'true'}
				validationBehavior="aria"
			>
				<div className="tf-kopf">
					<Label className="tf-label">
						<LabelInhalt p={p} />
					</Label>
					{p.infoPopover && !z.expert && <Info p={{ infoPopover: p.infoPopover }} />}
				</div>
				<div className="cb-zeile">
					<Zeile p={p} z={z} Tipp={Hinweisblase}>
						<Input {...c.attribute} />
					</Zeile>
					<Leeren c={c} Tipp={Hinweisblase} />
					{!p.disabled && (
						<Button className="vu-knopf" aria-label={TEXTE.zeigen}>
							<span aria-hidden="true">▾</span>
						</Button>
					)}
				</div>
				<Fuss p={p} z={z} />
				<Popover className="cb-flaeche">
					<ListBox className="cb-liste">
						{c.liste.map((v) => (
							<ListBoxItem key={v} id={v} textValue={v} className="cb-option">
								<Vorschlag text={v} anfrage={c.anfrage} />
							</ListBoxItem>
						))}
					</ListBox>
				</Popover>
			</ComboBox>
		</div>
	);
}
