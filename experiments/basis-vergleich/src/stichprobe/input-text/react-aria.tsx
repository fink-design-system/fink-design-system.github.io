import { useId } from 'react';
import { Input, Label, Text, TextField } from 'react-aria-components';

export interface PflichtfeldProps {
	label: string;
	hint?: string;
	placeholder?: string;
	required?: boolean;
	value: string;
	/** Meldung der Anwendung, wie fink-input-text sie über _msg erhält: der Baustein zeigt sie, die Anwendung prüft. */
	msg?: { type: 'error'; description: string };
	onInput?: (wert: string) => void;
	onBlur?: () => void;
}

/** Pflichtfeld auf React Aria: TextField; die Meldung der Anwendung zeigt der Baustein selbst (siehe unten). */
export function Pflichtfeld({ label, hint, placeholder, required, value, msg, onInput, onBlur }: PflichtfeldProps) {
	const meldungId = useId();
	return (
		<TextField className="sp-field" value={value} onChange={onInput} onBlur={onBlur} isRequired={required} isInvalid={!!msg} aria-describedby={msg ? meldungId : undefined}>
			<Label className="sp-label">{label}</Label>
			<Input className="sp-input" placeholder={placeholder} />
			{hint && (
				<Text slot="description" className="sp-hint">
					{hint}
				</Text>
			)}
			{/* FieldError verkettet die Meldung, lässt aber keine Rolle zu (React Aria filtert role heraus); die Vorgabe verlangt die alarmierende Rolle. */}
			{msg && (
				<div role="alert" className="sp-error" id={meldungId}>
					{msg.description}
				</div>
			)}
		</TextField>
	);
}
