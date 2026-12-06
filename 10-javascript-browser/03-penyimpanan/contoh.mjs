function readSelection(storage, key) {
  try {
    const value = JSON.parse(storage.getItem(key));
    return typeof value === 'string' ? value : '';
  } catch {
    return '';
  }
}

const records = new Map();
const storage = {
  getItem(key) {
    return records.get(key) ?? null;
  },
  setItem(key, value) {
    records.set(key, String(value));
  },
};

const key = 'agenda.selection.v1';
console.log(`Awal: ${readSelection(storage, key) || 'kosong'}`);
storage.setItem(key, JSON.stringify('A'));
console.log(`Simpan: ${readSelection(storage, key)}`);
storage.setItem(key, '{');
console.log(`Rusak: ${readSelection(storage, key) || 'kosong'}`);
