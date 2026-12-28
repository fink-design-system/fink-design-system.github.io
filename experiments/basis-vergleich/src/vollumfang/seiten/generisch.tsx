/** Gemeinsame Anwendung aller Vollumfang-Seiten. Prüfstand, zählt nicht zum Aufwand. */
import { Fragment, useState, type ComponentType } from 'react';
import { flushSync } from 'react-dom';
import { log } from '../../stichprobe/ereignis';

export interface Pruef {
	/** Ausgangseigenschaften und Inhalt. */
	start: Record<string, any>;
	/** Namen der Rückrufe unter `on`, die protokolliert werden. */
	rueckrufe?: string[];
	/** Ergänzt Eigenschaften, die sich nicht aus dem Test übergeben lassen (Funktionen in Listen). */
	anpassen?: (p: Record<string, any>) => Record<string, any>;
}

export function eigenschaften(pruef: Pruef, p: Record<string, any>) {
	const { neu, inhalt, ...roh } = p;
	const rest = pruef.anpassen?.(roh) ?? roh;
	const on = pruef.rueckrufe && Object.fromEntries(pruef.rueckrufe.map((n) => [n, (_e: unknown, wert?: unknown) => log(n, wert ?? (typeof _e === 'boolean' ? _e : null))]));
	return { neu, inhalt, rest: on ? { ...rest, on } : rest };
}

export function Anwendung({ pruef, baustein: Baustein, unterstrich }: { pruef: Pruef; baustein: ComponentType<any>; unterstrich?: boolean }) {
	const [props, setProps] = useState(pruef.start);
	window.setze = (p) => flushSync(() => setProps((alt) => ({ ...alt, ...p })));
	const { neu, inhalt, rest } = eigenschaften(pruef, props);
	const werte = unterstrich ? Object.fromEntries(Object.entries(rest).map(([k, v]) => [/^on[A-Z]/.test(k) ? k : `_${k}`, v])) : rest;
	return (
		<Fragment key={neu}>
			<Baustein {...werte} ref={(f: unknown) => void (f && (window.feld = f))}>
				{Array.isArray(inhalt) ? inhalt.map((t) => <p key={t}>{t}</p>) : inhalt}
			</Baustein>
		</Fragment>
	);
}
