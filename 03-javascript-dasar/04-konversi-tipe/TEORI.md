# 03.04 — Ubah teks menjadi angka dengan sengaja

**Tujuan** · Bedakan konversi eksplisit, penggabungan teks, dan hasil konversi yang tidak valid.

**Prasyarat** · [03.03 — Simpan nilai dengan let dan const](../03-variabel/TEORI.md).

[Pembanding JavaScript](01-contoh-konversi.js) · [Berkas diagnosis](02-debug-konversi.js). Sunting berkas percobaan dan kerja mandirimu.

## Pahami cara kerjanya

Data formulir sering diterima sebagai teks. Konversi tipe menafsirkan nilai dalam tipe lain. `Number("12")` menghasilkan angka `12`, sedangkan `String(12)` menghasilkan teks. Operator `+` bisa menggabungkan string atau menjumlahkan angka. Untuk contoh ini, jika salah satu operand adalah string, nilai lain dikonversi menjadi string sebelum digabungkan. Konversi teks seperti `"beras"` menghasilkan `NaN`, nilai number khusus yang menyatakan hasil numerik tidak valid. `Number.isNaN` memeriksanya. `Number("")` menghasilkan `0`, sehingga form kosong membutuhkan pemeriksaan tersendiri bila kosong tidak diizinkan.

Pikirkan label harga yang disalin dari struk. Bentuknya terlihat seperti angka, tetapi program perlu memastikan bahwa nilai dapat dihitung. Lakukan konversi di batas tempat input diterima agar angka dan teks tidak tertukar di tengah proses.

## Tentukan kontrak sebelum mengubah tipe

Kolom jumlah dari formulir memiliki dua tugas. Pertama, aplikasi menentukan apakah pengguna sudah memberi isian. Kedua, aplikasi menentukan apakah nilai itu dapat dihitung sesuai aturan. JavaScript dapat memberi number ketika isian masih tidak memenuhi kontrak. Misalnya `Number("")` dan `Number("0")` sama-sama menghasilkan nol. Jika nol sah dan kolom kosong tidak sah, pemeriksaan ada isi perlu terjadi sebelum hasil konversinya dipakai.

| Masukan | Hasil `Number(...)` | Keputusan pada kolom jumlah wajib dan bulat |
| --- | --- | --- |
| `"07"` | `7` | Ada angka dan nilai bulat. |
| `"0"` | `0` | Sah bila nol diizinkan. |
| `""` | `0` | Kosong menurut aturan form. |
| `"7 unit"` | `NaN` | Masukan tidak dapat dipakai sebagai angka. |

Konversikan di batas penerimaan input. Simpan teks awal bila diperlukan untuk menjelaskan kesalahan, dan gunakan nilai hasil konversi dalam hitungan. Ketika menerima pecahan, angka luar batas, atau input umum pada modul lanjutan, tambahkan aturan sesuai kebutuhan.

## Tutorial kecil — Bangun contoh dari berkas kosong

Buat `percobaan-saya.js` di `03-javascript-dasar/04-konversi-tipe` dari Explorer. Simpan dengan **⌘S** setiap kali menguji. Dari akar akademi, jalankan `node 03-javascript-dasar/04-konversi-tipe/percobaan-saya.js`.

1. Misalkan jumlah `12` berasal dari kotak teks dan perlu ditambah 3. Ketik `const rawQuantity = "12";` lalu `console.log(rawQuantity + 3);`. Prediksi apakah aturan `+` dengan teks menghasilkan 123 atau 15.
2. Tambah `console.log(Number(rawQuantity) + 3);`. Kurung memanggil `Number` dengan satu masukan. Hasil nilai angka dipakai oleh `+`. Jalankan dan cocokkan hasil 15.
3. Terakhir ketik `console.log(Number.isNaN(Number("beras")));`. Baca panggilan yang paling dalam lebih dulu. Konversi gagal menghasilkan `NaN`. `Number.isNaN` memeriksa nilai hasil itu. Coba `"0"` dan `""` juga. String kosong menjadi nol saat dikonversi, sehingga validitas input perlu memiliki aturan terpisah.

## Baca kode dan prediksi

