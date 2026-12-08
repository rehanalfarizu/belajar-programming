# 03.04 — Ubah teks menjadi angka dengan sengaja

**Tujuan** · Telusuri perubahan string menjadi number, bedakan penggabungan dari penjumlahan, dan jelaskan batas pemeriksaan NaN.

**Prasyarat** · [03.03 — Variabel](../03-variabel/TEORI.md). Kamu dapat membedakan string dan number dengan `typeof`, membaca nilai melalui nama, dan menjelaskan kapan sebuah deklarasi memberikan nilai awal.

Kerjakan satu subbab sampai bisa memprediksi hasilnya sebelum menambah percobaan. [Contoh konversi](01-contoh-konversi.js) menjadi pembanding sesudah tutorial. [Diagnosis](02-debug-konversi.js) memperlihatkan hitungan yang menjadi teks. Berkas `percobaan-saya.js` yang pernah kamu buat tetap menjadi hasil kerjamu. Tutorial ini memakai nama baru.

## 1. Bentuk masukan menentukan cara menghitung

Petugas menerima jumlah buku dari sebuah kolom teks. Isinya terlihat sebagai 12, tetapi program memperoleh string `"12"`. Ia ingin menambahkan tiga buku. Kebutuhan manusianya adalah menghitung 12 tambah 3, lalu menghasilkan number 15. Kita belum membuat formulir browser. Literal string dalam berkas berperan sebagai data yang seolah sudah diterima dari kolom tersebut.

Konversi tipe menghasilkan nilai dengan tipe lain berdasarkan aturan bahasa. Konversi eksplisit berarti pembuat kode menuliskan permintaan itu secara terlihat, misalnya `Number("12")`. Konversi implisit terjadi sebagai bagian aturan operasi tanpa pemanggilan konversi yang ditulis tersendiri. Kamu akan mengamati keduanya dengan `+`.

Bayangkan petugas menerima label bertuliskan jumlah. Ia membaca label, menafsirkannya sebagai angka, lalu menghitung. Analogi ini membantu memisahkan teks awal dan angka hasil. JavaScript memakai aturan tertentu, sehingga tulisan yang dapat ditebak manusia belum tentu diterima sebagai number. Teks `"7 unit"` memerlukan penafsiran tambahan yang tidak dilakukan oleh `Number` pada percobaan ini.

Jika data sudah number, perhitungan dapat langsung memakainya. Jika kode rak `"007"` harus mempertahankan nol di depan, simpan sebagai string. Tentukan dahulu apakah data merupakan jumlah yang akan dihitung atau identitas yang akan ditampilkan.

## 2. Reproduksi penggabungan teks sebelum memperbaikinya

Di Explorer, buka `03-javascript-dasar/04-konversi-tipe`. Buat berkas kosong `tutorial-konversi-saya.js`. Jika nama itu sudah dipakai, pilih nama baru dan sesuaikan perintah. Ketik bagian awal berikut.

```js
const rawQuantity = "12";
console.log(rawQuantity + 3);
```

`rawQuantity` berarti jumlah dalam bentuk masukan awal. Nama itu adalah pilihan kita. `const` menyimpan string yang diberikan pada awal program. Operator `+` membaca dua nilai yang disebut operand. Nilai kiri berasal dari `rawQuantity` dan bertipe string. Nilai kanan adalah number 3.

Untuk pasangan nilai dasar pada contoh ini, keberadaan operand string membuat `+` melakukan penggabungan. Number 3 dikonversi menjadi teks `"3"`, lalu kedua isi string disambung. Hasilnya string `"123"`. Kutip tidak terlihat ketika string itu dicetak.

Prediksi apakah output berupa 123 atau 15. Tuliskan jenis hasil yang kamu harapkan. Simpan dengan **⌘S** dan jalankan dari akar akademi pada terminal VS Code.

```sh
node 03-javascript-dasar/04-konversi-tipe/tutorial-konversi-saya.js
```

