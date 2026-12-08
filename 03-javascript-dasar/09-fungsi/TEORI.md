# 03.09 — Pisahkan hitungan ke dalam fungsi

**Tujuan** · Bangun pekerjaan bernama, telusuri parameter dan argumen, lalu gunakan nilai return untuk perhitungan berikutnya.

**Prasyarat** · [03.08 — Pengulangan dan kondisi berhenti](../08-perulangan-while/TEORI.md). Kamu sudah dapat membaca deklarasi, ekspresi, blok serta keputusan. Kurung pemanggilan pada console.log telah dipakai sejak program pertama.

[Contoh harga](01-contoh-fungsi.js) menjadi pembanding setelah tutorial. [Diagnosis](02-debug-fungsi.js) membedakan cetak dari nilai yang diterima pemanggil. Pertahankan pekerjaan lama dan ikuti nama baru untuk tutorial. Satu subbab dapat dipelajari dahulu sebelum meneruskan.

## 1. Mengapa pekerjaan diberi nama?

Petugas perlu menghitung kursi tersisa dari kapasitas dan jumlah dipesan untuk beberapa sesi. Menyalin rumus dapat dilakukan pada program kecil. Ketika aturan yang sama dipakai lagi, fungsi memberi nama pada pekerjaan itu, menerima masukan dan dapat memberikan hasil untuk dipakai pemanggil.

Fungsi bukan hanya cara memendekkan kode. Ia menetapkan satu batas pekerjaan yang dapat dibaca, dipanggil dan diperiksa sendiri. Untuk satu ekspresi yang hanya muncul sekali, menulis perhitungan langsung dapat cukup. Gunakan fungsi ketika nama, penggunaan ulang atau pengujian satu pekerjaan membantu memahami kebutuhan.

Bayangkan loket yang menerima dua angka lalu memberikan hasil hitung. Orang di luar loket tidak perlu menjalankan setiap langkah sendiri, tetapi perlu memahami kontrak masukan dan hasil. Analogi itu membantu menjelaskan batas. Program tetap menentukan bagaimana nilai diberikan, nama mana yang tersedia dan apakah hasil benar-benar dikembalikan.

## 2. Deklarasi fungsi belum menjalankan badannya

Buat `tutorial-fungsi-saya.js` dari berkas kosong di `03-javascript-dasar/09-fungsi`. Jika sudah ada, pilih nama baru dan sesuaikan perintah. Untuk eksperimen yang disebut pada salinan, buat salinan tutorial bernama `eksperimen-fungsi-saya.js`, dengan nama baru bila diperlukan, dan jalankan `node 03-javascript-dasar/09-fungsi/eksperimen-fungsi-saya.js` setelah disimpan. File tutorial utama tetap dipakai untuk tahap berurutan. Ketik deklarasi berikut.

```js
function showReady() {
  console.log("Siap");
}
```

`function` adalah keyword deklarasi fungsi. `showReady` merupakan nama pekerjaan yang kita pilih. Kurung kosong menyatakan daftar parameter yang belum berisi apa pun. Kurung kurawal membatasi badan, yaitu instruksi yang akan dilakukan ketika fungsi dipanggil. Nama mengikuti aturan identifier yang sudah kamu pelajari dan menggunakan camelCase untuk keterbacaan.

Prediksi apakah Siap muncul. Simpan dengan **⌘S**, lalu jalankan dari akar akademi di terminal VS Code.

```sh
node 03-javascript-dasar/09-fungsi/tutorial-fungsi-saya.js
```

Tidak ada output. Deklarasi menyiapkan fungsi, tetapi belum meminta badannya dijalankan. Ini berbeda dari meletakkan console.log langsung pada tingkat utama berkas. Tambahkan satu pemanggilan berikut di bawah kurung kurawal penutup.

```js
showReady();
```

Kurung pada pemanggilan berarti jalankan pekerjaan melalui nama itu. Simpan, prediksi dan jalankan ulang. Sekarang Siap muncul sekali. Tambahkan pemanggilan kedua pada salinan dan jelaskan mengapa badan yang ditulis sekali dapat berjalan dua kali.

