import { FinkLogo } from '@fink-ui/react';

/** Wortmarke des Fink Design Systems – Zeichen auf Kachelfläche in der Primärfarbe; Klick führt zur Startseite. */
export function Logo(props: { slot?: string }) {
	return (
		<a href="#/" className="brand-link" slot={props.slot}>
			<FinkLogo _variant="badge" _label="Fink Design System" />
		</a>
	);
}
