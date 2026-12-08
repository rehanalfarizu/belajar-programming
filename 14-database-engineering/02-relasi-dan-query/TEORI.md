# 14.02 — Gabungkan tabel dan ringkas data

**Prasyarat** · [14.01](../01-sql-dan-integritas/TEORI.md) dan data fixture yang sudah dimuat.

## Model mental — Kardinalitas dan pengulangan pengetahuan

Sebelum menulis JOIN, sebutkan arti satu baris keluaran. Pada JOIN ruang dan pemesanan, satu ruang dapat muncul berulang karena hasil berisi satu baris per pasang. Untuk laporan per ruang, lakukan agregasi setelah memastikan relasi yang dibutuhkan. Jika menggabungkan pemesanan dengan tabel peserta, jumlah kursi dapat terhitung ulang saat satu pemesanan punya banyak peserta. Agregasikan lebih dahulu pada tingkat yang benar dan cek satu contoh dengan dua peserta.

Normalisasi menempatkan fakta pada pemiliknya supaya update tidak perlu menyentuh beberapa salinan. Nama ruang ditetapkan oleh rekaman ruang. Denormalisasi boleh menyimpan nilai turunan ketika beban baca dan toleransi keterlambatan sudah terukur. Catat siapa memperbarui nilai turunan dan bagaimana membetulkan selisih. Bandingkan JOIN, CTE, dan hasil ringkas pada dataset yang sama serta uji ruang yang tidak punya pesanan.

## Tutorial kecil — Modelkan hubungan sebelum JOIN

Gambar ERD dengan `rooms` dan `bookings`. Sebuah ruang dapat punya banyak pemesanan. Tiap pemesanan merujuk ke satu ruang. Nama ruang tetap di tabel ruang agar perubahan nama dilakukan sekali. Jika pengguna dapat hadir di banyak pemesanan dan tiap pemesanan punya banyak pengguna, tambahkan tabel penghubung dengan dua foreign key dan pasangan unik.

Tulis `SELECT r.name, b.seats FROM ...` menggunakan alias, `INNER JOIN`, dan syarat `b.room_id = r.id`. Prediksi jumlah baris berdasarkan pemesanan. Ubah menjadi `LEFT JOIN` dan amati ruang yang tidak mempunyai pasangan. Kolom pemesanan pada ruang itu bernilai `NULL`. Perluas query dengan `COUNT(b.id)`, `SUM(b.seats)`, dan `GROUP BY r.id, r.name`. `COUNT(*)` dapat menghitung satu baris dari ruang kosong sesudah left join. `COUNT(b.id)` tidak menghitung `NULL`.

## Tutorial kecil — Tulis pertanyaan dengan bentuk yang sama

Buat query `NOT EXISTS` untuk ruang yang tidak mempunyai pemesanan. Bandingkan dengan hasil agregat nol. Lihat CTE `WITH by_date AS (...)` untuk menyusun perhitungan per hari sebelum window `SUM(...) OVER (ORDER BY day)` membuat akumulasi. Jalankan pembanding:

```sh
psql -X -v ON_ERROR_STOP=1 -f 14-database-engineering/02-relasi-dan-query/query.sql
```

Pada fixture, Baca A dan B sama-sama memiliki 3 kursi dipesan. Baca C memiliki nol. Akumulasi 2 kursi pada 3 Desember dan 6 kursi pada 4 Desember. Ukur bagaimana JOIN tanpa kondisi meningkatkan jumlah baris dan menghasilkan agregat yang menyimpang pada salinan query.

**Mandiri** · Tulis agregasi per hari dan ruang dengan syarat minimal satu pemesanan serta query untuk ruang kosong. Uji baris kehilangan pasangan dan pemesanan ganda pada fixture lain. Jelaskan dua kolom yang sebaiknya tetap di tabel masing-masing. Selesai jika kamu bisa menangkap perbedaan kardinalitas, `GROUP BY`, dan nilai nol yang relevan untuk kontrak pengguna.

**Langkah berikutnya** · [14.03 — Jaga perubahan dengan transaksi dan indeks](../03-transaksi-dan-indeks/TEORI.md).

**Rujukan** · [R55](../../.internal/research/REFERENSI.md#r55).
