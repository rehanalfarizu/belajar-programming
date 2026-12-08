# 03.11 — Kelompokkan properti dalam object

**Tujuan** · Menyimpan satu data yang memiliki beberapa nama properti, membaca nilainya dengan notasi titik atau kurung siku, lalu memakai nilainya tanpa mengubah object masukan.

**Prasyarat** · [03.10 — Proses daftar dengan array](../10-array/TEORI.md) untuk membandingkan daftar berurutan dengan data bernama, serta [03.09 — Fungsi dan `return`](../09-fungsi/TEORI.md) untuk mengembalikan hasil hitung. Kamu juga sudah memakai number, `const`, `console.log`, dan operator aritmetika.

**Peran berkas** · [TEORI.md](TEORI.md) adalah bacaan dan tutorial. [Contoh pembanding](01-contoh-objek.js) menunjukkan akses dot/kurung siku dan jumlah akhir. [Contoh diagnosis](02-debug-objek.js) memiliki ejaan property yang sengaja keliru. `percobaan-saya.js` dan `mandiri-saya.js` adalah berkas milikmu; keduanya tidak dibuat atau diisi otomatis oleh materi. Tes lama [uji.test.mjs](uji.test.mjs) memeriksa fungsi pada `latihan.mjs`, bukan berkas mandirimu.

## 1. Kapan satu object lebih cocok daripada array?

Petugas gudang menerima satu baris barang: nama barang, harga satu unit, dan jumlah unit. Ketiga nilai itu saling menjelaskan satu barang, tetapi masing-masing punya arti berbeda. Array mengelompokkan nilai berdasarkan urutan dan indeks, misalnya `["Buku", 2000, 3]`; orang yang membaca harus mengingat bahwa indeks 1 berarti harga dan indeks 2 berarti jumlah. Object menyimpan data dengan nama yang menjelaskan perannya, sehingga bagian kode dapat meminta `unitPrice` atau `quantity`.

Object adalah nilai JavaScript yang mengelompokkan pasangan properti dan nilai. Properti adalah bagian data bernama di dalam object; misalnya `quantity` adalah nama properti dan `3` nilainya. Kartu inventaris dapat membantu membayangkan label dan isi, tetapi komputer tidak membuat kartu fisik. Program mencari sebuah nama properti pada nilai object.

Pilih array saat posisi dan urutan elemen penting; pilih object saat setiap nilai punya nama atau peran berbeda. Dua bentuk itu dapat digabungkan kemudian, misalnya object barang di dalam array daftar barang. Pada sesi ini setiap object mengikuti kontrak sederhana yang ditulis di soal. Object JavaScript tidak otomatis memvalidasi bahwa semua properti wajib ada atau bahwa nilainya bermakna.

## 2. Buat object literal dari berkas kosong

Buat `percobaan-saya.js` baru di `03-javascript-dasar/11-object`. Ketik kode berikut sebagai seluruh isi berkas.

```js
const product = {
  name: "Buku",
  unitPrice: 2000,
  quantity: 3
};

console.log(product.name);
```

`const` mengikat nama `product` ke nilai object. Kurung kurawal membuka dan menutup object literal, yaitu cara menulis sebuah nilai object langsung di kode. Di dalamnya, setiap nama seperti `name` disebut key ketika dipakai untuk menamai properti. Titik dua memisahkan key dan nilai; koma memisahkan satu pasangan properti dari pasangan berikutnya. Koma setelah properti terakhir boleh dihilangkan seperti di sini.

Ketika object literal berada di sebelah kanan `=`, kurung kurawal itu membentuk nilai object. Kurung kurawal juga dapat membatasi blok kode, misalnya badan fungsi atau `if`; maknanya diketahui dari posisi dan sintaks di sekelilingnya. Pada contoh ini, tanda `=` dan `const product` menunjukkan bahwa kurung kurawal memulai nilai yang disimpan.

Sebelum menjalankan, prediksi teks yang dicetak dan jelaskan properti apa yang dipilih. Simpan dengan **⌘S**, lalu dari akar akademi jalankan:

```sh
node 03-javascript-dasar/11-object/percobaan-saya.js
```

Keluaran yang diharapkan:

```text
Buku
```

Ubah hanya nilai `name` menjadi `"Pensil"`, prediksi keluaran, simpan, dan jalankan lagi. Pulihkan `"Buku"` sebelum melanjutkan. Perubahan nilai properti tidak mengubah ejaan key `name`.

## 3. Baca key tetap dengan notasi titik

Tambahkan dua baris berikut setelah `console.log(product.name);`; jangan mengganti seluruh isi berkas.

```js
console.log(product.unitPrice);
console.log(product.quantity);
```

