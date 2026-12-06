import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, expect, test, vi } from 'vitest';
import { AgendaApp } from './aplikasi';

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  window.history.replaceState(null, '', '/');
});

test('pilihan dapat dibaca lintas rute', async () => {
  vi.stubGlobal('fetch', vi.fn(async () => Response.json([
    { id: 'e2e-a', name: 'Diskusi' },
    { id: 'e2e-b', name: 'Lokakarya' },
  ])));
  const user = userEvent.setup();
  render(<AgendaApp />);
  const action = await screen.findByRole('button', { name: 'Diskusi' });
  await user.click(action);
  expect(action.getAttribute('aria-pressed')).toBe('true');
  await user.click(screen.getByRole('link', { name: 'Pilihan' }));
  expect(screen.getByRole('heading', { name: '1 kegiatan dipilih' })).toBeDefined();
});

test('status gagal Fetch dilaporkan pada antarmuka', async () => {
  vi.stubGlobal('fetch', vi.fn(async () => new Response(null, { status: 503 })));
  render(<AgendaApp />);
  expect((await screen.findByRole('alert')).textContent).toBe('Jadwal tidak tersedia.');
});
