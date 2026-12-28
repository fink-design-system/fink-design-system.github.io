import { FinkGrid, FinkLink, FinkPageHeader } from '@fink-ui/react';
import { compositions } from '../compositions';
import { t } from '../i18n';
import { patterns } from '../patterns';
import { REPO_URL } from '../site/GitHubLink';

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
						<FinkLink
							_href={`${REPO_URL}/tree/develop/website/src/compositions/${c.id}`}
							_label={t('Quellcode: {{title}}', { title: c.title })}
							_target="_blank"
						/>
					</div>
				))}
			</FinkGrid>
		</>
	);
}