| Ekspresi | Nilai kiri | Nilai kanan | Hasil |
| --- | --- | --- | --- |
| `rawQuantity + 3` | string "12" | number 3 | string "123" |
| `Number(rawQuantity) + 3` | number 12 | number 3 | number 15 |
| `Number.isNaN(Number("beras"))` | `NaN` sebagai argumen | — | `true` |

Prediksi hasil jika input menjadi `"04"` dan angka tambahan tetap tiga. Catat prediksimu sebelum menjalankan contoh dari terminal pada akar repositori.

```sh
node 03-javascript-dasar/04-konversi-tipe/01-contoh-konversi.js
```

Bandingkan dengan hasil contoh setelah mencatat prediksi.

<details>
<summary>Lihat output contoh</summary>

```text
123
15
true
```

</details>

## Praktik terbimbing

Coba `"04"`, teks `"beras"`, dan string kosong satu per satu. Catat hasil, lalu pulihkan contoh. Gunakan `typeof` bila output membuat tipe sulit dibedakan.

## Latihan mandiri

Sebuah formulir memberi teks `"18"`, dan petugas menambah 2. Buat `mandiri-saya.js`. Cetak `20`, `number`, dan `true` pada tiga baris, dengan baris terakhir membuktikan hasil konversi `"kopi"` adalah `NaN`. Uji lagi untuk `"0"` dan untuk `""`. Catat apakah konversi angka sendiri cukup untuk menolak isian kosong.

Jalankan `node 03-javascript-dasar/04-konversi-tipe/mandiri-saya.js` dari akar akademi. Simpan prediksi, keluaran, dan alasan satu kasus dalam jurnal.

### Cek keluaran dari berkasmu

Pulihkan data formulir awal sebelum menjalankan tes. Keluaran yang diperiksa adalah `20`, `number`, dan `true`. Bandingkan secara manual hasil masukan `"0"` serta `""` dan sebutkan aturan yang membedakannya.

Dari akar akademi, jalankan pemeriksaan terhadap `mandiri-saya.js` yang kamu buat.

~~~sh
node 03-javascript-dasar/uji-latihan.mjs 03.04
~~~

## Debugging

Jalankan `node 03-javascript-dasar/04-konversi-tipe/02-debug-konversi.js` untuk mengamati gejala awal. Reproduksi hasil teks yang terlalu panjang. Periksa tipe tiap operand sebelum `+`, pilih tempat konversi, dan pastikan hasil akhirnya bertipe number.

## Periksa pemahaman

**Tantangan** · Prediksi `Number("  7  ")` dan `Number("7 unit")`. Jelaskan mengapa pemeriksaan input harus mengikuti kontrak aplikasi.

**Refleksi** · Bagaimana aplikasi sebaiknya memperlakukan kolom jumlah kosong jika nol adalah input yang sah?

**Selesai jika** · Prediksimu punya alasan, latihan memenuhi kriteria dan hasil uji cocok, serta kamu bisa menjelaskan gejala dan sebab bug. Catat bukti di [jurnal](../../30-progres-belajar/JURNAL.md).

**Remedial** · Pisahkan konversi ke satu nama baru. Catat tipe sebelum dan sesudah konversi. Gunakan [petunjuk bertahap](../../30-progres-belajar/TUTOR.md) jika masih buntu.

<details>
<summary>Kontrak dan tes latihan sebelumnya</summary>

Simpan pekerjaan lama di tempatnya jika kamu pernah menggunakan starter ini. Jalur utama memakai pemeriksaan hasil pada berkas `.js` milikmu.

Input tetap berupa teks `"18"` dan tambahan `2`. Cetak jumlah setelah konversi, tipe jumlah, lalu hasil pemeriksaan apakah konversi teks `"kopi"` menghasilkan `NaN`. Output tiga baris yakni `20`, `number`, dan `true`. Jalankan `node 03-javascript-dasar/04-konversi-tipe/latihan.mjs`, lalu tes di bawah.

```sh
node --test 03-javascript-dasar/04-konversi-tipe/uji.test.mjs
```

Tes memeriksa hasil latihan. Pada starter, kegagalan adalah tanda pekerjaan belum selesai. Simpan perubahan sebelum menjalankan tes lagi.

</details>

**Langkah berikutnya** · [03.05 — Hitung dan bandingkan nilai](../05-operator/TEORI.md).

**Rujukan** · [R08](../../.internal/research/REFERENSI.md#r08), [R11](../../.internal/research/REFERENSI.md#r11).
