import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, expect, test, vi } from 'vitest';
import { Catalog } from './katalog';

afterEach(cleanup);

test('menyaring daftar dan mengembalikan fokus', async () => {
  const user = userEvent.setup();
  render(<Catalog items={[{ id: 'a', name: 'Diskusi' }, { id: 'b', name: 'Lokakarya' }]} selected={[]} toggle={() => {}} />);
  const search = screen.getByRole('textbox', { name: 'Cari kegiatan' });
  await user.type(search, 'diskusi');
  expect(screen.getByRole('status').textContent).toBe('1 kegiatan ditemukan');
  expect(screen.queryByRole('button', { name: 'Lokakarya' })).toBeNull();
  await user.click(screen.getByRole('button', { name: 'Bersihkan' }));
  expect(document.activeElement).toBe(search);
  expect(screen.getByRole('status').textContent).toBe('2 kegiatan ditemukan');
});

test('meneruskan id dan menunjukkan pilihan', async () => {
  const user = userEvent.setup();
  const toggle = vi.fn();
  render(<Catalog items={[{ id: 'a', name: 'Diskusi' }]} selected={['a']} toggle={toggle} />);
  const action = screen.getByRole('button', { name: 'Diskusi' });
  expect(action.getAttribute('aria-pressed')).toBe('true');
  await user.click(action);
  expect(toggle).toHaveBeenCalledOnce();
  expect(toggle).toHaveBeenCalledWith('a');
});
