import assert from 'node:assert/strict';
import { test } from 'node:test';

const fixture = [{ id: 'A', stock: 0 }, { id: 'B', stock: 3 }];

function fromList(rows) {
  return {
    read(id) {
      return rows.find(row => row.id === id) ?? null;
    },
  };
}

function fromIndex(rows) {
  const index = new Map(rows.map(row => [row.id, row]));
  return {
    read(id) {
      return index.get(id) ?? null;
    },
  };
}

function describeStock(source, id) {
  const record = source.read(id);
  if (record === null) return 'Barang tidak ditemukan.';
  return id + ' · ' + record.stock;
}

function checkContract(source) {
  assert.equal(describeStock(source, 'A'), 'A · 0');
  assert.equal(describeStock(source, 'B'), 'B · 3');
  assert.equal(describeStock(source, 'C'), 'Barang tidak ditemukan.');
}

test('penyimpanan daftar memenuhi kontrak pemanggil', () => {
  checkContract(fromList(fixture));
});

test('penyimpanan indeks dapat menggantikan daftar', () => {
  checkContract(fromIndex(fixture));
});

test('kontrol diagnosis menangkap pengganti yang menyembunyikan stok nol', () => {
  const index = fromIndex(fixture);
  const hidesEmpty = {
    read(id) {
      const record = index.read(id);
      return record?.stock ? record : null;
    },
  };
  assert.throws(() => checkContract(hidesEmpty), { name: 'AssertionError' });
});
