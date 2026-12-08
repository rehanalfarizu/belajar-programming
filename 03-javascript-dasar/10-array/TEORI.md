# 03.10 — Proses daftar dengan array

**Tujuan** · Gunakan indeks dan length untuk memindai daftar, termasuk daftar kosong.

**Prasyarat** · [03.09 — Pisahkan hitungan ke dalam fungsi](../09-fungsi/TEORI.md).

[Pembanding JavaScript](01-contoh-array.js) · [Berkas diagnosis](02-debug-array.js). Sunting berkas percobaan dan kerja mandirimu.

## Pahami cara kerjanya

Array adalah objek koleksi berurutan. Indeks posisi pertama adalah `0`. `length` pada array padat sama dengan jumlah elemen, sehingga indeks terakhir adalah `length - 1`. `items[index]` memilih elemen.

Pada literal `[2000, 3500]`, tanda kurung siku membungkus daftar dan koma memisahkan nilai. Saat simbol yang sama ditulis setelah nama seperti `prices[0]`, maknanya adalah akses ke elemen. Titik pada `prices.length` mengakses properti dengan nama tetap. Bila indeks berada di luar daftar, hasil pembacaan biasanya `undefined`. Gunakan `index < items.length` saat bergerak dari nol.

Bayangkan rak bernomor mulai nol. Nomor slot memberi posisi, sementara jumlah slot memberi batas. Nilai `const` pada nama array mencegah nama diarahkan ke array lain. Isi array tetap dapat berubah. Untuk latihan ini, hanya baca input.

## Lacak daftar sebelum dan sesudah dipindai

Loop membaca satu elemen setiap putaran. Dengan daftar `[1500, 0, 2500]`, indeks 0 berisi 1500, indeks 1 berisi 0, lalu indeks 2 berisi 2500. Total berubah 0, 1500, 1500, 4000. Slot bernilai nol tetap merupakan elemen, sehingga putarannya berjalan walaupun total tidak berubah. Setelah posisi 2, syarat `indeks < length` berhenti.

Untuk daftar kosong, jumlah awal 0 sudah merupakan hasil. Membaca slot setelah daftar berakhir biasanya memberi `undefined`. Ketika nilai itu ditambahkan sebagai angka pada contoh ini, hasilnya dapat menjadi `NaN`. Cek batas, lalu bedakan perubahan pada total dari perubahan terhadap isi array. Membaca input saja cukup untuk kebutuhan rekap.

## Tutorial kecil — Bangun contoh dari berkas kosong

Buat `percobaan-saya.js` di `03-javascript-dasar/10-array` dari Explorer. Simpan dengan **⌘S** setiap kali menguji. Dari akar akademi, jalankan `node 03-javascript-dasar/10-array/percobaan-saya.js`.

1. Simpan tiga harga dalam satu daftar. Ketik `const prices = [2000, 3500, 1000];`. Kurung siku membatasi daftar, dan koma memisahkan elemennya. Uji sementara `console.log(prices[0]);` dan `console.log(prices.length);`. `0` menunjuk elemen pertama dan `.length` berisi panjang.
2. Hapus dua cetakan sementara. Buat `let total = 0;`. Ketik `for (let index = 0; index < prices.length; index = index + 1) { total = total + prices[index]; }`. Indeks di dalam kurung siku dibaca dari penghitung saat itu.
3. Cetak `total` sesudah loop. Telusuri 0 → 2.000 → 5.500 → 6.500. Prediksi untuk `[]` dan daftar dengan satu elemen. Jalankan keduanya dan kembalikan data awal.

## Baca kode dan prediksi

| Langkah | Indeks | Harga dibaca | Total |
| --- | --- | --- | --- |
| Awal | — | — | 0 |
| 1 | 0 | 2000 | 2000 |
| 2 | 1 | 3500 | 5500 |
| 3 | 2 | 1000 | 6500 |
| Cek akhir | 3 | Di luar kondisi | 6500 |

Prediksi output jika daftar menjadi kosong. Apakah ada akses pada indeks nol? Catat prediksimu sebelum menjalankan contoh dari terminal pada akar repositori.

