import { FinkButton, FinkCodeBlock, type FinkCodeTab } from '@fink-ui/react';
import { useState } from 'react';
import { t } from '../i18n';

/** Aufklappbarer Quellcode eines Beispiels mit mehreren Dateien; `load` lädt ihn beim ersten Öffnen. */
export function SourceToggle({ name, load }: { name: string; load: () => Promise<FinkCodeTab[]> }) {
	const [open, setOpen] = useState(false);
	const [tabs, setTabs] = useState<FinkCodeTab[]>();
	const toggle = () => {
		setOpen(!open);
		if (!tabs) void load().then(setTabs);
	};
	return (
		<>
			<FinkButton
				_label={open ? t('Code von {{name}} ausblenden', { name }) : t('Code von {{name}} anzeigen', { name })}
				_icons="codicon codicon-code"
				_variant="tertiary"
				_ariaExpanded={open}
				_on={{ onClick: toggle }}
			/>
			{open && tabs && <FinkCodeBlock _tabs={tabs} _maxHeight="32rem" />}
		</>
	);
}
