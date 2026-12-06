import { once } from 'node:events';
import { expect, test } from '@playwright/test';
import { createInventoryApi } from '../api.mjs';

test('operator dapat memakai keyboard, bergerak satu unit dan melihat validasi', async ({ page }) => {
  let units = 1;
  const tokens = new Map([['operator-fixture', { id: 'operator', role: 'operator' }]]);
  const repository = {
    list: async () => [{ sku: 'A', label: 'Botol', units }],
    move: async ({ delta }) => {
      units += delta;
      return { kind: 'recorded', units };
    },
  };
  const server = createInventoryApi({ tokens, repository }).listen(0, '127.0.0.1');
  await once(server, 'listening');
  try {
    await page.goto(`http://127.0.0.1:${server.address().port}`);
    await page.keyboard.press('Tab');
    const token = page.getByLabel('Token operator');
    await expect(token).toBeFocused();
    await token.fill('operator-fixture');
    await page.getByLabel('SKU').fill('A');
    const delta = page.getByLabel('Perubahan unit');
    await delta.fill('-1');
    await page.getByRole('button', { name: 'Catat pergerakan' }).click();
    await expect(page.getByRole('status')).toHaveText('Pergerakan berhasil dicatat.');
    await expect(page.getByRole('listitem')).toHaveText('A · Botol · 0');

    await delta.fill('0');
    await page.getByRole('button', { name: 'Catat pergerakan' }).click();
    await expect(page.getByRole('status')).toHaveText('Pencatatan ditolak (422).');
    expect(units).toBe(0);
  } finally {
    server.closeAllConnections();
    await new Promise((resolve) => server.close(resolve));
  }
});
