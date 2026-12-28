import { FinkButton, FinkCodeBlock, FinkGrid, FinkLink, type FinkCodeTab } from '@fink-ui/react';
import { useState } from 'react';
import { t } from '../i18n';

interface Starter {
	id: string;
	title: string;
	summary: string;
}

/**
 * Die Vorlagen von @fink-ui/create-app, wie mit `npm create @fink-ui/app` angelegt und statisch gebaut nach
 * dist/samples/<id>/ (website/scripts/build-samples.mjs).
 */
const starters: Starter[] = [
	{ id: 'react', title: 'React', summary: t('React 19 mit Vite, Formular mit React Hook Form (register).') },
	{ id: 'vue', title: 'Vue', summary: t('Vue 3 mit Vite, Formular mit v-model.') },
	{ id: 'angular', title: 'Angular', summary: t('Angular mit Standalone-Komponenten, Formular mit Reactive Forms.') },
	{ id: 'html', title: 'HTML', summary: t('Ohne Framework und ohne Bundler: Script-Tag auf den Build von @fink-ui/components, DOM-Events.') },
	{ id: 'nextjs', title: 'Next.js', summary: t('App Router, der Fink-Teil rendert im Browser. Hier als statischer Export.') },
	{
		id: 'react-router',
		title: 'React Router',
		summary: t('Echtes Server-Rendering: Die Seite kommt mit Shadow DOM und Theme fertig vom Server, React hydriert sie. Hier zur Build-Zeit vorgerendert.'),
	},
	{ id: 'nuxt', title: 'Nuxt', summary: t('Nuxt 4 mit Client-Plugin, Formular mit v-model. Hier statisch erzeugt.') },
	{ id: 'astro', title: 'Astro', summary: t('Statisches fink-*-HTML, registriert per Seiten-Script.') },
];

/** Live-Vorschau einer Vorlage. */
export const sampleUrl = (id: string) => `${import.meta.env.BASE_URL}samples/${id}/`;

/** Quellcode der Vorlage, aus der die Vorschau gebaut ist; er kommt aus dem installierten Paket @fink-ui/create-app. */
function StarterSource({ id, title }: { id: string; title: string }) {
	const [open, setOpen] = useState(false);
	const [tabs, setTabs] = useState<FinkCodeTab[]>();
	const toggle = () => {
		setOpen(!open);
		if (!tabs) void import('virtual:starters').then((module) => setTabs(module.default[id]));
	};
	return (
		<>
			<FinkButton
				_label={open ? t('Code von {{name}} ausblenden', { name: title }) : t('Code von {{name}} anzeigen', { name: title })}
				_icons="codicon codicon-code"
				_variant="tertiary"
				_ariaExpanded={open}
				_on={{ onClick: toggle }}
			/>
			{open && tabs && <FinkCodeBlock _tabs={tabs} _maxHeight="32rem" />}
		</>
	);
}

/** Die Starter-Galerie ohne Seitenkopf – eingebettet in Getting Started. */
export function StarterGallery() {
	return (
		<FinkGrid _min="24rem">
			{starters.map((s) => (
				<article key={s.id} className="catalog-card starter-card" aria-labelledby={`starter-${s.id}`}>
					<h3 id={`starter-${s.id}`}>{s.title}</h3>
					<p>{s.summary}</p>
					<code className="starter-install">npm create @fink-ui/app@latest my-app -- --template {s.id}</code>
					<iframe className="starter-frame" src={sampleUrl(s.id)} title={t('Vorschau des Starters {{name}}', { name: s.title })} loading="lazy" />
					<span className="starter-links">
						<FinkLink _href={sampleUrl(s.id)} _label={t('In neuem Tab öffnen')} _target="_blank" />
					</span>
					<StarterSource id={s.id} title={s.title} />
				</article>
			))}
		</FinkGrid>
	);
}
