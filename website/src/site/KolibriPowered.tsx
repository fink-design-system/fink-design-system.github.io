import { t } from '../i18n';

/** Öffentliche KoliBri-Website hinter der Wortmarke. */
const KOLIBRI_URL = 'https://public-ui.github.io';

/** Wortmarke „KoliBri powered“ in der Kopfzeile, wie im Form.io-Showcase; unter 600 px blendet das CSS sie aus. */
export function KolibriPowered() {
	return (
		<a
			className="kolibri-marke"
			href={KOLIBRI_URL}
			target="_blank"
			rel="noreferrer noopener"
			aria-label={t('KoliBri powered (öffnet in neuem Tab)')}
			title={t('Gebaut mit KoliBri Web Components (public-ui.github.io)')}
		>
			<span className="kolibri-marke__vogel kolicon-kolibri" aria-hidden="true"></span>
			<>
				<span className="kolibri-marke__text" aria-hidden="true">
					KoliBri
				</span>
				<span className="kolibri-marke__zusatz" aria-hidden="true">
					powered
				</span>
			</>
		</a>
	);
}
