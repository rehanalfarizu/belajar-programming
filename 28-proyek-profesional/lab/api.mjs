import { fileURLToPath } from 'node:url';
import express from 'express';

const asset = (name) => fileURLToPath(new URL(`public/${name}`, import.meta.url));
const skuPattern = /^[A-Z0-9-]{1,20}$/;
const uuidPattern = /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;

function itemInput(body) {
  const { sku, label, units } = body ?? {};
  const text = typeof label === 'string' ? label.trim() : '';
  if (typeof sku !== 'string' || !skuPattern.test(sku) || !text || text.length > 80
      || !Number.isInteger(units) || units < 0 || units > 1_000_000) return null;
  return { sku, label: text, units };
}

function movementInput(body) {
  const { sku, id, delta } = body ?? {};
  if (typeof sku !== 'string' || !skuPattern.test(sku) || typeof id !== 'string' || !uuidPattern.test(id)
    || !Number.isInteger(delta) || delta === 0 || Math.abs(delta) > 1_000_000) return null;
  return { sku, id, delta };
}

export function createInventoryApi({ repository, tokens }) {
  const app = express();
  app.disable('x-powered-by');
  app.get('/', (_req, res) => res.sendFile(asset('index.html')));
  app.get('/stok.js', (_req, res) => res.sendFile(asset('stok.js')));
  app.get('/health', (_req, res) => res.json({ status: 'live' }));
  app.use('/api', (req, res, next) => {
    const key = req.get('authorization')?.match(/^Bearer ([^\s]+)$/i)?.[1];
    const actor = tokens.get(key);
    if (!actor) return res.set('WWW-Authenticate', 'Bearer').status(401).json({ code: 'authentication_required' });
    req.actor = actor;
    res.set('Cache-Control', 'no-store');
    next();
  });
  app.use('/api', express.json({ limit: '4kb' }));
  app.get('/api/stock', async (_req, res) => res.json(await repository.list()));
  app.post('/api/stock', async (req, res) => {
    if (req.actor.role !== 'admin') return res.status(403).json({ code: 'forbidden' });
    const input = itemInput(req.body);
    if (!input) return res.status(422).json({ code: 'invalid_item' });
    if (!await repository.create(input)) return res.status(409).json({ code: 'duplicate_sku' });
    return res.status(201).json(input);
  });
  app.post('/api/movements', async (req, res) => {
    if (!['operator', 'admin'].includes(req.actor.role)) return res.status(403).json({ code: 'forbidden' });
    const input = movementInput(req.body);
    if (!input) return res.status(422).json({ code: 'invalid_movement' });
    const result = await repository.move({ ...input, actor: req.actor.id });
    if (result.kind === 'recorded') return res.status(201).json(result);
    if (result.kind === 'replayed') return res.status(200).json(result);
    return res.status(result.kind === 'not-found' ? 404 : 409).json({ code: result.kind });
  });
  app.use((_req, res) => res.status(404).json({ code: 'not_found' }));
  app.use((error, _req, res, _next) => {
    if (error.type === 'entity.too.large') return res.status(413).json({ code: 'body_limit' });
    if (error.type === 'entity.parse.failed') return res.status(400).json({ code: 'invalid_json' });
    return res.status(500).json({ code: 'server_error' });
  });
  return app;
}
