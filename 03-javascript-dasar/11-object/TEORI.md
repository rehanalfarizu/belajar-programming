# 03.11 — Kelompokkan properti dalam object

**Tujuan** · Baca data bernama dan bedakan akses properti memakai titik atau kurung siku.

**Prasyarat** · [03.10 — Proses daftar dengan array](../10-array/TEORI.md).

[Pembanding JavaScript](01-contoh-objek.js) · [Berkas diagnosis](02-debug-objek.js). Sunting berkas percobaan dan kerja mandirimu.

## Pahami cara kerjanya

Object mengelompokkan pasangan nama dan nilai yang disebut properti. Sebuah produk misalnya memiliki `name`, `unitPrice`, dan `quantity`. `product.quantity` memilih properti dengan nama tetap. `product[key]` memilih nama berdasarkan nilai `key`. Pembacaan nama yang tidak tersedia biasanya menghasilkan `undefined`. Nama properti peka terhadap ejaan dan huruf besar-kecil.

Pada `{ name: "Buku", quantity: 3 }`, kurung kurawal membungkus literal object. Titik dua memisahkan kunci dan nilainya. Koma memisahkan properti. Bentuk ini merupakan bagian dari ekspresi ketika dipakai sebagai nilai awal variabel. Makna kurung kurawal berbeda ketika mengapit blok `if`.

Bayangkan satu kartu stok dengan beberapa kolom berlabel. Array cocok untuk sejumlah kartu berurutan. Object cocok untuk mengelompokkan informasi satu kartu. `const product` menjaga ikatan nama product, sedangkan `product.quantity = 2` bisa mengubah properti. Sepakati bentuk objek dari awal agar bagian kode yang menghitung total membaca nama yang sama dengan bagian yang membuat data.

## Sepakati bentuk data sebelum menghitung

Kode pembuat dan kode pembaca perlu menyepakati nama properti. `item.unitPrice` memilih nama tetap. Bila nama properti diperoleh dari variabel `key`, `item[key]` memilih berdasarkan nilai variabel tersebut. `item.key` membaca properti yang secara harfiah bernama `key`. Bedakan kedua bentuk itu sebelum menghitung dari masukan yang berbentuk objek.

Harga dan jumlah memiliki arti berbeda meski keduanya number. Jejak yang baik menyebut properti yang dibaca, lalu operasi yang memakai nilainya. Jika nama salah eja memberi `undefined`, cari bagian pembacaan properti sebelum mengubah rumus perkalian. Simpan perhitungan terpisah dari perubahan objek agar gudang tetap memiliki data awal.

## Tutorial kecil — Bangun contoh dari berkas kosong

Buat `percobaan-saya.js` di `03-javascript-dasar/11-object` dari Explorer. Simpan dengan **⌘S** setiap kali menguji. Dari akar akademi, jalankan `node 03-javascript-dasar/11-object/percobaan-saya.js`.

1. Tulis data yang saling berkaitan sebagai satu nilai. Ketik `const product = { name: "Buku", unitPrice: 2000, quantity: 3 };`. Kurung kurawal menutup literal object. Titik dua memasangkan nama properti dengan nilai, dan koma memisahkan pasangan.
2. Ketik `console.log(product.name);`. Titik mengambil properti berdasarkan nama yang tertulis. Selanjutnya ketik `const key = "quantity";` dan `console.log(product[key]);`. Kurung siku mengevaluasi nilai `key`, sehingga properti yang diambil bernama `quantity`.
3. Ketik `console.log(product.unitPrice * product.quantity);`. Telusuri 2.000 dan 3 hingga mendapat 6.000. Uji nilai jumlah nol dan nama properti yang salah pada salinanmu.

## Baca kode dan prediksi

| Langkah | `key` | Properti dibaca | Hasil |
| --- | --- | --- | --- |
| 1 | `quantity` | `product.name` | `Buku` |
| 2 | `quantity` | `product[key]` | `3` |
| 3 | `quantity` | `product.unitPrice * product.quantity` | `6000` |

