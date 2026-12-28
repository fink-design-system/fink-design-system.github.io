/** Combobox auf Base UI: Autocomplete (freier Text mit Vorschlägen), Field für die Verknüpfung. */
import { Autocomplete, Field } from '@base-ui/react';
import { TEXTE } from './logik';
import { Leeren, Vorschlag, useCombobox, type ComboboxProps } from './react';
import { Fuss, LabelInhalt, Zeile } from '../input-text/teile';
import { Info } from '../basis/info-base-ui';
import { Hinweisblase } from '../basis/tipp-base-ui';

export function Baustein(props: ComboboxProps) {
	const c = useCombobox(props);
	const { p, z } = c;
	return (
		<div ref={z.wurzel} className={`${z.klassen} cb`}>
			<Field.Root disabled={p.disabled} invalid={c.attribute['aria-invalid'] === 'true'}>
				<Autocomplete.Root
					items={c.liste}
					filter={null}
					value={z.wert}
					onValueChange={(w, d) => {
						if (d.reason === 'input-change') c.tippe(w);
						else if (d.reason === 'item-press') c.waehle(w);
					}}
					disabled={p.disabled}
					required={p.required}
				>
					<div className="tf-kopf">
						<Field.Label className="tf-label">
							<LabelInhalt p={p} />
						</Field.Label>
						{p.infoPopover && !z.expert && <Info p={{ infoPopover: p.infoPopover }} />}
					</div>
					<div className="cb-zeile">
						<Zeile p={p} z={z} Tipp={Hinweisblase}>
							<Autocomplete.Input {...(c.attribute as object)} />
						</Zeile>
						<Leeren c={c} Tipp={Hinweisblase} />
						{!p.disabled && (
							<Autocomplete.Trigger className="vu-knopf" aria-label={TEXTE.zeigen} aria-labelledby={undefined} tabIndex={-1}>
								<span aria-hidden="true">▾</span>
							</Autocomplete.Trigger>
						)}
					</div>
					<Fuss p={p} z={z} />
					{c.liste.length > 0 && (
						<Autocomplete.Portal>
							<Autocomplete.Positioner sideOffset={4}>
								<Autocomplete.Popup className="cb-flaeche">
									<Autocomplete.List className="cb-liste">
										{(v: string) => (
											<Autocomplete.Item key={v} value={v} className="cb-option">
												<Vorschlag text={v} anfrage={c.anfrage} />
											</Autocomplete.Item>
										)}
									</Autocomplete.List>
								</Autocomplete.Popup>
							</Autocomplete.Positioner>
						</Autocomplete.Portal>
					)}
				</Autocomplete.Root>
			</Field.Root>
		</div>
	);
}