Titik pada `product.unitPrice` memilih properti yang namanya tertulis langsung setelah titik. Nama setelah titik harus berupa nama identifier yang sah, bukan teks yang dihitung dari variabel. JavaScript mencari properti bernama persis `unitPrice`; huruf besar-kecil penting, jadi `unitPrice` dan `unitprice` berbeda.

Prediksi ketiga baris lalu jalankan lagi. Keluaran:

```text
Buku
2000
3
```

Untuk menghitung nilai seluruh barang, tambahkan satu baris lagi:

```js
console.log(product.unitPrice * product.quantity);
```

Prediksi hasil perkalian sebelum menjalankan. Operator `*` mengambil nilai number yang dibaca dari kedua properti, yaitu `2000` dan `3`, lalu menghasilkan `6000`. Object tidak melakukan perkalian sendiri; ekspresi di luar object memakai nilai yang dibaca darinya.

## 4. Pilih properti berdasarkan nilai variabel

Notasi titik tepat ketika nama property sudah diketahui saat menulis kode. Jika nama dipilih oleh data atau variabel, gunakan kurung siku. Tambahkan baris berikut setelah deklarasi `product`, sebelum semua baris `console.log`.

```js
const key = "quantity";
console.log(product[key]);
```

Ekspresi di dalam `[]` dievaluasi lebih dahulu. Variabel `key` berisi string `"quantity"`, maka pembacaan `product[key]` memilih properti `quantity` dan menghasilkan `3`. Tanda kurung siku bukan karakter tambahan pada nama properti; kurung itu meminta JavaScript menggunakan nilai ekspresi di dalamnya sebagai nama yang dicari.

Bandingkan tiga ekspresi berikut:

```js
product.quantity
product["quantity"]
product[key]
```

Dua yang pertama memilih properti bernama `quantity`; yang ketiga juga memilihnya selama nilai `key` adalah `"quantity"`. Sebaliknya, `product.key` meminta properti yang secara harfiah bernama `key`. Ia tidak membaca variabel `key`. `product["unit price"]` juga dapat memilih key yang mengandung spasi, sedangkan notasi titik tidak dapat ditulis seperti itu.

Prediksi nilai `product[key]` bila nilai `key` diganti menjadi `"name"`. Ubah hanya string tersebut, simpan, jalankan, lalu pulihkan `"quantity"`. Perubahan variabel mengubah properti yang dipilih, bukan isi object.

## 5. Nama yang salah tidak memilih properti yang dimaksud

Object sederhana ini memiliki key `name`, `unitPrice`, dan `quantity`. Jika program meminta nama lain seperti `product.quanity`, pembacaan itu tidak menemukan properti bernama `quanity`, sehingga hasil contoh ini adalah `undefined`. Nilai ini berbeda dari angka nol: nol adalah number yang sah, sedangkan `undefined` menyatakan bahwa pembacaan tersebut tidak menghasilkan nilai untuk key yang diminta.

Tambahkan dua baris ini di bawah deklarasi `product` untuk menguji:

```js
console.log(product.quanity);
console.log(product.unitPrice * product.quanity);
```

Sebelum menjalankan, prediksi kedua baris. Baris pertama menampilkan `undefined`. Pada baris kedua, perkalian menerima number `2000` dan nilai `undefined`; hasilnya `NaN`, yaitu number khusus yang menandakan operasi aritmetika tidak menghasilkan angka biasa.

Jangan buru-buru mengubah rumus atau menganggap harga nol. Periksa ejaan key pada definisi dan pada akses. JavaScript object juga dapat menemukan properti melalui mekanisme pewarisan, tetapi itu belum diperlukan dalam latihan ini; contoh hanya memakai nama properti sederhana yang ditetapkan pada object tersebut.

## 6. Ubah properti tanpa mengikat ulang nama `const`

Object yang dideklarasikan dengan `const` masih dapat diubah pada properti yang dimilikinya. Tambahkan baris ini setelah deklarasi:

```js
product.quantity = 0;
console.log(product.quantity);
```

Titik memilih properti `quantity`; tanda `=` pada baris assignment menyimpan nilai baru `0` ke properti itu. `const` mencegah nama `product` diarahkan ulang ke object lain, tetapi tidak membekukan isi object. Ini sama dengan batas yang sudah kamu lihat pada array di sesi sebelumnya.

Simpan, prediksi, dan jalankan. Baris baru mencetak `0`; pembacaan berikutnya pada `product.quantity` juga melihat nilai yang sudah diubah. Jika perhitungan total dijalankan setelah assignment, hasilnya menjadi nol. Untuk tugas utama nanti, kontraknya berbeda: fungsi hanya membaca object masukan dan tidak boleh mengubahnya.

## 7. Pindahkan perhitungan ke fungsi

Fungsi membuat perhitungan dapat dipakai untuk beberapa item. Ganti seluruh isi `percobaan-saya.js` dengan kode ini agar object contoh tidak lebih dulu diubah:

