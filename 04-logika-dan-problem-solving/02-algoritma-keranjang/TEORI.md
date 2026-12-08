# 04.02 — Gabungkan algoritma, array, dan object

**Tujuan** · Rancang algoritma penjumlahan tersaring dan buktikan dengan jejak serta kasus batas.

**Prasyarat** · [04.01 — Ubah masalah menjadi urutan langkah](../01-alur-langkah/TEORI.md) dan [03.11 — Kelompokkan properti dalam object](../../03-javascript-dasar/11-object/TEORI.md).

[Pembanding](01-contoh-kategori.js) · [Berkas diagnosis](02-debug-kategori.js). Lakukan perubahan di berkas milikmu.

## Pahami cara kerjanya

Spesifikasi menjelaskan perilaku untuk input yang didukung. Pseudocode membantu mengecek urutan: mulai total dari nol, baca satu transaksi, periksa apakah masuk kategori yang dicari, jumlahkan jika cocok, lanjutkan sampai daftar habis, kembalikan total. Invarian adalah kondisi yang dipertahankan. Untuk algoritma ini, setelah setiap iterasi total sama dengan jumlah transaksi yang cocok dari bagian daftar yang sudah diproses.

Bayangkan memeriksa setumpuk struk satu demi satu. Seusai struk ketiga, subtotalmu hanya mencerminkan tiga struk yang telah dilihat. Kasus tepi adalah input pada batas perilaku, seperti daftar kosong, tidak ada transaksi yang cocok, atau transaksi cocok dengan nilai nol. Buat prediksi bagi tiap kasus, pikirkan perbedaan penyebab dan gejala, lalu uji.

## Model mental — Kecocokan, jumlah catatan, dan total

Predikat adalah tes benar atau salah terhadap satu catatan. Dalam kasus iuran, “kategori sama” memilih catatan. Akumulator total menyimpan rupiah yang sudah terpilih. Jika perlu mengetahui berapa catatan yang cocok, buat akumulator kedua. Total 0 bisa berasal dari satu kecocokan bernilai nol atau dari ketiadaan kecocokan. Makna ini menentukan apakah keluaran harus memuat satu angka atau dua.

Jejaki data buku 2000, alat 500, lalu buku 0. Mulai dengan total 0 dan hitungan 0. Catatan pertama mengubah keduanya menjadi 2000 dan 1. Catatan kedua melewati pembaruan. Catatan terakhir mengubah hitungan ke 2, sementara total tetap 2000. Setiap putaran hanya mengubah akumulator ketika predikat benar. Periksa juga daftar kosong. Nilai awal 0 adalah hasil yang sah karena tidak ada harga yang ditambahkan.

Gunakan pencocokan persis selama kontrak membedakan huruf besar. Jika pengelola ingin menyatukan kelas huruf, ubah kontrak dan tes terlebih dahulu. Normalisasi dapat menggabungkan label yang semula berbeda. Untuk satu penelusuran, loop langsung mudah diaudit. Indeks per kategori masuk akal ketika pencarian berulang dan biaya merawat indeks bisa dijelaskan.

## Tutorial kecil — Dari logika ke program

Buat `percobaan-saya.js` di `04-logika-dan-problem-solving/02-algoritma-keranjang`. Simpan perubahan dan jalankan `node 04-logika-dan-problem-solving/02-algoritma-keranjang/percobaan-saya.js` dari akar akademi setiap kali memeriksa hasil.

1. Tulis data yang perlu dimasukkan. Ketik `const entries = [{ category: "makan", amount: 5000 }];` dan `const category = "makan";`. Cetak sementara nilai `entries[0].category`. Cocokkan teks sebelum menambah keputusan.
2. Buat `let total = 0;`. Tambahkan `for` dengan indeks mulai dari 0 dan batas `entries.length`, lalu baca `const entry = entries[index];` di dalam loop. Di dalam `if (entry.category === category)`, tambahkan `entry.amount` ke total. Cetak total setelah loop; harapannya 5000.
3. Tambah record `alat` bernilai 3000, lalu `makan` bernilai 2000. Prediksi akumulator setelah tiap putaran sebelum menjalankan. Periksa 5000 → 5000 → 7000. Ubah kategori yang dicari dan tulis kembali jejaknya.

## Baca kode dan prediksi

| Langkah | Tag yang dilihat | Cocok dengan `makan`? | Total |
| --- | --- | --- | --- |
| Awal | — | — | 0 |
| 1 | makan | ya | 5000 |
| 2 | alat | tidak | 5000 |
| 3 | makan | ya | 7000 |

Prediksi total jika tag yang dicari berubah menjadi `alat`. Apa yang terjadi jika seluruh daftar kosong? Catat prediksimu sebelum menjalankan contoh dari terminal pada akar repositori.

