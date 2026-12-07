import { Field } from '@ark-ui/react';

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

/** Pflichtfeld auf Ark UI: Field; die Meldung der Anwendung zeigt der Baustein als ErrorText. */
export function Pflichtfeld({ label, hint, placeholder, required, value, msg, onInput, onBlur }: PflichtfeldProps) {
	return (
		<Field.Root invalid={!!msg} className="sp-field">
			<Field.Label className="sp-label">{label}</Field.Label>
			<Field.Input className="sp-input" placeholder={placeholder} value={value} onChange={(e) => onInput?.(e.target.value)} onBlur={onBlur} required={required} invalid={!!msg} />
			{hint && <Field.HelperText className="sp-hint">{hint}</Field.HelperText>}
			{/* Ark meldet die Meldung als höfliche Live-Region; die Vorgabe verlangt die alarmierende Rolle (role=alert). */}
			<Field.ErrorText className="sp-error" role="alert">
				{msg?.description}
			</Field.ErrorText>
		</Field.Root>
	);
}
