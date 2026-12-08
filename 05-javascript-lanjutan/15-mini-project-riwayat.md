# Mini Project — Batasi riwayat kunjungan

Operator hanya perlu membaca tiga aktivitas paling baru. Buat `mini-kunjungan-saya.mjs` dan `mini-kunjungan-saya.test.mjs` di folder modul. Dukung input kode string, termasuk kode berulang, dan batas yang ditentukan saat membentuk riwayat.

1. Tulis urutan ID `A`, `B`, `A`, `C` dan tentukan catatan mana yang masih ada ketika kapasitas 3.
2. Uji penambahan, batas, dan snapshot terpisah. Pada kapasitas 0, snapshot selalu kosong. Array dari snapshot dapat diubah pemanggil tanpa mengubah riwayat.
3. Buat dua store dan masukkan ID berbeda. Periksa setiap store melalui API publik. Tambah 100 masukan sintetis, lalu periksa bahwa panjang snapshot tetap paling banyak 3 pada store pertama.
4. Catat jumlah entri. Jika mengambil sampel heap, tulis kapan diambil dan jelaskan variasi proses yang memengaruhinya.

| Kapasitas | Kegiatan | Keluaran snapshot |
| --- | --- | --- |
| 3 | Belum ada masukan | `[]` |
| 3 | A, B, A | `['A', 'B', 'A']` |
| 3 | A, B, A, C | `['B', 'A', 'C']` |
| 0 | A, C | `[]` |
| 3 | Setelah snapshot diubah oleh pemanggil | Snapshot berikutnya tetap mengikuti isi store |

Simpan perintah `node --test 05-javascript-lanjutan/mini-kunjungan-saya.test.mjs` dan buktikan satu regresi dengan data sendiri. Pada variasi mandiri, dua kantor hanya boleh membaca riwayat masing-masing. Gunakan ID fiktif dan dua store, lalu buktikan pemisahannya.

**Langkah berikutnya** · [Final Project — Laporan kuota](16-final-project.md).
