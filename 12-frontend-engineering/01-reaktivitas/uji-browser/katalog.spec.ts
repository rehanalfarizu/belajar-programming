import { expect, test } from '@playwright/test';

test('pilihan bertahan di dua rute', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('status')).toHaveText('2 kegiatan ditemukan');
  await page.getByRole('button', { name: 'Diskusi' }).click();
  await expect(page.getByRole('button', { name: 'Diskusi' })).toHaveAttribute('aria-pressed', 'true');
  await page.getByRole('link', { name: 'Pilihan' }).click();
  await expect(page.getByRole('heading', { name: '1 kegiatan dipilih' })).toBeVisible();
});

test('kegagalan mengambil agenda memiliki status yang jelas', async ({ page }) => {
  await page.route(/activities\.json$/, (route) => route.fulfill({ status: 503, body: 'jadwal gagal dimuat' }));
  await page.goto('/');
  await expect(page.getByRole('alert')).toHaveText('Jadwal tidak tersedia.');
});
