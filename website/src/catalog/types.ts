import type { ReactNode } from 'react';
import type { CodeVariants } from '../site/CodeBlock';

export type Layer = 'fink' | 'kolibri';

export interface DemoDefinition {
	title: string;
	code: string | CodeVariants;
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
