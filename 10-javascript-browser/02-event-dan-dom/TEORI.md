# 10.02 — Gunakan delegasi event pada daftar dinamis

**Prasyarat** · [10.01](../01-formulir-stok/TEORI.md) dan [class serta state](../../05-javascript-lanjutan/09-class-dan-prototipe/TEORI.md).

## Tutorial kecil — Bentuk node dari satu data

Buat `agenda-saya.html` di folder sesi. Buat `main`, judul, `ul id="agenda"` dan paragraf `aria-live`. Tambahkan script setelah semua elemen. Mulai dari satu data `{ id: "a", name: "Diskusi" }`. Gunakan `document.createElement("li")`, buat elemen `button`, isi `textContent` dengan nama, lalu gabungkan keduanya dengan `append`. Sesudah item pertama terlihat, tambah loop untuk item kedua. `textContent` memperlakukan string sebagai teks. Uji data `"<b>Latihan</b>"` dan pastikan tanda literal terlihat.

## Tutorial kecil — Taruh listener pada induk

Event klik dari tombol dapat merambat ke induknya. Pasang `addEventListener("click", ...)` pada daftar. Di callback, buat `event.target.closest("button[data-id]")` untuk mencari tombol terdekat dari asal event. `event.currentTarget` adalah elemen yang memasang listener. Jika tidak menemukan tombol, akhiri callback. Gunakan `dataset.id` untuk menghubungkan id data dengan tombol. Simpan dan tampilkan status terpilih pada `aria-pressed`.

| Aksi | Target | Listener | Hasil |
| --- | --- | --- | --- |
| Klik tombol A | Tombol A | Daftar | A berubah ke terpilih. |
| Klik teks kosong daftar | Bagian daftar | Daftar | Pilihan tetap. |
| Tekan Enter setelah Tab memilih B | Tombol B | Daftar | B berubah. |

Periksa [contoh browser](contoh.html) dan breakpoint di handler. Pada salinan, uji selector yang salah. Amati nilai `null` dan koreksi. Tambahkan item setelah listener ditetapkan, dan buktikan tombol baru ikut bekerja karena listener ada pada induk. **Mandiri** · Buat daftar tiga pilihan dengan tombol independen, status teks, dan kasus area kosong. Selesai jika keyboard dan mouse memicu perubahan sesuai id serta data string tampil sebagai teks.

`node 10-javascript-browser/02-event-dan-dom/contoh.mjs` memeriksa transisi state dari `dispatchEvent` bawaan Node. Tes fixture memakai `node --test 10-javascript-browser/02-event-dan-dom/uji.test.mjs`. Perambatan antarnode diperiksa dengan contoh browser.

**Langkah berikutnya** · [10.03 — Pertahankan state dengan storage](../03-penyimpanan/TEORI.md).

**Rujukan** · [R75](../../.internal/research/REFERENSI.md#r75), [R81](../../.internal/research/REFERENSI.md#r81).
