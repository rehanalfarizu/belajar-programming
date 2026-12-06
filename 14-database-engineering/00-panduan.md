# Modul 14 — Database engineering dengan PostgreSQL

Prasyaratnya [Final Project Backend](../13-backend-engineering/07-final-project.md). Gunakan PostgreSQL lokal dan dua database latihan kosong. Periksa `psql --version`. Pada instalasi PostgreSQL 18 yang memasang binary di macOS, kamu dapat memakai `export PATH="/Library/PostgreSQL/18/bin:$PATH"` pada terminal latihan. Gunakan server yang kamu kelola. Simpan kata sandi dalam pengelola kredensial atau koneksi shell milikmu dan gunakan data fiktif.

1. [Tabel, CRUD, dan integritas](01-sql-dan-integritas/TEORI.md).
2. [Relasi, agregasi, dan bentuk model](02-relasi-dan-query/TEORI.md).
3. [Transaksi, index, dan rencana query](03-transaksi-dan-indeks/TEORI.md).
4. [Pertumbuhan, lifecycle, dan pemulihan](04-pertumbuhan-dan-pemulihan/TEORI.md).
5. [ORM](05-orm/TEORI.md), [Mini Project](06-mini-project.md) dan [Final Project](07-final-project.md).

Jalankan SQL bernomor sesuai instruksi. `skema.sql` membuat satu skema pada database lab. Praktik CRUD, analisis, dan retensi tertentu memakai transaksi yang dibatalkan agar data fixture tetap tersedia. Berkas hasil karya pelajar berada di folder kerja baru. Ukur hasil query, integritas dan bukti pemulihan secara eksplisit. Hindari memuat data aplikasi atau akun nyata.

**Langkah berikutnya** · [14.01 — Bentuk tabel dan uji integritas](01-sql-dan-integritas/TEORI.md).