Harapannya satu baris `123`. Pada salinan, ganti masukan awal menjadi `"04"` dan prediksi hasil `043`. Perilaku itu sesuai aturan penggabungan, tetapi belum memenuhi kebutuhan hitungan buku. Pulihkan `"12"` sebelum tahap berikutnya.

## 3. Number menghasilkan nilai angka untuk dipakai berikutnya

**Tujuan kecil** · Pisahkan langkah konversi dari penjumlahan.

Tambahkan dua baris setelah cetak yang sudah ada.

```js
const quantity = Number(rawQuantity);
console.log(quantity);
```

`Number` adalah fasilitas bawaan JavaScript. Huruf `N` besar merupakan bagian namanya. Kita memanggilnya dengan kurung `()` dan satu argumen, yaitu nilai yang dibaca melalui `rawQuantity`. Pada bentuk ini, ia menghasilkan nilai number. `=` memberikan hasil itu sebagai nilai awal `quantity`.

Baca baris deklarasi dari kebutuhan nilainya. JavaScript membaca masukan `"12"`, melakukan konversi, memperoleh number 12, lalu mengikatnya pada nama `quantity`. Pemanggilan `Number` sendiri belum menyuruh terminal mencetak. Baris `console.log(quantity)` memberikan instruksi cetaknya.

```text
rawQuantity memiliki string "12"
Number(rawQuantity) menghasilkan number 12
quantity menyimpan hasil number 12
console.log(quantity) menampilkan 12
```

Prediksi kedua baris output seluruh berkas sekarang. Simpan dan jalankan. Hasilnya `123` lalu `12`. Buktikan tipe secara terpisah dengan menambahkan baris berikut.

```js
console.log(typeof rawQuantity);
console.log(typeof quantity);
```

Dua baris tambahan menghasilkan `string` lalu `number`. Masukan awal masih string. `Number` menghasilkan nilai lain yang kita simpan pada nama baru. Bandingkan dengan assignment di sesi variabel, yang secara eksplisit mengganti nilai melalui nama di kiri.

## 4. Hitung sesudah nilai yang diperlukan tersedia

**Tujuan kecil** · Telusuri urutan konversi, penjumlahan dan cetak.

Setelah tahap sebelumnya dipahami, ganti seluruh isi berkas tutorial dengan program berikut. Ini merangkum langkah yang sudah kamu ketik dengan nama untuk hasil perhitungan.

```js
const rawQuantity = "12";
const quantity = Number(rawQuantity);
const totalQuantity = quantity + 3;
console.log(rawQuantity);
console.log(quantity);
console.log(totalQuantity);
```

Deklarasi ketiga membaca number dari `quantity` dan menambahkan number 3. Kedua operand kini number, sehingga hasilnya jumlah 15. `totalQuantity` menyimpan hasil itu untuk dicetak. Harapannya tiga baris `12`, `12`, lalu `15`. Dua baris awal terlihat sama, sementara tipe nilainya berbeda.

| Tahap | Nilai yang dibaca | Nilai hasil | Tipe hasil |
| --- | --- | --- | --- |
| Menyiapkan masukan | Literal `"12"` | `"12"` | string |
| Mengonversi | `rawQuantity` | `12` | number |
| Menambahkan | `quantity` dan `3` | `15` | number |
| Mencetak total | `totalQuantity` | Baris `15` di terminal | Tampilan hasil |

Prediksi hasil untuk `"04"`, `"0"`, dan `"20"` sebelum mencoba satu per satu. Tambahan tetap tiga. Hasil total yang diharapkan adalah 7, 3, dan 23. Ubah hanya masukan dan jelaskan mengapa total mengikuti data baru tanpa mengedit angka hasil. Pulihkan `"12"`.