```sh
node 04-logika-dan-problem-solving/02-algoritma-keranjang/01-contoh-kategori.js
```

Bandingkan dengan hasil contoh setelah mencatat prediksi.

<details>
<summary>Lihat output contoh</summary>

```text
7000
```

</details>

## Praktik terbimbing

Gambar flowchart dengan keputusan “kategori cocok?” dan “masih ada data?”. Ubah satu data pada berkas percobaanmu. Prediksi hasil baru, jalankan, lalu pulihkan data awal.

## Latihan mandiri

Buat `sumByCategory(entries, category)` di `mandiri-saya.js` untuk mengembalikan total dari catatan yang cocok persis. Nilai rupiah bulat nonnegatif. Uji data `buku` 2000 dan `alat` 500 untuk kategori `buku`, kategori yang hilang, dan daftar kosong. Periksa juga data cocok dengan nilai rupiah nol. Pertahankan data awal. Tulis kapan hasil total nol masih bisa menyertai suatu kecocokan.

Jalankan `node 04-logika-dan-problem-solving/02-algoritma-keranjang/mandiri-saya.js`. Catat prediksi dan hasil. Buat pemeriksaan [seperti pada Modul 03](../../03-javascript-dasar/14-pemeriksaan-perilaku.md) untuk satu kasus batas.

Dari pemanggil, cetak nilai untuk kategori buku pada data utama, kategori hilang, daftar kosong, lalu satu catatan kategori buku bernilai nol. Harapannya empat baris, `2000`, `0`, `0`, dan `0`. Tulis hitungan catatan yang cocok di jurnal untuk membedakan dua kasus dengan total nol. Jalankan `node 04-logika-dan-problem-solving/uji-latihan.mjs 04.02` dari akar akademi untuk memeriksa keluaran berkas kerja. Tulis jejak dan bukti input tetap secara terpisah.

## Debugging

Jalankan `node 04-logika-dan-problem-solving/02-algoritma-keranjang/02-debug-kategori.js` untuk mengamati gejala awal. Gejalanya total tetap nol meskipun ada dua kecocokan. Gunakan breakpoint pada kondisi dan baca kedua nilai yang dibandingkan. Perbaiki penyebab lalu verifikasi dengan data yang cocok, berbeda, dan kosong.

## Periksa pemahaman

**Tantangan** · Tambahkan hitungan transaksi terpilih di program eksperimen. Siapkan contoh ketika total nol tetapi ada transaksi yang cocok.

**Refleksi** · Jika kategori memiliki perbedaan kapitalisasi, apakah spesifikasi perlu berubah? Tuliskan kasus uji sebelum memutuskan.

**Selesai jika** · Prediksimu punya alasan, latihan memenuhi kriteria dan hasil uji cocok, serta kamu bisa menjelaskan gejala dan sebab bug. Catat bukti di [jurnal](../../30-progres-belajar/JURNAL.md).

**Remedial** · Kerjakan di kertas dengan dua objek. Tambahkan kolom kondisi dan total setelah cabang. Jalankan ulang satu tes setelah tiap perbaikan. Gunakan [petunjuk bertahap](../../30-progres-belajar/TUTOR.md) jika masih buntu.

<details>
<summary>Kontrak dan tes latihan sebelumnya</summary>

Implementasikan `sumByCategory(entries, category)`. Input berupa daftar objek dengan `category` string dan `amount` rupiah bulat nonnegatif, dan nama kategori string yang dicari persis. Kembalikan jumlah transaksi yang cocok. Contoh `[{ category: "buku", amount: 2000 }, { category: "alat", amount: 500 }]` untuk kategori `buku` menghasilkan `2000`. Kembalikan nol untuk daftar kosong atau tanpa kecocokan. Pertahankan data input. Jalankan `node 04-logika-dan-problem-solving/02-algoritma-keranjang/latihan.mjs`, lalu tes di bawah.

```sh
node --test 04-logika-dan-problem-solving/02-algoritma-keranjang/uji.test.mjs
```

Tes memeriksa hasil latihan. Pada starter, kegagalan adalah tanda pekerjaan belum selesai. Simpan perubahan sebelum menjalankan tes lagi.

</details>

**Langkah berikutnya** · [04.03 — Uji asumsi dengan contoh penyangkal](../03-uji-asumsi-dan-invarian/TEORI.md).

**Rujukan** · [R13](../../.internal/research/REFERENSI.md#r13), [R16](../../.internal/research/REFERENSI.md#r16), [R17](../../.internal/research/REFERENSI.md#r17), [R18](../../.internal/research/REFERENSI.md#r18).