```js
function calculateLineTotal(item) {
  return item.unitPrice * item.quantity;
}

const product = {
  name: "Buku",
  unitPrice: 2000,
  quantity: 3
};

console.log(calculateLineTotal(product));
```

`function` mendeklarasikan fungsi bernama `calculateLineTotal`. Parameter `item` menerima object yang dikirim saat fungsi dipanggil. Titik memilih dua properti bernama tetap. `return` mengirim hasil perkalian kembali kepada pemanggil; ia tidak mencetak hasil. `console.log` di bawah fungsi yang mencetak nilai tersebut.

Saat program berjalan, JavaScript mula-mula mengenali deklarasi fungsi, lalu membentuk nilai `product`, kemudian mengevaluasi pemanggilan `calculateLineTotal(product)`. Object menjadi argumen untuk parameter `item`. Fungsi membaca `2000` dan `3`, mengembalikan `6000`, lalu `console.log` menampilkan hasilnya.

Prediksi keluaran dan jalankan dengan perintah yang sama dari akar akademi. Jika `quantity` adalah `0`, perkalian tetap sah dan mengembalikan `0`. Fungsi ini tidak menulis assignment ke properti, sehingga sesuai kontrak “hanya membaca” untuk input yang valid.

## 8. Baca, prediksi, telusuri, modifikasi, lalu buat

Sebelum melihat kembali kode fungsi, jawab dari ingatan:

1. Properti apa yang dibaca fungsi?
2. Baris mana yang memberikan hasil kepada pemanggil?
3. Berapa hasil untuk harga `3200` dan jumlah `2`?
4. Apakah `return` sama dengan `console.log`?

Tuliskan prediksi dan alasannya. Jalankan `percobaan-saya.js` dengan perintah pada subbab 2. Catat keluaran, lalu telusuri urutan `product` → parameter `item` → dua properti → perkalian → `return` → `console.log`.

Sekarang salin isi berkas ke `jejak-object-saya.js`. Ubah hanya `unitPrice` menjadi `3200` dan `quantity` menjadi `2`. Prediksi keluaran `6400` sebelum menjalankan:

```sh
node 03-javascript-dasar/11-object/jejak-object-saya.js
```

Periksa apakah object berubah sesudah fungsi dipanggil. Pada salinan yang sama, simpan kedua nilai object sebelum dan sesudah pemanggilan, lalu tampilkan; jelaskan mengapa hasil hitung tidak mengharuskan fungsi mengubah input. Setelah itu buat program baru sesuai kontrak berbeda pada latihan mandiri, bukan sekadar mengganti angka lagi.

## 9. Debugging: perbaiki nama yang dibaca

Buat `diagnosis-object-saya.js` baru supaya contoh pembanding tidak perlu diubah. Mulai dari berkas kosong dan ketik:

```js
const product = {
  unitPrice: 2000,
  quantity: 3
};

const total = product.unitPrice * product.quanity;
console.log(total);
```

Prediksi keluaran sebelum menjalankan. Dari akar akademi, jalankan:

```sh
node 03-javascript-dasar/11-object/diagnosis-object-saya.js
```

Gejalanya adalah `NaN`. Buat hipotesis dengan menuliskan nilai kedua operand perkalian: harga `2000`, sedangkan `product.quanity` menghasilkan `undefined`. Bandingkan ejaan pada object dengan ejaan pada akses. Ubah hanya `quanity` menjadi `quantity`, simpan, dan jalankan lagi; hasil yang diharapkan `6000`.

Jika memakai debugger VS Code, pasang breakpoint pada baris perkalian. Periksa nama properti dan nilai setiap operand sebelum operasi. Perbaikan dianggap teruji ketika hasil berubah menjadi `6000` dan jejak menunjukkan nilai `2000` serta `3`, bukan sekadar ketika pesan error tidak muncul.

## 10. Praktik terbimbing: hitung ukuran paket

Buat `praktik-object-saya.js` dari berkas kosong di folder sesi. Petugas pengiriman mencatat satu paket dengan label, lebar, dan tinggi dalam satuan sentimeter. Program perlu menampilkan label dan luas sisi depan. Buat object karena setiap nilai memiliki arti berbeda; belum perlu menangani paket tiga dimensi.

Ketik ini sebagai seluruh isi awal:

```js
const parcel = {
  label: "Kotak A",
  width: 4,
  height: 3
};

console.log(parcel.label);
```

Prediksi lalu jalankan dari akar akademi:

```sh
node 03-javascript-dasar/11-object/praktik-object-saya.js
```

Keluaran awal adalah `Kotak A`. Berikutnya, tambahkan baris `console.log(parcel.width);` setelahnya. Prediksi lalu jalankan lagi; baris kedua menjadi `4`.