## 3. Parameter memberi nama pada masukan tiap panggilan

Kebutuhan berikutnya memakai pesan yang berbeda untuk setiap loket. Ganti seluruh isi berkas tutorial dengan program berikut.

```js
function showMessage(message) {
  console.log(message);
}
showMessage("Rak siap");
showMessage("Loket siap");
```

`message` di dalam deklarasi adalah parameter, nama yang tersedia bagi badan fungsi. String pada masing-masing pemanggilan adalah argumen, nilai yang diberikan untuk panggilan itu. Saat pemanggilan pertama berjalan, parameter message terikat pada string Rak siap. Setelah pekerjaan selesai, panggilan kedua menggunakan masukan Loket siap.

Prediksi dua output dan jalankan. Mengubah argumen mengubah data pekerjaan tanpa mengedit definisi fungsi. Parameter dan argumen berhubungan tetapi mempunyai peran berbeda. Parameter adalah nama pada definisi, sedangkan argumen adalah nilai pada pemanggilan.

Pada salinan, coba `showMessage();` tanpa argumen. Parameter yang tidak memperoleh argumen dalam bentuk ini bernilai undefined, sehingga cetak menampilkannya. Kode dapat selesai tanpa memenuhi kebutuhan pesan loket. Kontrak perlu menyatakan masukan yang wajib diberikan. Parameter default dan daftar masukan lebih lanjut akan dibahas sesuai kebutuhan, sehingga belum perlu menambahnya pada percobaan ini.

## 4. Dua parameter diisi menurut urutan argumen

Ganti seluruh isi tutorial dengan pekerjaan menghitung sisa berikut.

```js
function calculateRemaining(capacity, reserved) {
  return capacity - reserved;
}
console.log(calculateRemaining(10, 4));
```

Koma memisahkan dua parameter. Pada pemanggilan, koma memisahkan dua argumen. Argumen pertama 10 diberikan ke capacity dan kedua 4 ke reserved. Nama parameter tidak otomatis mencari variabel pemanggil yang namanya mirip. Posisi argumen menentukan pasangan pada bentuk pemanggilan ini.

Keyword return pada badan mengakhiri panggilan dan memberikan nilai hasil ekspresi kepada pemanggil. Ekspresi capacity-reserved menghasilkan 6. Pemanggilan calculateRemaining menjadi nilai 6 yang kemudian diberikan sebagai argumen console.log di luar fungsi. Prediksi 6 sebelum mencoba.

| Tahap | Nilai yang tersedia | Pekerjaan |
| --- | --- | --- |
| Pemanggil menyiapkan argumen | 10 dan 4 | Memulai calculateRemaining |
| Badan mulai | capacity 10, reserved 4 | Menghitung selisih |
| Return | 6 | Mengakhiri panggilan dan memberikan hasil |
| Pemanggil lanjut | Hasil 6 | Mencetak 6 |

Ganti argumen menjadi `(4, 10)` pada salinan. Hasilnya-6. JavaScript tetap mengikuti posisi dan operasi yang ditulis, walaupun kebutuhan kursi membatasi pemesanan agar tidak melebihi kapasitas. Kontrak masukan sah pada latihan utama adalah number bulat nonnegatif dengan reserved paling banyak capacity.

## 5. Return dapat dipakai tanpa langsung mencetak

Ganti seluruh isi tutorial dengan versi bernama berikut.

```js
function calculateRemaining(capacity, reserved) {
  return capacity - reserved;
}
const remaining = calculateRemaining(10, 4);
const afterDelivery = remaining + 2;
console.log(afterDelivery);
```

Pemanggil menyimpan nilai 6 pada remaining, lalu memakai nilai itu dalam perhitungan berikutnya. Hasil yang terlihat adalah 8. Return memberi data kepada kode pemanggil, sementara console.log menghasilkan efek tampilan. Memiliki return tidak otomatis menampilkan hasil di terminal.

