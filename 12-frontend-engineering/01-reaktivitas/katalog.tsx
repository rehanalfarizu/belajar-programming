import { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react';

export interface Activity {
  id: string;
  name: string;
}

function useVisibleActivities(items: Activity[], query: string) {
  return useMemo(() => {
    const needle = query.trim().toLowerCase();
    return items.filter((item) => item.name.toLowerCase().includes(needle));
  }, [items, query]);
}

const ActivityButton = memo(function ActivityButton({
  item, chosen, onChoose,
}: {
  item: Activity;
  chosen: boolean;
  onChoose: (id: string) => void;
}) {
  return (
    <li>
      <button className="rounded border border-slate-400 px-3 py-2" aria-pressed={chosen} onClick={() => onChoose(item.id)}>
        {item.name}
      </button>
    </li>
  );
});

export function Catalog({ items, selected, toggle }: {
  items: Activity[];
  selected: string[];
  toggle: (id: string) => void;
}) {
  const [query, setQuery] = useState('');
  const input = useRef<HTMLInputElement>(null);
  const visible = useVisibleActivities(items, query);
  const choose = useCallback((id: string) => toggle(id), [toggle]);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = 'Katalog kegiatan';
    return () => { document.title = previousTitle; };
  }, []);

  return (
    <section aria-labelledby="catalog-heading">
      <h2 id="catalog-heading">Katalog kegiatan</h2>
      <form onSubmit={(event) => event.preventDefault()}>
        <label htmlFor="activity-query">Cari kegiatan</label>
        <input
          id="activity-query"
          className="mx-2 rounded border border-slate-400 px-2 py-1"
          ref={input}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <button className="rounded border border-slate-400 px-3 py-1" type="button" onClick={() => {
          setQuery('');
          input.current?.focus();
        }}>
          Bersihkan
        </button>
      </form>
      <p role="status">{visible.length} kegiatan ditemukan</p>
      <ul className="grid gap-3 sm:grid-cols-2">
        {visible.map((item) => (
          <ActivityButton key={item.id} item={item} chosen={selected.includes(item.id)} onChoose={choose} />
        ))}
      </ul>
    </section>
  );
}
