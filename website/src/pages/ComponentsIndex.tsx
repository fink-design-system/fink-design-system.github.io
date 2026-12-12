import { FinkButton, FinkEmptyState, FinkGrid, FinkInputText, FinkPageHeader, FinkSegmented, FinkSingleSelect } from '@fink-ui/react';
import { useMemo, useState } from 'react';
import { catalog, type CatalogEntry } from '../catalog';
import { componentGroups, groupOf, groupOrder } from '../catalog/groups';
import { locale, t } from '../i18n';

const layerOptions = [
	{ label: t('Alle Schichten'), value: 'all' },
	{ label: t('Fink-Komposita'), value: 'fink' },
	{ label: t('KoliBri-Atome'), value: 'kolibri' },
];

type Order = 'grouped' | 'alphabetical';
type View = 'cards' | 'list';

const orderOptions = [
	{ value: 'grouped', label: t('Gruppiert'), icon: 'codicon codicon-list-tree' },
	{ value: 'alphabetical', label: t('Alphabetisch'), icon: 'codicon codicon-case-sensitive' },
];

const viewOptions = [
	{ value: 'cards', label: t('Karten'), icon: 'codicon codicon-layout' },
	{ value: 'list', label: t('Liste'), icon: 'codicon codicon-list-unordered' },
];

const groupLabel = new Map(componentGroups.map((group) => [group.id, group.label]));
const byName = (a: CatalogEntry, b: CatalogEntry) => a.name.localeCompare(b.name, locale, { sensitivity: 'base' });

/** Sortierung und Darstellung bleiben über Seitenwechsel und Neuladen erhalten. */
function useStoredChoice<T extends string>(key: string, allowed: readonly T[], fallback: T) {
	const [value, setValue] = useState<T>(() => {
		try {
			const stored = localStorage.getItem(key) as T | null;
			return stored && allowed.includes(stored) ? stored : fallback;
		} catch {
			return fallback;
		}
	});
	const change = (next: string) => {
		if (!allowed.includes(next as T)) return;
		setValue(next as T);
		try {
			localStorage.setItem(key, next);
		} catch {
			// ohne Speicher gilt die Wahl bis zum Neuladen
		}
	};
	return [value, change] as const;
}

function Entries({ entries, view, level }: { entries: CatalogEntry[]; view: View; level: 2 | 3 }) {
	const Heading = level === 2 ? 'h2' : 'h3';
	const chips = (entry: CatalogEntry) => (
		<span className="chip-row">
			<span className={`layer-chip layer-chip--${entry.layer}`}>{entry.layer === 'fink' ? 'Fink' : 'KoliBri'}</span>
			<span className="layer-chip" style={{ background: 'var(--fink-color-mute)' }}>
				{entry.category}
			</span>
		</span>
	);
	if (view === 'list') {
		return (
			<ul className="catalog-list">
				{entries.map((entry) => (
					<li key={entry.id}>
						<a className="catalog-row" href={`#/components/${entry.id}`}>
							<span className="preview" aria-hidden="true">
								<span className={entry.icon}></span>
							</span>
							<span className="catalog-row__name">
								<Heading>{entry.name}</Heading>
								<span className="tag">&lt;{entry.tag}&gt;</span>
							</span>
							<p>{entry.summary}</p>
							{chips(entry)}
						</a>
					</li>
				))}
			</ul>
		);
	}
	return (
		<FinkGrid _min="16rem">
			{entries.map((entry) => (
				<a key={entry.id} className="catalog-card" href={`#/components/${entry.id}`}>
					<span className="preview" aria-hidden="true">
						<span className={entry.icon}></span>
					</span>
					{chips(entry)}
					<Heading>{entry.name}</Heading>
					<p>{entry.summary}</p>
					<span className="tag">&lt;{entry.tag}&gt;</span>
				</a>
			))}
		</FinkGrid>
	);
}

export function ComponentsIndex() {
	const [query, setQuery] = useState('');
	const [layer, setLayer] = useState('all');
	const [order, setOrder] = useStoredChoice<Order>('fink-components-order', ['grouped', 'alphabetical'], 'grouped');
	const [view, setView] = useStoredChoice<View>('fink-components-view', ['cards', 'list'], 'cards');

	const results = useMemo(() => {
		const q = query.trim().toLowerCase();
		return catalog.filter(
			(entry) =>
				(layer === 'all' || entry.layer === layer) &&
				(q === '' ||
					[entry.name, entry.tag, entry.summary, entry.category, groupLabel.get(groupOf(entry)) ?? ''].some((text) => text.toLowerCase().includes(q))),
		);
	}, [query, layer]);

	const sections = useMemo(
		() =>
			componentGroups
				.map((group) => ({
					...group,
					entries: results.filter((entry) => groupOf(entry) === group.id).sort((a, b) => groupOrder(a) - groupOrder(b) || byName(a, b)),
				}))
				.filter((group) => group.entries.length > 0),
		[results],
	);
	const alphabetical = useMemo(() => [...results].sort(byName), [results]);

	return (
		<>
			<FinkPageHeader
				_heading={t('Komponenten')}
				_description={t(
					'Alle Elemente heißen fink-*: KoliBri-Komponenten 1:1 unter dem Fink-Präfix und eigene Fink-Komposita aus diesen Bausteinen. Beide Schichten tragen das Fink-Theme und stehen über @fink-ui/react bereit.',
				)}
			/>
			<div className="catalog-filter" role="search">
				<FinkInputText
					_label={t('Komponenten durchsuchen')}
					_type="search"
					_value={query}
					_icons="codicon codicon-search"
					_on={{ onInput: (_e, value) => setQuery(String(value ?? '')) }}
				/>
				<FinkSingleSelect _label={t('Schicht')} _options={layerOptions} _value={layer} _on={{ onChange: (_e, value) => setLayer(String(value)) }} />
			</div>
			<div className="catalog-view">
				<FinkSegmented _label={t('Sortierung')} _options={orderOptions} _value={order} onFinkChange={(event) => setOrder(event.detail)} />
				<FinkSegmented _label={t('Darstellung')} _options={viewOptions} _value={view} onFinkChange={(event) => setView(event.detail)} />
			</div>
			<p className="muted small" aria-live="polite">
				{t('{{count}} von {{total}} Komponenten', { count: results.length, total: catalog.length })}
			</p>
			{results.length === 0 ? (
				<FinkEmptyState _heading={t('Keine Komponente gefunden')} _description={t('Für „{{query}}“ gibt es keinen Treffer.', { query })}>
					<FinkButton
						_label={t('Suche zurücksetzen')}
						_variant="primary"
						_on={{
							onClick: () => {
								setQuery('');
								setLayer('all');
							},
						}}
					/>
				</FinkEmptyState>
			) : order === 'grouped' ? (
				sections.map((group) => (
					<section key={group.id} className="catalog-group" aria-labelledby={`group-${group.id}`}>
						<div className="catalog-group__head">
							<h2 id={`group-${group.id}`}>{group.label}</h2>
							<span className="muted small">{t('{{count}} Komponenten', { count: group.entries.length })}</span>
						</div>
						{group.description && <p className="muted">{group.description}</p>}
						<Entries entries={group.entries} view={view} level={3} />
					</section>
				))
			) : (
				<Entries entries={alphabetical} view={view} level={2} />
			)}
		</>
	);
}
