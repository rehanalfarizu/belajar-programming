import express from 'express';

export function createExpressApp() {
  const app = express();
  app.enable('case sensitive routing');
  app.enable('strict routing');

  app.get('/status', (request, response) => {
    response.status(200).json({ status: 'siap' });
  });

  app.all('/status', (request, response) => {
    response.set('Allow', 'GET, HEAD').status(405).json({ error: 'Metode tidak didukung' });
  });

  app.use((request, response) => {
    response.status(404).json({ error: 'Rute tidak ditemukan' });
  });

  return app;
}

if (import.meta.main) {
  createExpressApp().listen(3000, '127.0.0.1', () => {
    console.log('Express berjalan pada http://127.0.0.1:3000');
  });
}
