# 15.01 — Telusuri satu pemesanan lintas layer

**Prasyarat** · [PostgreSQL dan Final Project Modul 14](../../14-database-engineering/07-final-project.md), [React](../../12-frontend-engineering/01-reaktivitas/TEORI.md), dan [sesi HTTP](../../13-backend-engineering/03-sesi-dan-izin/TEORI.md).

## Model mental — Ikuti kepemilikan data lintas layer

Browser memegang field yang sedang diisi, status tampilan, dan representasi data yang berasal dari layanan. API memutuskan bentuk request serta otorisasinya. Repository mengeksekusi pembaruan yang sudah dibatasi. Basis data menjaga aturan unik ketika permintaan tiba bersamaan. Gunakan ID permintaan sintetis untuk mengikuti setiap tahap. Pada respons 201, periksa ID baru dan state yang dibaca kembali. Pada 409, periksa satu baris yang benar-benar tersimpan. Jika mendapatkan 400, lakukan pembacaan ulang untuk memastikan list tetap.

Buat satu matriks dari kebutuhan sampai tes. Perhatikan apakah UI menampilkan data lama saat permintaan baru gagal. Tetapkan aturan dan buktikan pada browser. Rancang kondisi ketika server sudah berhasil menyimpan, tetapi browser kehilangan respons. Tentukan cara membaca sumber kebenaran dan menghindari efek ganda. [Studi SDLC](../../16-software-engineering/01-kebutuhan/SDLC.md) melacak kriteria ini sampai operasi.

## Tutorial kecil — Wujudkan data sampai ke layar

Tulis kebutuhan “pemilik membuat satu pemesanan untuk setiap slot”. Gambar urutan pengguna → form → HTTP → handler → repository → database → HTTP → UI. Tentukan kontrak JSON POST dengan `title` dan `slot` bernilai `pagi` atau `siang`. Identitas berasal dari sesi. Query disiapkan dengan placeholder `$1`, `$2`, `$3` dan array nilai terpisah. Database menegakkan pasangan `(owner, slot)` yang unik.

Pada salinan lab susun langkah berikut.

1. Jalankan skema pada database latihan kosong. Ketik query `INSERT` dengan `RETURNING` dan uji dulu melalui terminal lab.
2. Buat repository `add` yang menerima nama pemilik dari server dan detail yang sudah tervalidasi. Tambahkan handler POST. Gunakan 201 saat berhasil, 400 untuk data invalid, dan 409 ketika database menolak slot ganda. Cek payload mentah dan payload yang dirapikan.
3. Di form React baca `FormData`, buat JSON, dan tampilkan status ketika proses gagal. Setelah sukses, ambil daftar pemilik saat ini. Untuk DELETE, prediksi 204 tanpa badan dan perbarui daftar dari respons server.

Setelah menulis satu alur, bandingkan dengan [repository](repository.mjs), [handler](aplikasi.mjs), dan [UI](main.jsx).

```sh
psql -X -v ON_ERROR_STOP=1 -f 15-fullstack-engineering/01-irisan-vertikal/skema.sql
npm ci --prefix 15-fullstack-engineering/01-irisan-vertikal
npm run build --prefix 15-fullstack-engineering/01-irisan-vertikal
npm start --prefix 15-fullstack-engineering/01-irisan-vertikal
```

Sebelum start, siapkan `DATABASE_URL` untuk database lab yang sama dan `AKADEMI_BOOKING_PASSWORD` sebagai frasa akun fixture. Jangan simpan dalam source. Gunakan akun `pelajar-lab` di localhost port 3015. Pasangkan input 4 tes: pemesanan sah, slot ganda, judul berisi spasi saja, dan halaman setelah dibuka ulang. **Mandiri** · Buat kasus pendaftaran kelas tanpa memperluas fitur login. Selesai jika kamu dapat menjelaskan urutan layer dan bukti konsistensi. Jalankan `npm test --prefix 15-fullstack-engineering/01-irisan-vertikal` pada database fixture kosong.

**Langkah berikutnya** · [15.02 — Uji kontrak dan izin dari ujung ke ujung](../02-kontrak-dan-integrasi/TEORI.md).

**Rujukan** · [R30](../../.internal/research/REFERENSI.md#r30), [R55](../../.internal/research/REFERENSI.md#r55), [R29](../../.internal/research/REFERENSI.md#r29).
