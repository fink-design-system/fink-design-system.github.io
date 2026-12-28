import { t } from '../i18n';

/** Öffentliche KoliBri-Website hinter der Wortmarke. */
const KOLIBRI_URL = 'https://public-ui.github.io';

/** Wortmarke „KoliBri powered“ im Banner über dem Inhalt, wie im Form.io-Showcase. */
export function KolibriPowered() {
	return (
		<a
			className="kolibri-marke"
			href={KOLIBRI_URL}
			target="_blank"
			rel="noreferrer noopener"
			title={t('Gebaut mit KoliBri Web Components (public-ui.github.io)')}
		>
			<span className="kolibri-marke__vogel kolicon-kolibri" aria-hidden="true"></span>
			<span className="kolibri-marke__text">KoliBri</span> <span className="kolibri-marke__zusatz">powered</span>{' '}
			<span className="visually-hidden">{t('(öffnet in neuem Tab)')}</span>
		</a>
	);
}