Bentuk `console.log(Number(rawQuantity) + 3);` menggabungkan tiga kegiatan dalam satu instruksi. Kamu boleh memakainya setelah bisa menelusuri versi bernama di atas. Nama antara membantu mengamati tipe dan menemukan lokasi kesalahan. Bentuk ringkas berguna jika langkahnya sudah jelas bagi pembaca. Tidak perlu menambah fungsi atau struktur proyek untuk hitungan sekecil ini.

## 5. String mengubah representasi untuk kebutuhan teks

**Tujuan kecil** · Bedakan konversi ke teks dari pemulihan masukan asli.

Pada berkas percobaan terpisah, coba arah sebaliknya berikut.

```js
const quantity = 7;
const label = String(quantity);
console.log(label);
console.log(typeof label);
```

`String` memakai huruf `S` besar dan dipanggil dengan satu argumen. Pemanggilan ini menghasilkan string dari nilai yang diberikan. Dua baris output adalah `7` dan `string`. Ini berguna ketika sebuah batas antarsistem meminta teks. `console.log` sendiri sudah dapat menampilkan number, sehingga untuk cetak biasa kamu tidak harus mengubahnya menjadi string dahulu.

Konversi tidak selalu menyimpan seluruh bentuk awal. Jalankan percobaan kedua berikut pada berkas yang sudah dikosongkan.

```js
const rackCode = "007";
const numericCode = Number(rackCode);
const restoredText = String(numericCode);
console.log(rackCode);
console.log(restoredText);
```

Prediksi apakah nol di depan kembali. Output adalah `007` lalu `7`. Nilai number 7 tidak menyimpan bentuk penulisan tiga karakter pada masukan awal. Menjadikannya string lagi belum memulihkan informasi yang sudah tidak ada. Jika aplikasi membutuhkan kode rak persis, pertahankan `rackCode` sebagai teks sejak awal.

## 6. NaN adalah hasil numerik yang tidak dapat dipakai sebagai jumlah

**Tujuan kecil** · Amati konversi yang tidak memperoleh nilai angka sesuai tulisan masukan.

Buat percobaan baru dari tiga baris berikut. Tidak ada tugas menghitung huruf dalam kebutuhan jumlah buku.

```js
const invalidQuantity = Number("beras");
console.log(invalidQuantity);
console.log(typeof invalidQuantity);
```

JavaScript menghasilkan `NaN`, kependekan *Not-a-Number*. Itu adalah nilai khusus dalam tipe number. Karena itu, dua baris output adalah `NaN` lalu `number`. Pemeriksaan `typeof` menjawab tipe dasarnya, sedangkan pertanyaan apakah hasil bisa dipakai untuk jumlah memerlukan pemeriksaan tambahan.

Pada contoh ini, `NaN` merupakan nilai hasil operasi. Pemanggilan tidak menghasilkan `SyntaxError` atau menghentikan program. Program dapat terus berjalan dengan hasil yang tidak memenuhi kebutuhan. Menambah 3 pada `NaN` juga menghasilkan `NaN`. Coba dengan menambahkan baris berikut dan jelaskan mengapa output itu perlu diperhatikan sebelum membuat laporan.

```js
console.log(invalidQuantity + 3);
```

Bedakan gejala ini dari salah eja `number("12")`. Dalam konteks latihan, nama huruf kecil itu tidak tersedia dan akan menyebabkan `ReferenceError`. Pesan error dan nilai hasil yang salah memerlukan cara pemeriksaan berbeda.

## 7. Number.isNaN memeriksa hasil konversi

**Tujuan kecil** · Baca hasil Boolean tanpa menggabungkan panggilan dahulu.

Lanjutkan percobaan `invalidQuantity` dengan dua baris berikut.

```js
const conversionFailed = Number.isNaN(invalidQuantity);
console.log(conversionFailed);
```

Titik memilih operasi `isNaN` dari fasilitas `Number`. Kurung memberikan satu nilai yang akan diperiksa. Pemanggilan menghasilkan Boolean `true` tepat ketika nilai tersebut adalah `NaN`. Untuk `invalidQuantity` dari percobaan sebelumnya, cetak tambahannya adalah `true`.

