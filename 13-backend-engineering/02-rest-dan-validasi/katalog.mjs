import express from 'express';

export function createCatalogApp(seed = []) {
  const app = express();
  const items = new Map(seed.map((item) => [item.id, { ...item }]));
  let nextId = Math.max(0, ...items.keys()) + 1;

  app.use(express.json({ limit: '4kb' }));

  function readItem(body) {
    if (typeof body?.name !== 'string' || typeof body?.stock !== 'number') return null;
    const name = body.name.trim();
    if (name.length === 0 || name.length > 80 || !Number.isSafeInteger(body.stock) || body.stock < 0) return null;
    return { name, stock: body.stock };
  }

  function readId(raw) {
    if (!/^[1-9]\d*$/.test(raw)) return null;
    const id = Number(raw);
    return Number.isSafeInteger(id) ? id : null;
  }

  app.get('/items', (request, response) => {
    const { q = '', offset = '0', limit = '10', sort = 'id' } = request.query;
    if (typeof q !== 'string' || q.length > 80 || typeof offset !== 'string' || typeof limit !== 'string'
      || !/^\d{1,6}$/.test(offset) || !/^\d{1,2}$/.test(limit) || Number(limit) < 1 || Number(limit) > 50
      || (sort !== 'id' && sort !== 'name')) {
      return response.status(400).json({ error: 'Filter atau halaman tidak sah' });
    }
    const term = q.toLocaleLowerCase('id');
    const filtered = [...items.values()].filter((item) => item.name.toLocaleLowerCase('id').includes(term));
    const ordered = filtered.sort((a, b) =>
      sort === 'name' ? a.name.localeCompare(b.name, 'id') || a.id - b.id : a.id - b.id,
    );
    return response.json({ items: ordered.slice(Number(offset), Number(offset) + Number(limit)), total: ordered.length });
  });

  app.get('/items/:id', (request, response) => {
    const id = readId(request.params.id);
    if (id === null) return response.status(400).json({ error: 'ID tidak sah' });
    const item = items.get(id);
    if (item === undefined) return response.status(404).json({ error: 'Barang tidak ditemukan' });
    return response.json(item);
  });

  app.post('/items', (request, response) => {
    if (!request.is('application/json')) return response.status(415).json({ error: 'Gunakan badan JSON' });
    const value = readItem(request.body);
    if (value === null) return response.status(400).json({ error: 'Barang tidak sah' });

    const item = { id: nextId, ...value };
    nextId += 1;
    items.set(item.id, item);
    return response.location('/items/' + item.id).status(201).json(item);
  });

  app.put('/items/:id', (request, response) => {
    const id = readId(request.params.id);
    if (id === null) return response.status(400).json({ error: 'ID tidak sah' });
    if (!items.has(id)) return response.status(404).json({ error: 'Barang tidak ditemukan' });
    if (!request.is('application/json')) return response.status(415).json({ error: 'Gunakan badan JSON' });
    const value = readItem(request.body);
    if (value === null) return response.status(400).json({ error: 'Barang tidak sah' });

    const item = { id, ...value };
    items.set(id, item);
    return response.json(item);
  });

  app.delete('/items/:id', (request, response) => {
    const id = readId(request.params.id);
    if (id === null) return response.status(400).json({ error: 'ID tidak sah' });
    if (!items.delete(id)) return response.status(404).json({ error: 'Barang tidak ditemukan' });
    return response.status(204).end();
  });

  app.use((request, response) => response.status(404).json({ error: 'Rute tidak ditemukan' }));
  app.use((error, request, response, next) => {
    if (response.headersSent) return next(error);
    if (error.type === 'entity.too.large') return response.status(413).json({ error: 'Badan permintaan terlalu besar' });
    if (error.type === 'entity.parse.failed') return response.status(400).json({ error: 'JSON tidak sah' });
    return response.status(500).json({ error: 'Layanan mengalami kesalahan' });
  });

  return app;
}

if (import.meta.main) {
  createCatalogApp([{ id: 1, name: 'Buku', stock: 4 }]).listen(3000, '127.0.0.1');
}
