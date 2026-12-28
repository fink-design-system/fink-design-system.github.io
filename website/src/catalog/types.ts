import type { ReactNode } from 'react';

export type Layer = 'fink' | 'kolibri';

/** Den Code zur Demo erzeugt das Plugin in website/snippets aus `render`; er steht deshalb nicht hier. */
export interface DemoDefinition {
	title: string;
	render: () => ReactNode;
	plain?: boolean;
}

export interface CatalogEntry {
	id: string;
	name: string;
	tag: string;
	layer: Layer;
	icon: string;
	summary: string;
	/** Hinweise zur Verwendung (Do/Don't). */
	guidance?: string[];
	/** Link zur KoliBri-Dokumentation für Basis-Komponenten. */
	docsUrl?: string;
	demos: DemoDefinition[];
}
