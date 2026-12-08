# 03.07 — Ulangi pekerjaan dengan for

**Tujuan** · Telusuri urutan penghitung dan akumulator, termasuk pengujian pertama, putaran terakhir serta kasus tanpa putaran.

**Prasyarat** · [03.06 — Kondisi](../06-kondisi/TEORI.md). Kamu dapat membaca perbandingan, blok, assignment dan urutan cetak. Nilai jumlah putaran pada latihan merupakan bilangan bulat nonnegatif yang kecil.

[Contoh](01-contoh-akumulator.js) menjadi pembanding setelah percobaan. [Diagnosis](02-debug-akumulator.js) memiliki kesalahan jumlah putaran. Simpan karya lama dan ketik tutorial baru pada file yang disebutkan. Pelajari satu subbab dahulu.

## 1. Mengapa pekerjaan berulang membutuhkan aturan?

Petugas menerima dua buku setiap hari selama tiga hari. Menulis tiga penambahan secara terpisah dapat memberi hasil, tetapi ketika jumlah hari berubah, ia harus mengubah banyak bagian instruksi. Kita ingin menyatakan pekerjaan satu hari dan aturan berapa kali pekerjaan itu diulang.

Loop adalah instruksi pengulangan. Satu putaran disebut iterasi. Pada contoh ini, penghitung menyatakan hari keberapa yang sedang diproses. Keputusan melanjutkan loop dapat memakai perbandingan yang telah kamu pelajari. Loop `for` menyatukan nilai awal penghitung, kondisi lanjut dan pembaruannya dalam satu kepala instruksi.

Bayangkan daftar tiga kotak yang ditandai satu per satu. Setelah kotak terakhir, pekerjaan berhenti. Analogi membantu menunjukkan jumlah langkah. Program tetap perlu kondisi dan pembaruan yang benar. Membuat loop tidak dengan sendirinya menjamin pekerjaan akan berakhir atau jumlahnya sesuai kebutuhan.

## 2. Amati penghitung sebelum mengumpulkan hasil

Di Explorer, buat berkas kosong `tutorial-for-saya.js` di `03-javascript-dasar/07-perulangan-for`. Jika sudah ada, pilih nama baru dan sesuaikan perintah. Ketik contoh berikut.

```js
for (let day = 1; day <= 3; day = day + 1) {
  console.log(day);
}
```

`for` adalah keyword pengulangan. Kurung biasa mengapit tiga bagian kepala loop. Dua titik koma di dalam kurung memisahkan bagian awal, kondisi dan pembaruan. `let day = 1` memberikan nilai awal sekali. `day <= 3` diuji sebelum badan. `day = day + 1` memperbarui penghitung sesudah badan selesai. Kurung kurawal membatasi pekerjaan yang diulang, yaitu satu cetak pada contoh ini.

Prediksi baris yang akan muncul. Simpan dengan **⌘S** lalu jalankan dari akar akademi pada terminal VS Code.

```sh
node 03-javascript-dasar/07-perulangan-for/tutorial-for-saya.js
```

Hasilnya 1, 2 dan 3 pada tiga baris. Number 4 tidak dicetak karena kondisi `4 <= 3` sudah salah sebelum badan berikutnya. Kepala `for` ditulis dalam urutan awal, kondisi, pembaruan, tetapi eksekusinya berulang melalui kondisi, badan dan pembaruan sesudah inisialisasi awal.

```text
Beri day nilai 1 satu kali
Periksa day <= 3
Jika benar, jalankan badan lalu perbarui day
Kembali memeriksa kondisi
Jika salah, lanjut setelah loop
```

## 3. Jejak harus memuat pengujian yang gagal

Telusuri contoh cetak hari tadi sebelum mengubah kodenya.

| Tahap | day saat kondisi diuji | Kondisi | Output badan | day setelah pembaruan |
| --- | --- | --- | --- | --- |
| Pertama | 1 | true | 1 | 2 |
| Kedua | 2 | true | 2 | 3 |
| Ketiga | 3 | true | 3 | 4 |
| Berhenti | 4 | false | Tidak ada | Pembaruan tidak dijalankan lagi |