Nama `conversionFailed` menyatakan arti Boolean pada konteks ini. Kita belum membuat percabangan yang menolak data. Saat ini petugas membaca hasil pemeriksaan melalui terminal. Penolakan otomatis berdasarkan kondisi akan dipelajari pada [03.06](../06-kondisi/TEORI.md).

Coba contoh terpisah ini untuk mengetahui apa yang benar-benar diperiksa.

```js
console.log(Number.isNaN("beras"));
console.log(Number.isNaN(Number("beras")));
```

Harapannya `false` lalu `true`. Baris pertama memeriksa string secara langsung. `Number.isNaN` tidak mengonversi string itu menjadi number. Baris kedua melakukan konversi dahulu, lalu memeriksa hasil `NaN`. Untuk membaca kurung bertingkat, selesaikan `Number("beras")` di bagian dalam sebelum memakai hasilnya sebagai argumen pemeriksaan di luar.

Sesudah dua langkah bernama bisa ditelusuri, cocokkan dengan [contoh pembanding](01-contoh-konversi.js).

```sh
node 03-javascript-dasar/04-konversi-tipe/01-contoh-konversi.js
```

Contoh menghasilkan `123`, `15`, lalu `true`. Jelaskan bahwa baris pertama menggabungkan teks, baris kedua menghitung number setelah konversi, dan baris ketiga memeriksa hasil konversi yang gagal.

## 8. Konversi yang berhasil belum membuktikan data sah

Kolom jumlah buku bisa diwajibkan terisi dan hanya menerima jumlah bulat nonnegatif. Aturan itu berasal dari kebutuhan aplikasi. Aturan `Number` mempunyai tujuan lebih umum.

| String masukan | Hasil Number | Hasil Number.isNaN pada hasilnya | Penilaian manusia untuk jumlah wajib bulat nonnegatif |
| --- | --- | --- | --- |
| `"07"` | 7 | false | Memuat jumlah bulat yang diizinkan |
| `"0"` | 0 | false | Jumlah diketahui dan bernilai nol |
| `""` | 0 | false | Belum diisi, perlu ditolak sesuai kontrak |
| `"   "` | 0 | false | Hanya spasi, belum memberi jumlah |
| `"7 unit"` | NaN | true | Tulisan tidak diterima sebagai angka oleh konversi ini |
| `"-2"` | -2 | false | Angka tersedia tetapi melanggar batas jumlah |
| `"2.5"` | 2.5 | false | Angka tersedia tetapi bukan jumlah bulat |

Untuk membuktikan dua baris yang mudah tertukar, ganti seluruh isi salinan percobaan dengan empat baris berikut, simpan dan jalankan.

```js
console.log(Number(""));
console.log(Number("0"));
console.log(Number.isNaN(Number("")));
console.log(Number.isNaN(Number("0")));
```

Output adalah `0`, `0`, `false`, `false`. Jika hanya menyimpan hasil konversi, kamu kehilangan bukti apakah masukan semula kosong atau berisi angka nol. Pertahankan data mentah saat perlu menjelaskan kesalahan. Pemeriksaan kosong, batas dan kebulatan akan diterapkan bertahap bersama operator dan kondisi. Sesi ini memberi bukti untuk memahami mengapa pemeriksaan tersebut diperlukan.

String spasi di sekitar angka, misalnya `"  7  "`, dapat dikonversi menjadi 7. Jangan menyimpulkan bahwa semua teks yang mengandung angka bisa diterima. Coba `"7 unit"` dan bandingkan. Jangan menghapus seluruh huruf secara sembarang untuk membuat input lolos, karena tindakan itu bisa mengubah maksud masukan.

## 9. Diagnosis dan latihan dengan bantuan yang berkurang

