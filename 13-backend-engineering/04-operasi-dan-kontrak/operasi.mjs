import express from 'express';
import { createHmac, timingSafeEqual } from 'node:crypto';

export function createOperations({ readSummary, secret, clock = Date.now, log = () => {} }) {
  const app = express();
  let summary;
  const tasks = new Map();
  const waiting = [];
  const accepted = new Map();
  let nextId = 1;

  app.use((request, response, next) => {
    const start = clock();
    response.once('finish', () => log({ method: request.method, status: response.statusCode, durationMs: clock() - start }));
    next();
  });

  app.get('/summary', async (request, response) => {
    if (summary === undefined || summary.until <= clock()) {
      summary = { value: await readSummary(), until: clock() + 5000 };
    }
    return response.set('Cache-Control', 'private, max-age=5').json(summary.value);
  });

  app.post('/jobs', (request, response) => {
    if (waiting.length >= 4 || tasks.size >= 24) return response.status(503).json({ error: 'Antrean penuh' });
    const id = nextId++;
    const task = { id, state: 'waiting' };
    waiting.push(task);
    tasks.set(id, task);
    return response.status(202).location('/jobs/' + id).json(task);
  });

  app.get('/jobs/:id', (request, response) => {
    const task = tasks.get(Number(request.params.id));
    return task ? response.json(task) : response.status(404).json({ error: 'Pekerjaan tidak ditemukan' });
  });

  app.post('/notes', express.raw({ type: 'text/plain', limit: '1kb' }), (request, response) => {
    if (!Buffer.isBuffer(request.body)) return response.status(415).json({ error: 'Gunakan text/plain' });
    const text = new TextDecoder('utf-8', { fatal: true });
    try {
      const note = text.decode(request.body);
      if (note.trim().length === 0) return response.status(400).json({ error: 'Catatan kosong' });
      return response.status(201).json({ bytes: request.body.length });
    } catch {
      return response.status(400).json({ error: 'Catatan harus UTF-8' });
    }
  });

  app.post('/events', express.raw({ type: 'application/json', limit: '4kb' }), (request, response) => {
    const signature = request.get('X-Lab-Signature') ?? '';
    if (!Buffer.isBuffer(request.body) || !/^[a-f0-9]{64}$/.test(signature)) {
      return response.status(401).json({ error: 'Tanda tangan diperlukan' });
    }
    const expected = createHmac('sha256', secret).update(request.body).digest();
    if (!timingSafeEqual(expected, Buffer.from(signature, 'hex'))) {
      return response.status(401).json({ error: 'Tanda tangan tidak sah' });
    }
    let event;
    try {
      event = JSON.parse(request.body);
    } catch {
      return response.status(400).json({ error: 'Bentuk event tidak sah' });
    }
    const now = clock();
    if (typeof event?.id !== 'string' || !/^[a-z0-9-]{1,40}$/.test(event.id)
      || !Number.isSafeInteger(event.at) || Math.abs(event.at - now) > 300_000) {
      return response.status(400).json({ error: 'Bentuk atau waktu event tidak sah' });
    }
    for (const [id, expires] of accepted) {
      if (expires < now) accepted.delete(id);
    }
    if (accepted.has(event.id)) return response.json({ accepted: true, repeated: true });
    if (accepted.size >= 100) return response.status(503).json({ error: 'Penyimpanan event penuh' });
    accepted.set(event.id, event.at + 300_000);
    return response.status(202).json({ accepted: true, repeated: false });
  });

  app.use((error, request, response, next) => {
    if (response.headersSent) return next(error);
    if (error.type === 'entity.too.large') return response.status(413).json({ error: 'Badan terlalu besar' });
    return response.status(500).json({ error: 'Gangguan layanan' });
  });

  function processNext() {
    const task = waiting.shift();
    if (task === undefined) return false;
    task.state = 'done';
    return true;
  }

  return { app, processNext };
}