Ada tiga putaran badan, empat pengujian kondisi dan tiga pembaruan. Pengujian terakhir penting untuk membuktikan sebab berhenti. Jika hanya mencatat nilai yang tercetak, kamu belum memperlihatkan nilai penghitung ketika badan ditolak.

Ubah batas 3 menjadi 1 pada berkas tutorial, simpan dan jalankan. Prediksi satu baris 1. Kemudian gunakan batas 0. Kondisi awal `1 <= 0` salah, sehingga tidak ada output badan. Nilai awal tidak otomatis menjamin satu putaran terjadi. Pulihkan batas 3 setelah mencatat hasil.

## 4. Akumulator menyimpan hasil yang bertambah

Akumulator adalah variabel penampung hasil yang diperbarui pada tiap putaran. Untuk penjumlahan barang masuk, nilai awal 0 menyatakan belum ada barang dari hari yang diproses. Kita memerlukan nama terpisah dari penghitung karena “hari keberapa” dan “berapa buku terkumpul” menjawab pertanyaan berbeda.

Ganti seluruh isi berkas tutorial dengan dua baris berikut.

```js
let total = 0;
console.log(total);
```

Prediksi hasil dan jalankan. Nol belum menyatakan tiga hari sudah selesai. Ia adalah keadaan sebelum penambahan. Di antara deklarasi dan cetak, tambahkan loop berikut.

```js
for (let day = 1; day <= 3; day = day + 1) {
  total = total + 2;
}
```

Program lengkap sekarang menjadi berikut.

```js
let total = 0;
for (let day = 1; day <= 3; day = day + 1) {
  total = total + 2;
}
console.log(total);
```

Baris assignment membaca total lama, menambah dua, lalu memberikan hasil ke nama `total`. Deklarasi total berada sebelum loop agar nilainya bertahan di antara putaran serta dapat dibaca setelah blok. Cetak berada setelah loop sehingga hanya menghasilkan satu laporan akhir. Prediksi 6 dan buktikan melalui eksekusi.

| Saat | total sebelum | Pekerjaan | total sesudah |
| --- | --- | --- | --- |
| Sebelum hari pertama | 0 | Belum menambah | 0 |
| Hari 1 | 0 | Tambah 2 | 2 |
| Hari 2 | 2 | Tambah 2 | 4 |
| Hari 3 | 4 | Tambah 2 | 6 |
| Kondisi gagal pada hari 4 | 6 | Lewati badan | 6 |

Pernyataan “setelah sejumlah hari selesai, total memuat dua kali jumlah hari itu” merupakan invarian, yaitu hubungan yang tetap benar pada titik tertentu setiap putaran. Pada awal, nol hari selesai dan total nol. Setiap penambahan menjaga hubungan itu. Kata invarian membantu memeriksa alasan loop benar, bukan sekadar mencocokkan angka akhir.

## 5. Letak deklarasi dan cetak mengubah kebutuhan yang dipenuhi

Buat `diagnosis-for-saya.js` di folder sesi dengan nama baru jika diperlukan. Ketik contoh salah berikut.

```js
for (let day = 1; day <= 3; day = day + 1) {
  let total = 0;
  total = total + 2;
  console.log(total);
}
```

Simpan dan jalankan dari akar.

```sh
node 03-javascript-dasar/07-perulangan-for/diagnosis-for-saya.js
```

Prediksi output 2 sebanyak tiga kali. Deklarasi di badan membuat penampung baru pada setiap putaran. Program tidak membawa total hari sebelumnya ke penambahan berikutnya. Untuk laporan kumulatif, pindahkan deklarasi ke sebelum loop. Jika hanya laporan akhir yang dibutuhkan, pindahkan cetak ke setelah loop juga.

Pada salinan diagnosis yang sudah diperbaiki, letakkan cetak di badan sementara deklarasi tetap di luar. Sekarang hasilnya 2, 4, 6, yang merupakan laporan sementara tiap hari. Kedua penempatan cetak dapat berguna untuk kebutuhan berbeda. Jelaskan mana yang diminta pengguna sebelum memilihnya.