Cara ini membantu ketika hasil dipakai oleh beberapa bagian program, misalnya laporan dan pemeriksaan batas. Pekerjaan menghitung dapat diuji sebagai nilai tanpa bergantung pada tampilan. Jika suatu fungsi memang bertugas menampilkan pesan seperti showMessage, efek tampilan adalah bagian kontraknya. Pilih peran yang sesuai dan jangan menganggap semua fungsi harus mencetak.

**Modifikasi** · Ganti jumlah reserved menjadi 0, prediksi 12 setelah tambahan dua, lalu buktikan. Ubah kapasitas menjadi 0 dan reserved 0. Jelaskan dari mana nilai 2 pada hasil akhir berasal. Pulihkan data tutorial 10/4 setelah mencatat jejak.

## 6. Cetak di badan belum memberikan hasil hitung kepada pemanggil

Buat `diagnosis-fungsi-saya.js` sebagai berkas baru di folder sesi. Jika sudah ada, pilih nama lain. Ketik contoh salah terhadap kebutuhan fungsi hitung berikut.

```js
function calculateRemaining(capacity, reserved) {
  console.log(capacity - reserved);
}
console.log(calculateRemaining(10, 4));
```

Prediksi dua baris, simpan dan jalankan dari akar.

```sh
node 03-javascript-dasar/09-fungsi/diagnosis-fungsi-saya.js
```

Baris pertama 6 berasal dari cetak di badan. Sesudah fungsi mencapai akhir tanpa return bernilai, pemanggil menerima undefined. Cetak luar menampilkan undefined pada baris kedua. Output angka pertama tidak membuktikan fungsi telah mengembalikan angka itu.

Ganti cetak di badan menjadi return terhadap ekspresi hitung, simpan dan jalankan lagi. Sekarang hanya 6 tercetak dari pemanggil. Tunjukkan lokasi perpindahan nilai. Jangan menghapus cetak luar saja untuk menyembunyikan undefined jika kebutuhan memang meminta nilai kembali.

Pada [diagnosis bawaan](02-debug-fungsi.js), fungsi luas memperlihatkan gejala yang sama. Jalankan `node 03-javascript-dasar/09-fungsi/02-debug-fungsi.js`, pada versi awal prediksi 15 lalu undefined, dan jelaskan hubungan gejalanya dengan contoh sisa. Simpan perbaikan pada salinan milikmu. Jika berkas bawaan sudah diperbaiki selama belajar, gunakan gejala cetak tanpa return pada `diagnosis-fungsi-saya.js` untuk mengulang, sambil mempertahankan perbaikan lama.

## 7. Return menghentikan panggilan pada posisi itu

Ganti seluruh isi `diagnosis-fungsi-saya.js` milikmu dengan program berikut.

```js
function getStatus() {
  return "Selesai";
  console.log("Baris ini tidak dijalankan");
}
console.log(getStatus());
```

Hanya Selesai yang dicetak. Return memberikan nilai dan mengakhiri eksekusi badan untuk panggilan itu. Instruksi sesudahnya pada jalur yang sama tidak dijalankan. Ini berbeda dari break, yang mengakhiri loop terdekat, serta continue, yang melanjutkan putaran loop.

Jika suatu fungsi mempunyai beberapa cabang, pastikan jalur yang membutuhkan hasil memang memberikan hasil. Return tanpa nilai dan badan yang mencapai akhir sama-sama dapat menghasilkan undefined. Jangan menyebarkan return hanya agar nama keyword muncul; telusuri setiap jalur menurut kontrak pekerjaan.

Ada kesalahan penulisan yang perlu diketahui. Ganti seluruh isi `diagnosis-fungsi-saya.js` milikmu dengan contoh berikut.

```js
function calculateRemaining(capacity, reserved) {
  return
    capacity - reserved;
}
console.log(calculateRemaining(10, 4));
```

