import { FinkGrid, FinkLink, FinkPageHeader } from '@fink-ui/react';
import { compositions } from '../compositions';
import { language, t } from '../i18n';
import { patterns } from '../patterns';
import { REPO_URL } from '../site/GitHubLink';
import { SourceToggle } from '../site/SourceToggle';

/** Quellcode der Kompositionen mit den Texten der Sprache, erzeugt aus src/compositions (website/snippets). */
const loadSource = async (id: string) => (await (language === 'en' ? import('virtual:compositions/en') : import('virtual:compositions/de'))).default[id];

export function CompositionsIndex() {
	return (
		<>
			<FinkPageHeader
				_heading={t('Kompositionen')}
				_description={t('Vollständige, interaktive Anwendungen, in denen die Patterns zusammenspielen. Daten liegen nur in Ihrer Browser-Sitzung.')}
			/>
			<FinkGrid _min="20rem">
				{compositions.map((c) => (
					<div key={c.id} className="composition-entry">
						<a className="catalog-card pattern-card" href={`#/compositions/${c.id}`}>
							<span className="pattern-head">
								<span className={`pattern-icon ${c.icon}`} aria-hidden="true"></span>
								<span className="source-chip">{c.patterns.length} Patterns</span>
							</span>
							<h2>{c.title}</h2>
							<p>{c.summary}</p>
							<span className="chip-row">
								{c.patterns.map((n) => {
									const p = patterns.find((x) => x.number === n);
									return p ? (
										<span key={n} className="source-chip" title={p.title}>
											{n}. {p.title}
										</span>
									) : null;
								})}
							</span>
						</a>
						<SourceToggle name={c.title} load={() => loadSource(c.id)} />
						<FinkLink
							_href={`${REPO_URL}/tree/develop/website/src/compositions/${c.id}`}
							_label={t('{{title}} auf GitHub', { title: c.title })}
							_target="_blank"
						/>
					</div>
				))}
			</FinkGrid>
		</>
	);
}