## 6. Batas inklusif dan eksklusif menentukan jumlah putaran

Penomoran dari 1 sampai 4 memakai `<= 4` dan memberi empat putaran. Penomoran dari 0 sampai kurang dari 4 memakai `< 4` dan juga memberi empat putaran. Gabungan awal 0 dengan `<= 4` memberi lima putaran. Kesalahan satu langkah seperti ini sering disebut *off-by-one*.

Ganti seluruh isi berkas tutorial untuk membandingkan dua bentuk berikut.

```js
for (let trip = 1; trip <= 4; trip = trip + 1) {
  console.log(trip);
}
```

Prediksi 1, 2, 3, 4. Sesudah mengamati, ganti seluruh isi dengan versi kedua.

```js
for (let trip = 0; trip < 4; trip = trip + 1) {
  console.log(trip);
}
```

Hasilnya 0,1,2,3. Jumlah baris sama, tetapi label penghitung berbeda. Penomoran nol akan berguna untuk indeks koleksi. Pada sesi ini, pilih salah satu bentuk dan buktikan jumlah putarannya melalui tabel. Jangan mengganti awal atau pembanding tanpa meninjau pasangan keduanya.

## 7. Pembaruan penghitung perlu bergerak menuju kondisi berhenti

`day = day + 1` membaca nilai lama sebelum menambahkan satu, seperti assignment pada sesi variabel. Pembaruan ini membuat day akhirnya melewati batas 3. `let` mengizinkan pembaruan. Menggunakan const pada penghitung yang ditugaskan ulang akan menimbulkan TypeError ketika pembaruan dicoba.

Ketiga bagian kepala `for` dapat dihilangkan dalam syntax bahasa pada kebutuhan tertentu, tetapi dua pemisah titik koma tetap menyusun kepala. Tutorial ini menulis semuanya agar kemajuan loop terlihat. Menghilangkan pembaruan atau membuatnya bergerak menjauhi batas dapat menyebabkan loop terus berjalan. Jangan menjalankan variasi itu sebelum bisa membuktikan kondisi akhirnya. Jika program sendiri tidak berhenti, tekan **Ctrl+C** pada terminal.

Nama `day` yang dideklarasikan melalui let di kepala for dibatasi oleh wilayah loop. Membacanya sesudah loop bukan cara mencetak jumlah hari selesai. Simpan informasi yang memang diperlukan di wilayah yang sesuai seperti `total`. Penggunaan closure bersama penghitung akan dipelajari sesudah fungsi dan scope lebih lanjut.

## 8. Gunakan debugger untuk melihat satu putaran

Buka `tutorial-for-saya.js`, lalu ganti seluruh isinya kembali dengan program akumulator lengkap pada subbab 4, dimulai dari `let total = 0;` sampai `console.log(total);`. Simpan. Jangan memakai isi terakhir cetak trip dari subbab 6. Jalankan sekali untuk membuktikan output 6 sebelum membuka debugger. Klik margin kiri nomor baris `total = total + 2;` untuk membuat breakpoint, yaitu titik berhenti sementara bagi debugger. Buka **Run and Debug**, pilih **Debug file JavaScript yang aktif** dan mulai. Pastikan tab aktif adalah berkas yang akan diperiksa.

Saat berhenti, panel Variables memperlihatkan nilai sebelum baris yang ditunjuk dijalankan. Gunakan **Step Over** untuk menjalankan satu langkah. Bandingkan total sebelum/sesudah penambahan dan day sebelum/sesudah pembaruan. Teruskan sampai putaran terakhir lalu hentikan sesi. Catat tindakan serta nilai yang benar-benar terlihat. Jika debugger belum dapat dioperasikan, gunakan tabel jejak dan cetak sementara, lalu catat batas observasi GUI.

Perbandingan debugger dan tabel memperlihatkan apakah model urutanmu sesuai program. Jangan menuliskan pengamatan debugger yang belum kamu lakukan sebagai bukti sendiri.

## 9. Praktikum kurir dan pemeriksaan logika