Prediksi undefined. Baris baru tepat sesudah return membuat aturan penyisipan titik koma memperlakukan return sebagai instruksi tanpa nilai pada contoh ini. Ekspresi selisih tidak menjadi nilai kembali. Letakkan ekspresi pada baris return atau gunakan bentuk pengelompokan yang benar. Pada latihan ini pertahankan `return capacity - reserved;` dalam satu baris.

## 8. Parameter dan nama lokal berada dalam wilayah fungsi

Ganti seluruh isi berkas tutorial dengan program berikut.

```js
let quantity = 2;
function increase(quantity) {
  quantity = quantity + 1;
  return quantity;
}
console.log(increase(quantity));
console.log(quantity);
```

Parameter quantity merupakan pengikatan untuk panggilan fungsi. Ia berbeda dari nama quantity di luar, walaupun ejaannya sama. Argumen membaca nilai number 2 dari luar. Di badan, assignment memperbarui parameter panggilan menjadi 3. Return memberikan 3 kepada pemanggil. Nama quantity luar tetap 2, sehingga output 3 lalu 2.

Scope adalah wilayah tempat suatu nama dapat dipakai. Parameter serta deklarasi lokal dapat digunakan di badan fungsi yang sesuai. Jika nama hasil dibuat dengan const di badan, kode luar tidak dapat membacanya langsung hanya karena nama itu pernah dibuat. Return adalah cara fungsi contoh memberikan hasil kepada pemanggil. Untuk string/number/Boolean pada tahap ini, penjelasan berangkat dari nilai dasar. Object yang dapat dibagi referensinya mempunyai perilaku yang dipelajari pada sesi object dan salinan data.

Gunakan nama parameter yang jelas untuk kebutuhanmu. Dalam contoh ini ejaan yang sama sengaja memperlihatkan dua wilayah. Pada program nyata, nama berbeda dapat mengurangi kebingungan ketika sedang belajar menelusuri. Detail closure dan lexical scope diperdalam pada [05.04](../../05-javascript-lanjutan/04-scope-dan-closure/TEORI.md).

## 9. Telusuri satu pemanggilan dengan debugger

Kembalikan seluruh isi tutorial ke program lengkap pada subbab 5, dengan fungsi calculateRemaining, penyimpanan remaining, tambahan dua serta cetak afterDelivery. Simpan dan pastikan output 8 sebelum memulai debugger. Pasang breakpoint pada baris `const remaining = calculateRemaining(10, 4);` agar debugger berhenti sebelum panggilan. Aktifkan tab tutorial, pilih **Debug file JavaScript yang aktif** pada **Run and Debug**, lalu mulai.

Saat berhenti sebelum pemanggilan, kamu masih berada pada frame pemanggil. Lakukan **Step Into** dahulu sampai masuk ke badan calculateRemaining. Call Stack adalah susunan pemanggilan yang belum selesai. Pilih frame calculateRemaining di sana, lalu baca capacity dan reserved pada panel Variables. Gunakan **Step Over** atau lanjutkan sampai return selesai dan kendali kembali ke pemanggil. Baru amati nilai remaining pada frame pemanggil setelah assignment hasil selesai. Catat yang benar-benar diamati. Jika GUI belum dioperasikan, tabel jejak tetap dapat dipakai dan keterbatasan itu dicatat.

Jalankan [contoh harga](01-contoh-fungsi.js) dengan `node 03-javascript-dasar/09-fungsi/01-contoh-fungsi.js`. Contoh menggunakan nama calculateTotal, dua parameter harga/jumlah, dan perkalian. Dua pemanggilan memberikan 3000 lalu 0. Bedakan nama serta peran parameternya dari tutorial sisa kapasitas; mekanisme panggilan dan return sama.

## 10. Praktikum luas dan pembuktian kontrak fungsi

Panitia memerlukan `calculateArea(width, height)` yang mengembalikan luas persegi panjang dari dua number nonnegatif dalam satuan panjang yang sama. Buat `mandiri-saya.js` dari kosong pada folder sesi jika belum ada. Pertahankan karya lama. Tulis definisi sendiri, lalu cetak hasil dari pemanggil untuk `(3, 5)`, `(0, 5)` dan `(2, 2)`. Hasilnya 15,0 dan 4 pada tiga baris.