Jalankan [berkas diagnosis](02-debug-konversi.js) setelah memprediksi hasil untuk masukan `"18"` ditambah 2.

```sh
node 03-javascript-dasar/04-konversi-tipe/02-debug-konversi.js
```

Output `182` berasal dari penggabungan. Buat salinan diagnosis milikmu, tunjukkan tipe kedua operand, lalu ubah satu langkah agar hasil hitung menjadi number 20. Jalankan lagi, kemudian ganti masukan menjadi `"0"`. Jelaskan letak konversi dan alasan hasil baru mengikuti nilai awal. Pertahankan berkas contoh sebagai pembanding.

Tutup contoh sebelum mengerjakan tiga tingkat berikut.

1. **Membaca.** Prediksi hasil konversi `"05"` lalu penambahan 2, dan bandingkan dengan penggabungan langsung. Tulis nilai serta tipe pada tiap langkah.
2. **Melengkapi.** Buat catatan panjang pita yang diterima sebagai string `"9"`. Susun langkah menafsirkan angka, menambah empat, dan mencetak hasil beserta tipenya. Pilih nama yang membantu pembaca menemukan batas konversi.
3. **Membuat.** Petugas mendapat masukan `"18"` dan tambahan 2. Dalam `mandiri-saya.js` pada folder sesi, cetak total setelah konversi, tipe total, lalu hasil pemeriksaan apakah konversi `"kopi"` menghasilkan NaN. Jika berkas sudah ada, pertahankan pekerjaanmu dan periksa isinya. Keluaran contoh adalah `20`, `number`, `true` pada baris terpisah.

```sh
node 03-javascript-dasar/04-konversi-tipe/mandiri-saya.js
node 03-javascript-dasar/uji-latihan.mjs 03.04
```

Tes mencocokkan tiga baris pada dataset contoh. Untuk menilai penggunaan konsep, tunjukkan pemanggilan konversi, sumber data yang dihitung, dan pemeriksaan terhadap hasil konversi. Pada salinan, ubah masukan menjadi `"0"`, `"04"`, lalu `""`. Prediksi total 2, 6, dan 2. Jelaskan mengapa hasil terakhir belum membuktikan kolom wajib terisi. Pulihkan dataset contoh sebelum menguji berkas utama.

Untuk transfer, buat kebutuhan pengukuran kain dengan masukan panjang pecahan dan satu tambahan. Tentukan sendiri data, satuan, format output dan satu input yang tidak dapat dihitung. Buat dari berkas kosong, simpan tabel jejak, lalu jelaskan mengapa data ini boleh pecahan sementara jumlah buku pada kontrak sebelumnya harus bulat. Latihan ini belum perlu fungsi, form browser atau test runner baru.

## 10. Evaluasi dan hubungan ke operator

**Selesai jika** kamu dapat menunjukkan tipe masukan dan hasil, memprediksi penggabungan maupun penjumlahan, memeriksa NaN pada nilai yang tepat, dan menjelaskan satu kasus ketika konversi berhasil tetapi data tetap tidak sah. Perlihatkan perubahan hasil ketika hanya masukan yang diganti. Menuliskan angka jawaban secara tetap belum menunjukkan proses konversi.

**Remedial** · Kembali ke [tipe data](../02-nilai-dan-tipe/TEORI.md) jika kutip dan `typeof` masih tertukar. Gunakan nama antara dari subbab 3 saat kesulitan membaca panggilan bertingkat. Catat prediksi, hasil, perbaikan serta tingkat bantuan dalam [jurnal](../../30-progres-belajar/JURNAL.md). [Tutor](../../30-progres-belajar/TUTOR.md) memberi petunjuk konsep sebelum kode.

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

**Rujukan** · [R08](../../.internal/research/REFERENSI.md#r08), [R11](../../.internal/research/REFERENSI.md#r11). [MDN · Number](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/Number), [MDN · Number.isNaN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/isNaN), [MDN · String](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/String).