Terakhir tambahkan `console.log(parcel.width * parcel.height);`. Telusuri nilai dari kedua properti dan prediksi hasil `12` sebelum menjalankan. Setelah itu, ubah tinggi menjadi `0` pada salinanmu. Jelaskan apakah luas menjadi nol dan mengapa object masih punya tiga properti.

Untuk mencoba notasi kurung siku, tambahkan `const dimension = "height";` setelah deklarasi, lalu cetak `parcel[dimension]`. Prediksi sebelum menjalankan. Nama variabel `dimension` berisi key yang dipilih; ia tidak mengubah object. Jangan menyalin jawaban latihan mandiri ke berkas praktik.

## 11. Latihan mandiri: hitung satu baris barang

Gudang menerima object satu item dengan dua properti wajib: `unitPrice` dan `quantity`. Buat `mandiri-saya.js` dari berkas kosong di folder sesi dan tulis fungsi `calculateLineTotal(item)` yang mengembalikan harga total satu baris. Kontrak input: kedua properti sudah tersedia dan berupa bilangan bulat nonnegatif. Input pada tugas ini valid; validasi properti hilang, tipe salah, dan angka di luar rentang aman belum menjadi tujuan sesi.

Program harus mencetak hasil dua pemanggilan berikut dalam urutan ini:

1. `{ unitPrice: 3200, quantity: 2 }` menghasilkan `6400`.
2. `{ unitPrice: 400, quantity: 0 }` menghasilkan `0`.

Fungsi wajib membaca `item.unitPrice` dan `item.quantity`, mengembalikan number, serta tidak mengubah object input. Kasus kedua membuktikan bahwa jumlah nol adalah nilai sah, bukan data yang harus diabaikan. Untuk memeriksa perubahan atau ketidakberubahan isi object, gunakan salinan uji terpisah agar keluaran utama tetap tepat dua baris.

**Kriteria penerimaan**

- `mandiri-saya.js` memiliki fungsi bernama `calculateLineTotal(item)` dan dua pemanggilan sesuai data serta urutan di atas.
- Fungsi mengembalikan hasil perkalian; ia tidak mencetak dari dalam fungsi.
- Output program tepat dua baris: `6400`, lalu `0`.
- Fungsi tidak mengubah property pada object yang diterima.
- Kamu dapat menjelaskan arti `item.unitPrice`, `item.quantity`, dan alasan `return` dipakai.

Sebelum menjalankan, tulis prediksi dan alasan. Simpan, lalu dari akar akademi jalankan:

```sh
node 03-javascript-dasar/11-object/mandiri-saya.js
```

## 12. Periksa hasil dan bukti yang dikumpulkan

Dari akar akademi, periksa keluaran pada berkas yang kamu buat:

```sh
node 03-javascript-dasar/uji-latihan.mjs 03.11
```

Pemeriksa menjalankan `mandiri-saya.js` dan membandingkan stdout dengan dua hasil contoh. Lulus keluaran belum membuktikan bahwa fungsi membaca property yang benar, mengembalikan nilai dari dalam fungsi, atau tidak mengubah input. Tinjau source, telusuri satu kasus, lalu pada salinan terpisah bandingkan isi object sebelum dan sesudah pemanggilan. Jangan menambah cetakan tambahan ke berkas mandiri karena akan mengubah kontrak dua baris.

Tes lama `node --test 03-javascript-dasar/11-object/uji.test.mjs` menjalankan fungsi dari `latihan.mjs`, bukan `mandiri-saya.js`. Starter lama masih berisi TODO; selama TODO itu belum dikerjakan, kegagalan tes menunjukkan starter belum selesai dan tidak menilai karya mandirimu. Jangan menyalin jawaban ke starter lama atau menyebut hasil tes itu sebagai bukti tugas baru.

**Selesai jika** · Kamu dapat memilih array atau object berdasarkan kebutuhan data, membaca key tetap dan key dari variabel, menelusuri hasil `undefined` pada salah eja, serta membuat fungsi yang mengembalikan hitungan tanpa mengubah input. Catat prediksi, kode, output, jejak, dan bantuan yang dipakai dalam [jurnal](../../30-progres-belajar/JURNAL.md). Jurnal adalah bukti proses, bukan penilaian kemampuan otomatis.

**Remedial** · Jika hasil berbeda, tuliskan key yang didefinisikan dan yang dibaca berdampingan, lalu gunakan [petunjuk bertahap](../../30-progres-belajar/TUTOR.md). Jangan mengganti banyak bagian sekaligus.

**Langkah berikutnya** · [Mini Project katalog](03-mini-project-katalog.md).

**Rujukan** · [R18](../../.internal/research/REFERENSI.md#r18) mendukung sintaks object, properti, dan cara akses. [R17](../../.internal/research/REFERENSI.md#r17) dipakai hanya untuk membandingkan array berindeks dengan data bernama.
