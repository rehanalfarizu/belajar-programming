# 14.01 — Bentuk tabel dan uji integritas

**Prasyarat** · [Final Project Backend](../../13-backend-engineering/07-final-project.md) dan satu database PostgreSQL latihan kosong. Atur `PGHOST`, `PGPORT`, `PGUSER`, dan `PGDATABASE` untuk target lab. Periksa target dengan `psql -X -c 'SELECT current_database(), current_user;'` sebelum menulis skema.

## Model mental — Bahasa SQL, server, dan bentuk data

SQL menyatakan perubahan atau hasil yang diinginkan. PostgreSQL adalah server yang menyimpan data, mengurai statement, memilih rencana untuk query, dan menjalankannya. `psql` adalah klien terminal yang mengirim statement serta menampilkan hasil. Bedakan error tidak bisa menyambung dari error statement setelah tersambung. Gunakan satu database latihan, lalu baca skema dan peran pengguna aktif sebelum mengubah data.

Kolom punya tipe. Baris mewakili satu kasus nyata. Primary key memilih identitas unik, foreign key menjaga referensi, dan constraint membatasi nilai yang sah. SQL bisa mengevaluasi kondisi menjadi true, false, atau unknown karena `NULL`. Untuk mencari nilai absen, pakai `IS NULL` dan bandingkan dengan `= NULL` pada percobaan baca. Jika kolom wajib diisi, gunakan `NOT NULL` selain batas numerik yang dibutuhkan. Gambar contoh ruang nol yang sah serta nilai kapasitas hilang yang ditolak.

## Tutorial kecil — Ubah daftar menjadi tabel berkunci

Operator perlu mencatat ruang dan kapasitas. Tabel menyimpan baris dengan kolom bertipe. `PRIMARY KEY` mengidentifikasi baris. `UNIQUE` menolak pengulangan nama, `NOT NULL` mewajibkan data, dan `CHECK (capacity >= 0)` menjaga angka. Kunci asing pada pemesanan merujuk ke ruang yang ada. Baca [skema](skema.sql) dan buat prediksi sebelum menjalankan.

```sh
psql -X -v ON_ERROR_STOP=1 -f 14-database-engineering/01-sql-dan-integritas/skema.sql
psql -X -v ON_ERROR_STOP=1 -f 14-database-engineering/01-sql-dan-integritas/crud.sql
```

Ketik `SELECT name, capacity FROM akademi14.rooms ORDER BY id;`, lalu tambah `WHERE capacity >= 4` sebelum `ORDER BY`. Tanda titik memisahkan skema dari nama tabel. `FROM` menyebut sumber, `WHERE` menyaring baris, dan `ORDER BY` menentukan urutan. Dengan filter itu hasilnya dua ruang. Pada file CRUD, tugas menyisipkan `Rapat D`, menambah dua kursi, membaca total urutan, lalu menghapus satu record dengan predikat eksplisit. `RETURNING` memperlihatkan baris yang berubah. `ROLLBACK` membatalkan perubahan data, meskipun nomor berikut sequence tidak perlu kembali seperti semula.

**Debugging** · Pada salinan dalam transaksi lab, coba memasukkan kapasitas negatif, nama berulang, dan pemesanan yang merujuk ke ID yang tidak ada. Baca nama constraint, akhiri transaksi dengan `ROLLBACK`, dan uji data sah. Periksa predikat dengan SELECT yang setara sebelum `UPDATE` atau `DELETE`.

**Mandiri** · Buat skema persewaan fiktif dengan kolom lengkap dan dua invariant yang diuji. Tambahkan dan perbarui satu baris dalam transaksi latihan. Selesai jika kamu bisa menunjukkan hasil sah dan gejala constraint pada tiga kesalahan, sambil membedakan peran DB dan validasi API.

**Langkah berikutnya** · [14.02 — Gabungkan tabel dan ringkas data](../02-relasi-dan-query/TEORI.md).

**Rujukan** · [R55](../../.internal/research/REFERENSI.md#r55).