```sh
node 03-javascript-dasar/10-array/01-contoh-array.js
```

Bandingkan dengan hasil contoh setelah mencatat prediksi.

<details>
<summary>Lihat output contoh</summary>

```text
6500
```

</details>

## Praktik terbimbing

Ubah salinanmu sehingga berisi satu angka. Amati `index` dan `prices.length` di debugger, catat jumlah iterasi, lalu pulihkan contoh.

## Latihan mandiri

Bendahara menerima daftar rupiah bulat nonnegatif. Buat `sumPrices(prices)` dalam `mandiri-saya.js`. Hasil `[1500, 0, 2500]` adalah 4000. Uji `[]` dan `[1500]`. Cetak daftar sebelum dan sesudah panggilan untuk memastikan data awal tetap. Jelaskan batas indeks dan alasan fungsi mengembalikan 0 saat daftar kosong.

Jalankan `node 03-javascript-dasar/10-array/mandiri-saya.js` dari akar akademi. Simpan prediksi, keluaran, dan alasan satu kasus dalam jurnal.

### Cek keluaran dari berkasmu

Cetak hasil perhitungan untuk tiga daftar sesuai urutan soal. Keluaran tes adalah `4000`, `0`, dan `1500`. Pada salinan percobaan, catat daftar sebelum dan sesudah pemanggilan untuk menunjukkan bahwa isi aslinya tetap sama.

Dari akar akademi, jalankan pemeriksaan terhadap `mandiri-saya.js` yang kamu buat.

~~~sh
node 03-javascript-dasar/uji-latihan.mjs 03.10
~~~

## Debugging

Jalankan `node 03-javascript-dasar/10-array/02-debug-array.js` untuk mengamati gejala awal. Bug menghasilkan `NaN`. Gunakan breakpoint dan Watch pada `prices[index]`. Catat indeks pertama yang memberi `undefined` lalu sesuaikan kondisi. Ulangi pada daftar kosong. Bila tes masih gagal dengan `undefined`, periksa return.

## Periksa pemahaman

**Tantangan** · Ubah tugas agar hanya menjumlahkan harga di atas ambang. Jelaskan kasus harga sama dengan ambang sebelum mengode.

**Refleksi** · Mengapa akumulator awal nol cocok untuk daftar kosong?

**Selesai jika** · Prediksimu punya alasan, latihan memenuhi kriteria dan hasil uji cocok, serta kamu bisa menjelaskan gejala dan sebab bug. Catat bukti di [jurnal](../../30-progres-belajar/JURNAL.md).

**Remedial** · Gambar empat kotak dan mulai pemberian nomor dari nol. Lingkari indeks yang aman dan bandingkan dengan length. Gunakan [petunjuk bertahap](../../30-progres-belajar/TUTOR.md) jika masih buntu.

<details>
<summary>Kontrak dan tes latihan sebelumnya</summary>

Simpan pekerjaan lama di tempatnya jika kamu pernah menggunakan starter ini. Jalur utama memakai pemeriksaan hasil pada berkas `.js` milikmu.

Implementasikan `sumPrices(prices)` untuk menjumlahkan array padat berisi rupiah bulat nonnegatif. Kembalikan `0` untuk daftar kosong. Gunakan satu loop. Contoh `[1500, 0, 2500]` menghasilkan `4000`. Pertahankan urutan dan isi input. Jalankan `node 03-javascript-dasar/10-array/latihan.mjs`, lalu tes di bawah.

```sh
node --test 03-javascript-dasar/10-array/uji.test.mjs
```

Tes memeriksa hasil latihan. Pada starter, kegagalan adalah tanda pekerjaan belum selesai. Simpan perubahan sebelum menjalankan tes lagi.

</details>

**Langkah berikutnya** · [03.11 — Kelompokkan properti dalam object](../11-object/TEORI.md).

**Rujukan** · [R17](../../.internal/research/REFERENSI.md#r17), [R14](../../.internal/research/REFERENSI.md#r14), [R15](../../.internal/research/REFERENSI.md#r15).
