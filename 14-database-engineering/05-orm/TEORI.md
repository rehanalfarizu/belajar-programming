# 14.05 — Bandingkan SQL dan ORM pada kontrak yang sama

**Prasyarat** · [14.04](../04-pertumbuhan-dan-pemulihan/TEORI.md), skema fixture, serta TypeScript. Pakai `DATABASE_URL` dari koneksi lab yang kamu miliki. Simpan di konfigurasi lokal yang diabaikan Git atau ekspor tanpa menuliskannya di dokumen.

## Tutorial kecil — Tetapkan SQL pembanding

Tulis kontrak “ruang dengan kapasitas minimal 4, urut menurut id”. Mulai dari SQL dengan parameter $1. Pool mempertahankan satu kumpulan koneksi yang dapat dibatasi dan digunakan ulang. Jalankan query untuk 4 dan 10, serta cek hasil dua baris dan kosong. Pisahkan angka masukan dari teks SQL. Urutan eksplisit penting untuk membandingkan hasil.

## Tutorial kecil — Peta kode dan data dengan Prisma serta Drizzle

Di contoh, [schema Prisma](schema.prisma) memetakan model `Room` ke tabel `akademi14.rooms`. Nama model aplikasi dan nama tabel dapat berbeda. Generate Prisma Client supaya deklarasi dan query berasal dari model. `@prisma/adapter-pg` memberi koneksi PostgreSQL. `findMany` mengatur `where`, `orderBy`, dan `select`. Drizzle memakai schema TypeScript dan penyusun query. Di [pembanding](bandingkan.mts), `gte` memberi syarat minimum dan `.orderBy` menjaga urutan yang sama. Atur batas pool dan tutup koneksi setelah percobaan. Jika tidak perlu abstraksi model yang besar, SQL langsung dapat lebih mudah diukur.

```sh
npm ci --prefix 14-database-engineering/05-orm
npm run generate --prefix 14-database-engineering/05-orm
npm test --prefix 14-database-engineering/05-orm
```

Buat perubahan pada skema dalam database lab yang baru. Tulis migrasi SQL kecil, uji data lama dan baru, lalu perbarui kedua model. Bandingkan strategi menggunakan migrasi SQL yang ditinjau dengan fixture dari generator. Baca SQL yang dieksekusi, bukan hanya jumlah method call. Untuk N+1, bandingkan satu query daftar dan satu query per ruang dengan JOIN atau pengambilan batch. Untuk data besar, uji paginasi dan pool dengan batas yang dinyatakan.

**Debugging** · Pada salinan, ubah pemetaan nama tabel. Bedakan error koneksi, tabel absen, dan bentuk hasil yang salah. Pulihkan dan uji dua ambang tanpa mengubah fixture. **Mandiri** · Buat filter rentang kapasitas dan satu test yang mendeteksi urutan salah. Selesai jika ketiga pendekatan memenuhi kontrak dan kamu dapat menjelaskan biaya hasil SQL, migrasi, dan pooling.

**Langkah berikutnya** · [Mini Project — Laporan penggunaan ruang](../06-mini-project.md).

**Rujukan** · [R55](../../.internal/research/REFERENSI.md#r55), [R59](../../.internal/research/REFERENSI.md#r59), [R60](../../.internal/research/REFERENSI.md#r60).
