import { FinkAlert } from '@fink-ui/react';
import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import { t } from '../i18n';

export type NoticeType = 'default' | 'success' | 'info' | 'warning' | 'error';

export interface NoticeOptions {
	type: NoticeType;
	label: string;
	description?: string;
}

interface NoticeItem extends NoticeOptions {
	id: number;
}

interface NoticeContextValue {
	/** Zeigt eine Statusmeldung; die drei neuesten bleiben stehen, bis man sie schließt. */
	show: (notice: NoticeOptions) => void;
}

const NoticeContext = createContext<NoticeContextValue | null>(null);
let nextId = 0;

/**
 * Statusmeldungen der Website als Ersatz für die mit KoliBri 5.0.0-beta.5 entfallenen Toasts: FinkAlert in einer
 * Live-Region am unteren Rand. Die Meldungen verschwinden nicht von selbst (WCAG 2.2.1); man schließt sie per Knopf.
 */
export function NoticeProvider({ children }: { children: ReactNode }) {
	const [items, setItems] = useState<NoticeItem[]>([]);
	const show = useCallback((notice: NoticeOptions) => {
		nextId += 1;
		const item = { ...notice, id: nextId };
		setItems((list) => [...list.slice(-2), item]);
	}, []);
	const close = (id: number) => setItems((list) => list.filter((item) => item.id !== id));
	const value = useMemo(() => ({ show }), [show]);
	return (
		<NoticeContext.Provider value={value}>
			{children}
			<div className="notice-region" role="status" aria-label={t('Statusmeldungen')}>
				{items.map((item) => (
					<FinkAlert key={item.id} _type={item.type} _variant="card" _label={item.label} _hasCloser _on={{ onClose: () => close(item.id) }}>
						{item.description}
					</FinkAlert>
				))}
			</div>
		</NoticeContext.Provider>
	);
}

/** Zugriff auf die Statusmeldungen des umgebenden NoticeProvider. */
export function useNotice(): NoticeContextValue {
	const context = useContext(NoticeContext);
	if (!context) throw new Error('useNotice muss innerhalb von <NoticeProvider> verwendet werden.');
	return context;
}
