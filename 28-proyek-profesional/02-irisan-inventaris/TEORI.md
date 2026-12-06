# 28.02 — Irisan inventaris dan transaksi

**Prasyarat** · [28.01](../01-brief-dan-penerimaan/TEORI.md), [full-stack](../../15-fullstack-engineering/00-panduan.md), [transaksi](../../14-database-engineering/03-transaksi-dan-indeks/TEORI.md).

Satu irisan vertikal melewati tampilan, batas HTTP, aturan, penyimpanan, dan bukti. [Skema](../lab/skema.sql) menjaga stok nonnegatif. [Repository](../lab/repository.mjs) memakai transaksi untuk mengubah stok dan ledger sebagai satu unit. Kunci `aktor + request ID` mencegah duplikasi efek yang sukses. Jika request memakai ID sama dengan payload berbeda, kembalikan konflik. Request yang ditolak karena stok kurang dibatalkan bersama ledger dan dapat dievaluasi ulang jika stok berubah.

## Bangun dari data awal kecil

Jalankan `npm --prefix 28-proyek-profesional/lab ci`, lalu buat basis data PostgreSQL kosong untuk latihan. Terapkan `psql "$DATABASE_URL" -v ON_ERROR_STOP=1 -f 28-proyek-profesional/lab/skema.sql` pada basis data itu. Ekspor dua token fixture berbeda dengan minimal 16 karakter yang aman untuk URL pada `AKADEMI_TOKEN_ADMIN` serta `AKADEMI_TOKEN_OPERATOR`. Jalankan `npm --prefix 28-proyek-profesional/lab start`. Buat satu barang melalui `curl -i -H "Authorization: Bearer $AKADEMI_TOKEN_ADMIN" -H 'Content-Type: application/json' --data '{"sku":"A","label":"Botol","units":1}' http://127.0.0.1:32800/api/stock`. Buka halaman loopback dan masukkan token operator. Fungsi demo mengekspos UI untuk fixture dan memakai token salinan di memori.

## Praktik terbimbing

Lacak `POST /api/movements` dari [UI](../lab/public/index.html) ke [API](../lab/api.mjs) sampai ledger. Prediksi dua request paralel sebagai tugas aplikasi dan baca hasil transaksi. Set `AKADEMI_CAPSTONE_TEST_URL` pada basis data PostgreSQL kosong yang dikhususkan untuk satu run tes, berbeda dari basis data demo. Jalankan `npm --prefix 28-proyek-profesional/lab test`. Jika runner hanya menyediakan satu koneksi, set `AKADEMI_SINGLE_DB_CONNECTION=1` dan catat bahwa request bersamaan diserialisasi pada pool. Reset dengan fixture kosong baru untuk pengulangan.

## Latihan mandiri dan debugging

Tambah tampilan admin dan endpoint audit. Tulis tes agar operator ditolak. UI mempertahankan ID ketika isi sama dan hasil belum diketahui. Perluas pemulihan dengan pencarian hasil melalui API setelah autentikasi. Periksa kemungkinan balapan. Jika stok bergerak tetapi ledger hilang, cek transaksi dan rollback. Jika data keluar untuk role yang salah, lacak actor di middleware dan otorisasi server.

## Bukti penguasaan

Jalankan `npm --prefix 28-proyek-profesional/lab test`. Catat basis data, koneksi pool, hasil denial, hasil transaksi dan regresi. Rujukan [HTTP Node](../../.internal/research/REFERENSI.md#r25), [PostgreSQL](../../.internal/research/REFERENSI.md#r31), dan [pengujian Node](../../.internal/research/REFERENSI.md#r24).

**Langkah berikutnya** · [28.03 — Operasi, pemulihan dan serah terima](../03-operasi-dan-serah-terima/TEORI.md).
