import { createSessionApp } from '../../13-backend-engineering/03-sesi-dan-izin/sesi.mjs';

export function createBookingApp({ repository, accounts, secureCookies = false, serveFrontend }) {
  return createSessionApp(accounts, {
    secureCookies,
    attachRoutes(app, requireSession) {
      app.get('/api/reservations', requireSession, async (request, response) => {
        const reservations = await repository.list(request.account.name);
        return response.json({ reservations });
      });

      app.post('/api/reservations', requireSession, async (request, response) => {
        if (!request.is('application/json')) return response.status(415).json({ error: 'Gunakan JSON' });
        const title = typeof request.body?.title === 'string' ? request.body.title.trim() : '';
        const slot = request.body?.slot;
        if (title.length === 0 || title.length > 80 || !['pagi', 'siang'].includes(slot)) {
          return response.status(400).json({ error: 'Masukkan judul dan slot yang sah' });
        }
        try {
          const saved = await repository.add(request.account.name, { title, slot });
          return response.status(201).json(saved);
        } catch (error) {
          if (error.code !== '23505') throw error;
          return response.status(409).json({ error: 'Slot sudah dipesan' });
        }
      });

      app.delete('/api/reservations/:id', requireSession, async (request, response) => {
        const id = request.params.id;
        if (!/^[1-9]\d{0,17}$/.test(id)) return response.status(400).json({ error: 'ID tidak sah' });
        const removed = await repository.remove(request.account.name, id);
        if (!removed) return response.status(404).json({ error: 'Pemesanan tidak ditemukan' });
        return response.status(204).end();
      });

      if (serveFrontend) app.use(serveFrontend);
    },
  });
}
