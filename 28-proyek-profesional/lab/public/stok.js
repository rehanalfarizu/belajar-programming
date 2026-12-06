const form = document.querySelector('#movement');
const status = document.querySelector('#status');
const list = document.querySelector('#items');
let pendingMovement;

function auth() {
  const token = new FormData(form).get('token');
  return { Authorization: 'Bearer ' + token };
}

async function refresh() {
  const response = await fetch('/api/stock', { headers: auth() });
  if (!response.ok) throw new Error('Gagal memuat stok.');
  const items = await response.json();
  list.replaceChildren(...items.map(({ sku, label, units }) => {
    const line = document.createElement('li');
    line.textContent = `${sku} · ${label} · ${units}`;
    return line;
  }));
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const sku = data.get('sku');
  const delta = Number(data.get('delta'));
  if (pendingMovement?.sku !== sku || pendingMovement?.delta !== delta) {
    pendingMovement = { id: crypto.randomUUID(), sku, delta };
  }
  const button = form.querySelector('button[type=submit]');
  button.disabled = true;
  try {
    const response = await fetch('/api/movements', {
      method: 'POST',
      headers: { ...auth(), 'Content-Type': 'application/json' },
      body: JSON.stringify(pendingMovement),
    });
    if (response.status < 500) pendingMovement = undefined;
    if (!response.ok) {
      status.textContent = `Pencatatan ditolak (${response.status}).`;
      return;
    }
    status.textContent = 'Pergerakan berhasil dicatat.';
    try {
      await refresh();
    } catch {
      status.textContent = 'Pergerakan tercatat. Muat ulang stok untuk melihat hasil.';
    }
  } catch {
    status.textContent = 'Status pencatatan belum diketahui. Kirim ulang data yang sama untuk memakai ID yang sama.';
  } finally {
    button.disabled = false;
  }
});

document.querySelector('#refresh').addEventListener('click', async () => {
  try {
    await refresh();
    status.textContent = 'Daftar stok dimuat.';
  } catch {
    status.textContent = 'Gagal memuat stok.';
  }
});
