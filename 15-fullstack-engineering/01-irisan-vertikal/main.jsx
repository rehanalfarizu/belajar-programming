import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

async function request(path, method = 'GET', body) {
  const init = body === undefined ? { method } : {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  };
  const response = await fetch(path, init);
  if (response.status === 204) return;
  const value = await response.json();
  if (!response.ok) throw new Error(value.error ?? 'Layanan mengalami gangguan');
  return value;
}

function App() {
  const [error, setError] = useState('');
  const [signedIn, setSignedIn] = useState(false);
  const [busy, setBusy] = useState(false);
  const [items, setItems] = useState([]);

  async function refresh() {
    const data = await request('/api/reservations');
    setItems(data.reservations);
  }

  useEffect(() => {
    let active = true;
    request('/api/reservations').then(
      (data) => {
        if (!active) return;
        setItems(data.reservations);
        setSignedIn(true);
      },
      () => {},
    );
    return () => { active = false; };
  }, []);

  async function perform(task) {
    setError('');
    setBusy(true);
    try {
      await task();
    } catch (failure) {
      setError(failure.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <main>
      <h1>Pemesanan ruang baca</h1>
      {error && <p role="alert">{error}</p>}
      {!signedIn ? (
        <form onSubmit={(event) => {
          event.preventDefault();
          const form = event.currentTarget;
          const fields = new FormData(form);
          void perform(async () => {
            await request('/login', 'POST', { name: fields.get('name'), password: fields.get('password') });
            form.reset();
            await refresh();
            setSignedIn(true);
          });
        }}>
          <label>Nama akun <input name="name" required /></label>
          <label>Frasa masuk <input name="password" type="password" required /></label>
          <button disabled={busy}>Masuk</button>
        </form>
      ) : (
        <>
          <form onSubmit={(event) => {
            event.preventDefault();
            const form = event.currentTarget;
            const fields = new FormData(form);
            void perform(async () => {
              await request('/api/reservations', 'POST', { title: fields.get('title'), slot: fields.get('slot') });
              form.reset();
              await refresh();
            });
          }}>
            <label>Judul <input name="title" maxLength={80} required /></label>
            <label>Slot <select name="slot"><option value="pagi">Pagi</option><option value="siang">Siang</option></select></label>
            <button disabled={busy}>Buat pemesanan</button>
          </form>
          <h2>Pemesanan saya</h2>
          {items.length === 0 ? <p role="status">Belum ada pemesanan.</p> : (
            <ul>{items.map((item) => (
              <li key={item.id}>
                {item.title} · {item.slot}
                <button type="button" disabled={busy} onClick={() => void perform(async () => {
                  await request('/api/reservations/' + item.id, 'DELETE');
                  await refresh();
                })}>Batalkan {item.title}</button>
              </li>
            ))}</ul>
          )}
          <button type="button" disabled={busy} onClick={() => void perform(async () => {
            await request('/logout', 'POST');
            setItems([]);
            setSignedIn(false);
          })}>Keluar</button>
        </>
      )}
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