```sh
node 03-javascript-dasar/09-fungsi/mandiri-saya.js
node 03-javascript-dasar/uji-latihan.mjs 03.09
```

Pemeriksa mencocokkan stdout dataset tersebut. Untuk membuktikan kontrak fungsi, tunjukkan nama, parameter, ekspresi serta return. Salin pekerjaan menjadi `variasi-fungsi-saya.js` dengan nama lain bila diperlukan dan jalankan melalui `node 03-javascript-dasar/09-fungsi/variasi-fungsi-saya.js`. Ganti argumen tanpa mengganti definisi atau angka jawaban cetak.

| Argumen baru | Nilai kembali yang harus dipakai pemanggil |
| --- | --- |
| `(4, 6)` | 24 |
| `(0, 0)` | 0 |
| `(1.5, 2)` | 3 |

Pada salinan, panggil fungsi untuk dua ruangan dan jumlahkan hasil return sebelum mencetak. Tunjukkan bahwa fungsi memberikan data yang dapat dihitung lagi. Program yang hanya mencetak 15,0 dan 4 dapat lulus stdout contoh, tetapi belum membuktikan fungsi atau return.

Untuk transfer, pengelola membutuhkan fungsi bernama sendiri yang menerima total biaya dan batas anggaran, lalu mengembalikan Boolean apakah biaya masih di dalam anggaran. Tetapkan kontrak number nonnegatif dan satuan yang sama. Uji tepat batas, di bawah, di atas serta nol biaya. Pemanggil mencetak hasil dan menentukan arti keputusan itu. Jelaskan mengapa nilai kembali Boolean tetap dapat dipakai meskipun fungsi luas sebelumnya mengembalikan number. Jangan menambahkan input umum sebelum menentukan kontraknya.

**Selesai jika** kamu dapat memisahkan deklarasi dari pemanggilan, parameter dari argumen, return dari efek tampilan, dan nama lokal dari nama luar, serta memakai hasil fungsi mandiri pada perhitungan baru. Catat source, prediksi, hasil, diagnosis serta bantuan dalam [jurnal](../../30-progres-belajar/JURNAL.md).

**Remedial** · Mulai lagi dari fungsi tanpa parameter dengan satu pemanggilan. Tambah satu parameter setelah urutannya jelas. Gunakan satu hasil bernama ketika panggilan bertingkat membingungkan. [Tutor](../../30-progres-belajar/TUTOR.md) memberi petunjuk konsep sebelum kode.

<details>
<summary>Kontrak dan tes latihan sebelumnya</summary>

Simpan pekerjaan lama di tempatnya jika kamu pernah menggunakan starter ini. Jalur utama memakai pemeriksaan hasil pada berkas `.js` milikmu.

Implementasikan `calculateArea(width, height)` yang mengembalikan luas persegi panjang. Input dua number nonnegatif. Pertahankan nama fungsi dan letakkan perhitungan di dalamnya. `calculateArea(3, 5)` mengembalikan `15` dan salah satu sisi nol memberi `0`. Jalankan `node 03-javascript-dasar/09-fungsi/latihan.mjs`, lalu tes di bawah.

```sh
node --test 03-javascript-dasar/09-fungsi/uji.test.mjs
```

Tes memeriksa hasil latihan. Pada starter, kegagalan adalah tanda pekerjaan belum selesai. Simpan perubahan sebelum menjalankan tes lagi.

</details>

**Langkah berikutnya** · [03.10 — Proses daftar dengan array](../10-array/TEORI.md).

**Rujukan** · [R16](../../.internal/research/REFERENSI.md#r16), [R07](../../.internal/research/REFERENSI.md#r07), [R15](../../.internal/research/REFERENSI.md#r15), [R06](../../.internal/research/REFERENSI.md#r06). [MDN · Functions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Functions), [MDN · return](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/return).
