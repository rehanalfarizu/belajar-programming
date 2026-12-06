import { randomBytes, scrypt, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';
import express from 'express';

const derive = promisify(scrypt);
const sessionLengthMs = 15 * 60 * 1000;

export async function makeUser(name, password, role) {
  const salt = randomBytes(16);
  const digest = await derive(password, salt, 32);
  return { name, role, salt, digest };
}

function getSessionId(cookie) {
  for (const part of (cookie ?? '').split(';')) {
    const token = part.trim();
    if (/^agenda_session=[a-f0-9]{64}$/.test(token)) return token.slice('agenda_session='.length);
  }
  return null;
}

export async function createSessionApp(users, {
  clock = Date.now,
  secureCookies = false,
  attachRoutes = () => {},
} = {}) {
  const app = express();
  const accounts = new Map(users.map((user) => [user.name, user]));
  const sessions = new Map();
  const attempts = new Map();
  const dummy = await makeUser('dummy', randomBytes(24).toString('hex'), 'viewer');
  const cookie = { httpOnly: true, sameSite: 'strict', path: '/', secure: secureCookies };

  app.use(express.json({ limit: '2kb' }));
  app.use((request, response, next) => {
    response.set('Cache-Control', 'no-store');
    next();
  });

  app.post('/login', async (request, response) => {
    if (!request.is('application/json')) return response.status(415).json({ error: 'Gunakan badan JSON' });
    const now = clock();
    for (const [ip, entry] of attempts) {
      if (entry.until <= now) attempts.delete(ip);
    }
    const ip = request.ip;
    const count = attempts.get(ip) ?? { calls: 0, until: now + 60_000 };
    if (count.calls >= 5) {
      return response.set('Retry-After', String(Math.ceil((count.until - now) / 1000)))
        .status(429).json({ error: 'Coba lagi nanti' });
    }
    attempts.set(ip, { calls: count.calls + 1, until: count.until });

    const { name, password } = request.body ?? {};
    if (typeof name !== 'string' || typeof password !== 'string' || name.length > 80 || password.length > 128) {
      return response.status(400).json({ error: 'Masukan tidak sah' });
    }
    const account = accounts.get(name);
    const profile = account ?? dummy;
    const digest = await derive(password, profile.salt, 32);
    if (!timingSafeEqual(profile.digest, digest) || account === undefined) {
      return response.status(401).json({ error: 'Kredensial tidak sesuai' });
    }

    for (const [key, session] of sessions) {
      if (session.until <= now) sessions.delete(key);
    }
    const old = getSessionId(request.headers.cookie);
    if (old !== null) sessions.delete(old);
    const token = randomBytes(32).toString('hex');
    sessions.set(token, { name: account.name, until: now + sessionLengthMs });
    return response.cookie('agenda_session', token, { ...cookie, maxAge: sessionLengthMs })
      .json({ name: account.name });
  });

  function requireSession(request, response, next) {
    const token = getSessionId(request.headers.cookie);
    const session = token === null ? undefined : sessions.get(token);
    if (session === undefined || session.until <= clock()) {
      if (token !== null) sessions.delete(token);
      return response.status(401).json({ error: 'Sesi diperlukan' });
    }
    request.account = accounts.get(session.name);
    return next();
  }

  app.get('/profil', requireSession, (request, response) => response.json({ name: request.account.name }));
  app.get('/admin/agenda', requireSession, (request, response) => {
    if (request.account.role !== 'admin') return response.status(403).json({ error: 'Izin tidak tersedia' });
    return response.json({ count: 2 });
  });

  app.post('/logout', requireSession, (request, response) => {
    sessions.delete(getSessionId(request.headers.cookie));
    return response.clearCookie('agenda_session', cookie).status(204).end();
  });

  attachRoutes(app, requireSession);

  app.use((error, request, response, next) => {
    if (response.headersSent) return next(error);
    if (error.type === 'entity.too.large') return response.status(413).json({ error: 'Badan terlalu besar' });
    if (error.type === 'entity.parse.failed') return response.status(400).json({ error: 'JSON tidak sah' });
    return response.status(500).json({ error: 'Gangguan layanan' });
  });

  return app;
}
