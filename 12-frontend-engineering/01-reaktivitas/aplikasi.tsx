import { QueryClient, QueryClientProvider, useQuery } from '@tanstack/react-query';
import { Component, createContext, useContext, useState, type PropsWithChildren } from 'react';
import { BrowserRouter, Link, Route, Routes } from 'react-router';
import { create } from 'zustand';
import { Catalog, type Activity } from './katalog';

const Language = createContext('id');
const useSelection = create<{ selected: string[]; toggle: (id: string) => void }>((set) => ({
  selected: [],
  toggle(id) {
    set(({ selected }) => ({
      selected: selected.includes(id) ? selected.filter((item) => item !== id) : [...selected, id],
    }));
  },
}));

class ErrorBoundary extends Component<PropsWithChildren, { error: boolean }> {
  state = { error: false };

  static getDerivedStateFromError() {
    return { error: true };
  }

  render() {
    if (this.state.error) return <p role="alert">Tampilan gagal. Muat ulang untuk mencoba lagi.</p>;
    return this.props.children;
  }
}

function isActivity(value: unknown): value is Activity {
  return typeof value === 'object' && value !== null && 'id' in value && 'name' in value
    && typeof value.id === 'string' && typeof value.name === 'string';
}

function Activities() {
  const selected = useSelection((state) => state.selected);
  const toggle = useSelection((state) => state.toggle);
  const query = useQuery({
    queryKey: ['activities'],
    queryFn: async ({ signal }) => {
      const result = await fetch('/activities.json', { signal });
      if (!result.ok) throw new Error('Status jadwal gagal');
      const data: unknown = await result.json();
      if (!Array.isArray(data) || !data.every(isActivity)) throw new Error('Bentuk jadwal salah');
      return data;
    },
  });

  if (query.isPending) return <p role="status">Memuat kegiatan.</p>;
  if (query.isError) return <p role="alert">Jadwal tidak tersedia.</p>;
  return <Catalog items={query.data} selected={selected} toggle={toggle} />;
}

function Summary() {
  const selected = useSelection((state) => state.selected);
  const language = useContext(Language);
  return <h2>{new Intl.NumberFormat(language).format(selected.length)} kegiatan dipilih</h2>;
}

export function AgendaApp() {
  const [cache] = useState(() => new QueryClient({ defaultOptions: { queries: { retry: false } } }));
  return (
    <ErrorBoundary>
      <QueryClientProvider client={cache}>
        <Language.Provider value="id-ID">
          <BrowserRouter>
            <main className="mx-auto max-w-3xl p-6">
              <h1 className="text-3xl font-semibold">Agenda komunitas</h1>
              <nav className="my-4 flex gap-4" aria-label="Menu kegiatan">
                <Link to="/">Katalog</Link>
                <Link to="/pilihan">Pilihan</Link>
              </nav>
              <Routes>
                <Route path="/" element={<Activities />} />
                <Route path="/pilihan" element={<Summary />} />
                <Route path="*" element={<p>Halaman tidak tersedia.</p>} />
              </Routes>
            </main>
          </BrowserRouter>
        </Language.Provider>
      </QueryClientProvider>
    </ErrorBoundary>
  );
}
