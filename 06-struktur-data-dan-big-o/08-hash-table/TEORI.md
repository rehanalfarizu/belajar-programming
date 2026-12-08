# 06.08 — Tangani tabrakan pada hash table

**Tujuan** · Hitung bucket, temukan tabrakan, dan pertahankan data ketika dua kunci masuk ke bucket yang sama.

**Prasyarat** · [06.07 — Linked list](../07-linked-list/TEORI.md) dan [06.02 — Map dan Set](../02-map-dan-set/TEORI.md).

[Contoh](contoh.mjs) · [Latihan](latihan.mjs) · [Debugging](debug.mjs) · [Tes](uji.test.mjs)

## Pahami dan telusuri

Hash table memilih lokasi pencarian dari kunci. Pada model sederhana ini, kunci bilangan bulat nonnegatif dipetakan ke salah satu dari tiga bucket melalui sisa bagi, `key % 3`. Bucket adalah wadah kecil di dalam tabel. Array `[[], [], []]` membuat tiga wadah terpisah. `buckets[key % 3].push({ key, value })` memilih wadah lalu menambah pasangan kunci dan nilai. Bentuk `{ key, value }` menyingkat penulisan nama properti dan nilai variabel yang sama.

Tabrakan terjadi bila beberapa kunci masuk ke bucket yang sama. Periksa kunci asli saat membaca. `find` menguji setiap entri sampai fungsi pembanding memberi hasil benar dan menghasilkan `undefined` bila absen. Dalam `entry?.value`, `?.` menghentikan pembacaan dengan `undefined` jika entri absen.

Jika distribusi kunci tersebar dan rasio isi terhadap banyak bucket terkendali, panjang rantai rata-rata kecil dalam model ini. Semua kunci dapat menumpuk pada satu bucket. Pada kasus itu pencarian memeriksa hingga `n` entri. Tabel praktis dapat menambah kapasitas dan memetakan ulang kunci. JavaScript menyediakan `Map` ketika aplikasi membutuhkan API pemetaan yang sudah tersedia. Model latihan menunjukkan mekanisme bucket.

| Kunci | Sisa bagi 3 | Isi bucket sesudah ditulis |
| --- | --- | --- |
| 1 | 1 | 1 |
| 4 | 1 | 1, 4 |
| 2 | 2 | 2 |

Prediksi bucket untuk 7, jumlah entri yang diperiksa sebelum menemukan 4, dan hasil mencari kunci 7 sebelum disisipkan.

```sh
node 06-struktur-data-dan-big-o/08-hash-table/contoh.mjs
```

Contoh mencetak `A B C`. Coba tambahkan 7 ke salinan. Pastikan 1 dan 4 masih bisa dibaca.

## Tutorial kecil — Pisahkan bucket dan kunci

Buat `percobaan-saya.mjs` di `06-struktur-data-dan-big-o/08-hash-table`. Jalankan `node 06-struktur-data-dan-big-o/08-hash-table/percobaan-saya.mjs` dari akar akademi setelah setiap penambahan.

Buat tiga bucket. Kunci 1 dan 4 sama-sama masuk `key % 3` bernilai 1. Simpan pasangan kunci dan nilai, lalu cetak bucket untuk memeriksa bahwa keduanya tersimpan. Tulis pencarian di dalam bucket dengan membandingkan kuncinya.

Uji kunci 1, 4, dan 7. Yang terakhir masuk bucket sama dan tetap absen. Uji salinan yang selalu mengambil pasangan pertama, lalu tunjukkan aturan yang dilanggar. Bandingkan biaya ketika bucket kosong dan ketika semua kunci masuk bucket yang sama.

## Eksperimen — Hitung tabrakan pada beberapa distribusi

Bandingkan 0, 1, 2 dengan 0, 3, 6 saat kapasitas 3. Kedua dataset memiliki load factor 1 karena tiga entri dibagi tiga bucket. Catat panjang rantai terpanjang. Harapannya 1 pada data pertama dan 3 pada data kedua. Cari kunci terakhir dan satu kunci absen yang masuk bucket yang sama. Catat jumlah pembandingan kunci asli. Load factor merangkum banyak entri terhadap kapasitas, sementara distribusi menentukan bucket mana yang menumpuk.

Ulangi dengan kapasitas 5. Tulis bucket baru untuk setiap entri. Jika hanya memperbesar array tanpa menghitung ulang posisi, lookup dapat membaca lokasi berbeda dari penyimpanan. Uji preserve semua pasangan sebelum menyatakan perubahan kapasitas berhasil.

## Latihan mandiri

Lengkapi `buildBuckets(entries, capacity)`. Capacity adalah bilangan bulat 1–16. Entries adalah array paling banyak 50 pasangan `{ key, value }` dengan kunci integer aman nonnegatif dan nilai string. Kembalikan array bucket yang terpisah. Simpan pasangan di lokasi `key % capacity`. Untuk kunci yang diulang, ganti nilai pada posisi sebelumnya. Pertahankan urutan penambahan setiap kunci pertama di bucket dan biarkan input.

```sh
node --test 06-struktur-data-dan-big-o/08-hash-table/uji.test.mjs
```

## Debugging dan evaluasi

Jalankan `node 06-struktur-data-dan-big-o/08-hash-table/debug.mjs`. Kunci 1 hilang setelah 4 dimasukkan. Jejak referensi bucket sebelum dan sesudah penulisan, lalu perbaiki salinan. Uji tiga kunci bertabrakan serta kunci yang tidak ditemukan.

Selesai jika tes lulus dan kamu dapat menjelaskan beda antara tabrakan dan pengulangan kunci. Untuk remedial, gunakan kapasitas 2 dan gambar lokasi empat kunci kecil sebelum menyentuh kode.

**Langkah berikutnya** · [06.09 — Telusuri tree dan binary search tree](../09-tree/TEORI.md).

**Rujukan** · [R09](../../.internal/research/REFERENSI.md#r09), [R92](../../.internal/research/REFERENSI.md#r92).