Prediksi hasil baris kedua jika `key` diganti menjadi `"name"`. Apakah objek ikut berubah? Catat prediksimu sebelum menjalankan contoh dari terminal pada akar repositori.

```sh
node 03-javascript-dasar/11-object/01-contoh-objek.js
```

Bandingkan dengan hasil contoh setelah mencatat prediksi.

<details>
<summary>Lihat output contoh</summary>

```text
Buku
3
6000
```

</details>

## Praktik terbimbing

Amati objek di Variables. Ubah kuantitas contoh menjadi nol dan cek total. Pulihkan contoh. Coba satu nama properti yang tidak tersedia dan jelaskan keluaran.

## Latihan mandiri

Gudang memberikan object yang sudah memiliki `unitPrice` dan `quantity`, keduanya bilangan bulat nonnegatif. Buat `calculateLineTotal(item)` di `mandiri-saya.js`. Harapkan 6400 untuk `{ unitPrice: 3200, quantity: 2 }` dan 0 untuk kuantitas nol. Bandingkan object sebelum dan sesudah. Jelaskan akibat nama properti salah eja pada contoh debugging.

Jalankan `node 03-javascript-dasar/11-object/mandiri-saya.js` dari akar akademi. Simpan prediksi, keluaran, dan alasan satu kasus dalam jurnal.

### Cek keluaran dari berkasmu

Cetak hasil untuk kuantitas 2 dan kuantitas 0, yakni `6400` dan `0`. Periksa bentuk dan isi objek sebelum serta sesudah di salinan pribadi. Tes keluaran membuktikan hasil perhitungan, sementara penelusuran membuktikan isi objek tetap.

Dari akar akademi, jalankan pemeriksaan terhadap `mandiri-saya.js` yang kamu buat.

~~~sh
node 03-javascript-dasar/uji-latihan.mjs 03.11
~~~

## Debugging

Jalankan `node 03-javascript-dasar/11-object/02-debug-objek.js` untuk mengamati gejala awal. Program menghitung `NaN`. Bandingkan ejaan properti di definisi dengan akses aktual. Tunjukkan nilai yang masuk ke operator perkalian sebelum dan sesudah perbaikan.

## Periksa pemahaman

**Tantangan** · Tulis satu objek keranjang berisi array produk dan nama pembeli fiktif. Jelaskan bagian yang cocok menjadi array.

**Refleksi** · Jika input atribut wajib hilang, bukti apa yang perlu ditampilkan kepada pemanggil?

**Selesai jika** · Prediksimu punya alasan, latihan memenuhi kriteria dan hasil uji cocok, serta kamu bisa menjelaskan gejala dan sebab bug. Catat bukti di [jurnal](../../30-progres-belajar/JURNAL.md).

**Remedial** · Tulis daftar properti yang tersedia, kemudian lingkari nama yang harus dibaca untuk menghitung total. Gunakan [petunjuk bertahap](../../30-progres-belajar/TUTOR.md) jika masih buntu.

<details>
<summary>Kontrak dan tes latihan sebelumnya</summary>

Simpan pekerjaan lama di tempatnya jika kamu pernah menggunakan starter ini. Jalur utama memakai pemeriksaan hasil pada berkas `.js` milikmu.

Implementasikan `calculateLineTotal(item)` untuk objek dengan `unitPrice` dan `quantity` bilangan bulat nonnegatif. Fungsi mengembalikan hasil perkalian dan hanya membaca input. Untuk `{ unitPrice: 3200, quantity: 2 }` hasilnya `6400`. Nilai nol sah. Jalankan `node 03-javascript-dasar/11-object/latihan.mjs`, lalu tes di bawah.

```sh
node --test 03-javascript-dasar/11-object/uji.test.mjs
```

Tes memeriksa hasil latihan. Pada starter, kegagalan adalah tanda pekerjaan belum selesai. Simpan perubahan sebelum menjalankan tes lagi.

</details>

**Langkah berikutnya** · [Mini Project katalog](03-mini-project-katalog.md).

**Rujukan** · [R18](../../.internal/research/REFERENSI.md#r18), [R17](../../.internal/research/REFERENSI.md#r17).
