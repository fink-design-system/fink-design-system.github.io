import { createRoot } from 'react-dom/client';
import { register } from '@public-ui/components';
import { DEFAULT } from '@public-ui/theme-default';
import { KolInputText, KolBadge } from '@public-ui/react-v19';
void register(DEFAULT, [], { translation: { name: 'de' } }).then(() => {
	const el = document.createElement('div'); document.body.append(el);
	createRoot(el).render(<><KolInputText _label="Vorname" _required /><KolBadge _label="Neu" /></>);
});
