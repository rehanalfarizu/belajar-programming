import express from 'express';

export function createDebugApp() {
  const app = express();

  app.use((request, response) => {
    response.status(404).json({ error: 'Rute tidak ditemukan' });
  });

  app.get('/status', (request, response) => {
    response.status(200).json({ status: 'siap' });
  });

  return app;
}

if (import.meta.main) {
  createDebugApp().listen(3000, '127.0.0.1', () => {
    console.log('Lab debugging berjalan pada http://127.0.0.1:3000');
  });
}