Kurir melakukan empat perjalanan yang masing-masing 3 kilometer. Buat `mandiri-saya.js` pada folder sesi dari kosong jika belum ada. Pertahankan pekerjaan lama. Gunakan loop for dan akumulator, lalu cetak satu total setelah loop. Data acuan menghasilkan 12.

```sh
node 03-javascript-dasar/07-perulangan-for/mandiri-saya.js
node 03-javascript-dasar/uji-latihan.mjs 03.07
```

Tes mencocokkan satu baris 12. Untuk membuktikan loop, tunjukkan kepala pengulangan, penampung hasil, letak cetak dan jejak kondisi gagal. Salin pekerjaan menjadi `variasi-for-saya.js` dengan nama baru jika sudah ada. Jalankan salinan dengan `node 03-javascript-dasar/07-perulangan-for/variasi-for-saya.js`. Ubah hanya data jumlah perjalanan pada salinan.

| Perjalanan | Jarak per perjalanan | Total | Putaran badan |
| --- | --- | --- | --- |
| 4 | 3 | 12 | 4 |
| 1 | 3 | 3 | 1 |
| 0 | 3 | 0 | 0 |

Prediksi hasil sebelum tiap eksekusi. Sisa total 0 untuk nol perjalanan berasal dari nilai awal yang tetap karena badan tidak masuk. Kode yang hanya mencetak 12 belum memenuhi kebutuhan perhitungan berulang.

Jalankan [diagnosis bawaan](02-debug-akumulator.js) dengan `node 03-javascript-dasar/07-perulangan-for/02-debug-akumulator.js`. Pembanding `< 4` pada penomoran awal 1 melewatkan satu perjalanan. Catat hasil 9, perbaiki pada salinan dan buktikan 12 untuk empat perjalanan serta 3 untuk satu perjalanan. Jika berkas sudah diperbaiki sebelumnya, ulangi gejala pada diagnosis milikmu.

Untuk transfer, pengelola menata label rak bernomor dari 1 sampai batas yang dipilih. Buat file baru yang mencetak satu label nomor per baris menggunakan for. Tentukan batas sendiri, uji batas 1 dan 0, serta jelaskan mengapa kebutuhan ini mencetak di badan sementara laporan kurir mencetak setelah loop. Jangan menyalin program total karena keluaran yang diminta berbeda.

**Selesai jika** kamu dapat memisahkan penghitung dan akumulator, menelusuri pengujian terakhir, menentukan jumlah putaran, menunjukkan kasus nol, dan membuat pengulangan pada kebutuhan berbeda. Catat prediksi, hasil, diagnosis, keterbatasan debugger serta bantuan dalam [jurnal](../../30-progres-belajar/JURNAL.md).

**Remedial** · Mulai dari satu putaran dengan satu cetak penghitung. Tambahkan total setelah urutannya jelas. [Tutor](../../30-progres-belajar/TUTOR.md) memberi petunjuk bagian kepala yang perlu diperiksa dahulu.

<details>
<summary>Kontrak dan tes latihan sebelumnya</summary>

Simpan pekerjaan lama di tempatnya jika kamu pernah menggunakan starter ini. Jalur utama memakai pemeriksaan hasil pada berkas `.js` milikmu.

Jarak satu perjalanan adalah `3` kilometer. Hitung total dari `4` perjalanan menggunakan `for` dan akumulator. Input tetap positif. Cetak hanya total. Ubah sementara jumlah menjadi nol untuk memeriksa kasus kosong, lalu pulihkan empat. Jalankan `node 03-javascript-dasar/07-perulangan-for/latihan.mjs`, lalu tes di bawah.

```sh
node --test 03-javascript-dasar/07-perulangan-for/uji.test.mjs
```

Tes memeriksa hasil latihan. Pada starter, kegagalan adalah tanda pekerjaan belum selesai. Simpan perubahan sebelum menjalankan tes lagi.

</details>

**Langkah berikutnya** · [03.08 — Hentikan loop pada kondisi yang tepat](../08-perulangan-while/TEORI.md).

**Rujukan** · [R14](../../.internal/research/REFERENSI.md#r14), [R15](../../.internal/research/REFERENSI.md#r15). [MDN · for](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for).
