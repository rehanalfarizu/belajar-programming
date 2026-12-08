# 03.10 — Proses daftar dengan array

**Tujuan** · Membuat daftar nilai, membaca setiap elemen dengan indeks, dan menghitung hasil tanpa melewati batas daftar.

**Prasyarat** · [03.07 — Pengulangan `for`](../07-perulangan-for/TEORI.md), [03.09 — Fungsi dan `return`](../09-fungsi/TEORI.md), serta [03.02 — Nilai dan tipe](../02-nilai-dan-tipe/TEORI.md). Kamu sudah memakai `const`, `let`, number, fungsi, kondisi loop, dan pemanggilan fungsi.

**Peran berkas** · [TEORI.md](TEORI.md) adalah bacaan dan tutorial. [Contoh pembanding](01-contoh-array.js) menunjukkan jumlah akhir; [contoh diagnosis](02-debug-array.js) memiliki batas loop yang sengaja keliru. `mandiri-saya.js` adalah berkas latihanmu, bukan tempat menyalin contoh. Tes lama [uji.test.mjs](uji.test.mjs) memeriksa fungsi pada `latihan.mjs`, bukan berkas mandirimu.

## 1. Mengapa satu daftar lebih berguna daripada banyak nama?

Bendahara menerima beberapa harga dan perlu memeriksanya satu per satu. Kita dapat memberi nama berbeda pada setiap harga, tetapi program harus mengetahui berapa banyak nama yang tersedia dan mengulang instruksi untuk tiap nama. Array mengelompokkan beberapa nilai yang berurutan di bawah satu nama. Program dapat memilih nilai menurut posisinya dan mengulang pekerjaan dengan satu aturan.

Array cocok ketika urutan dan posisi elemen penting, misalnya daftar harga atau jumlah barang. Jika setiap nilai perlu nama bidang seperti `name` dan `price`, object lebih sesuai; kamu akan mempelajarinya pada [03.11](../11-object/TEORI.md). Array bukan tabel yang otomatis memvalidasi isi: pada sesi ini, kontrak kita adalah daftar padat berisi number yang sesuai tugas.

Model rak bernomor membantu membayangkan posisi, tetapi komputer tidak membuat rak fisik untuk setiap nilai. Dalam JavaScript, array adalah jenis object yang memiliki properti indeks dan aturan khusus untuk `length`. Yang perlu dipakai sekarang adalah cara menulis daftar, membaca indeks, dan berhenti pada batasnya.

## 2. Tulis literal array pertama

Buat berkas kosong bernama `tutorial-array-saya.js` di `03-javascript-dasar/10-array`. Jangan mengubah [contoh pembanding](01-contoh-array.js) atau berkas latihan. Ketik kode berikut sebagai seluruh isi berkas.

```js
const prices = [2000, 3500, 1000];
console.log(prices);
```

Tanda `=` mengikat nama `prices` ke nilai di sebelah kanannya. Bentuk `[2000, 3500, 1000]` disebut literal array: kurung siku membuka dan menutup daftar, sedangkan koma memisahkan tiga nilai number. `const` sudah kamu kenal dari sesi variabel; di sini ia menjaga agar nama `prices` tidak diarahkan ke array lain.

Sebelum menjalankan, tulis prediksi bentuk keluaran dan jumlah elemennya. Simpan dengan **⌘S**. Dari akar akademi, jalankan di terminal VS Code:

```sh
node 03-javascript-dasar/10-array/tutorial-array-saya.js
```

Node menampilkan satu array berisi tiga number. Bentuk spasi terminal dapat berbeda dari penulisan sumber, tetapi urutan dan nilainya tetap `2000`, `3500`, `1000`. Dalam literal ini, setiap koma memisahkan elemen berikutnya. Array kosong ditulis `[]`; ia tetap sebuah array, hanya belum mempunyai elemen.

Pada Node.js 24.11.1, keluarannya:

```text
[ 2000, 3500, 1000 ]
```

Ubah hanya nilai kedua menjadi `0`, prediksi, simpan, dan jalankan lagi. Hanya elemen pada posisi itu yang berubah. Pulihkan `3500` sebelum melanjutkan.

## 3. Baca elemen dengan indeks dan batas `length`

Ganti seluruh isi `tutorial-array-saya.js` dengan kode berikut.

```js
const prices = [2000, 3500, 1000];
console.log(prices[0]);
console.log(prices[2]);
console.log(prices.length);
console.log(prices[3]);
```

Tanda kurung siku setelah nama `prices` berarti akses berdasarkan indeks. Indeks pertama adalah `0`, sehingga `prices[0]` menghasilkan `2000`, bukan elemen kedua. `prices[2]` menghasilkan `1000`. Titik pada `prices.length` meminta properti bernama tetap `length`; nilainya `3`, yaitu jumlah elemen pada array padat ini.

`prices[3]` tidak melempar error hanya karena indeks itu tidak ada. Pembacaannya menghasilkan `undefined`. Akan tetapi, `undefined` bukan harga number yang dapat dijumlahkan. Untuk daftar ini, indeks yang tersedia adalah `0`, `1`, dan `2`; indeks terakhir sama dengan `length - 1`.

Simpan, prediksi keempat baris, lalu jalankan perintah yang sama. Hasilnya:

```text
2000
1000
3
undefined
```

Coba ganti seluruh isi array dengan `const prices = [];` dan pertahankan empat baris `console.log`. Prediksi sebelum menjalankan: panjangnya `0`, dan pembacaan `prices[0]` menghasilkan `undefined`. Kembalikan daftar tiga harga sesudah mencatat hasil. Pada sesi ini kita memakai array padat; indeks yang sengaja dilompati dan elemen kosong di tengah belum termasuk kontrak.

## 4. Gunakan `for` untuk membaca daftar berurutan

Kita ingin mencetak setiap harga tanpa menulis satu pemanggilan untuk setiap indeks. Ganti seluruh isi `tutorial-array-saya.js` dengan kode berikut.

```js
const prices = [2000, 3500, 1000];

for (let index = 0; index < prices.length; index = index + 1) {
  console.log(prices[index]);
}
```

`for` mengulangi badan loop selama kondisinya bernilai benar. Di dalam tanda kurung terdapat tiga bagian yang dipisahkan titik koma. `let index = 0` menyiapkan indeks awal. `index < prices.length` mengizinkan putaran selama indeks masih di dalam array. `index = index + 1` menaikkan indeks satu setelah satu putaran selesai. Kurung kurawal membatasi badan loop, dan `prices[index]` membaca elemen untuk indeks saat ini.

Simpan. Sebelum menjalankan, tulis tiga indeks yang akan dibaca dan prediksi baris keluarannya. Jalankan dari akar akademi dengan perintah yang sama. Program membaca posisi 0, 1, dan 2, lalu berhenti saat `index` menjadi 3 karena `3 < 3` salah.

Keluaran yang diharapkan:

```text
2000
3500
1000
```

| Keadaan | `index` | `prices.length` | Kondisi | Tindakan |
| --- | ---: | ---: | --- | --- |
| Sebelum putaran pertama | 0 | 3 | benar | Baca `prices[0]` |
| Putaran kedua | 1 | 3 | benar | Baca `prices[1]` |
| Putaran ketiga | 2 | 3 | benar | Baca `prices[2]` |
| Pemeriksaan berikutnya | 3 | 3 | salah | Berhenti; tidak membaca elemen |

Jika daftar kosong, indeks dimulai dari 0 dan syarat `0 < 0` langsung salah. Badan loop tidak berjalan. Jika sebuah elemen bernilai `0`, putaran tetap berjalan karena loop memeriksa indeks, bukan nilai elemen. Karena itu, daftar kosong berbeda dari daftar yang mempunyai satu elemen bernilai nol.

## 5. Ubah elemen dan tambahkan elemen

Membaca daftar tidak mengubahnya. Kebutuhan lain mungkin meminta mengganti satu nilai atau menambahkan nilai baru. Buat berkas terpisah bernama `eksperimen-array-saya.js` dari berkas kosong, lalu ketik:

```js
const labels = ["Pensil", "Buku"];
labels[1] = "Map";
const newLength = labels.push("Penghapus");

console.log(labels[0]);
console.log(labels[1]);
console.log(labels[2]);
console.log(newLength);
```

Assignment `labels[1] = "Map"` mengganti nilai yang sudah berada pada indeks 1. `labels.push("Penghapus")` memanggil method `push` pada array dan menambahkan satu nilai di bagian akhir. Method ini mengubah array yang sama dan mengembalikan panjang baru; karena itu `newLength` bernilai `3`, bukan array baru.

Method adalah fungsi yang tersedia melalui sebuah nilai atau object. Tanda titik memilih nama `push`, dan `()` memanggil fungsi itu; bentuk pemanggilannya mengikuti pola akses dan pemanggilan yang sudah kamu lihat pada `console.log`. Pada contoh, satu argumen string menjadi nilai baru di ujung array. Untuk sesi ini kita menambahkan satu nilai per pemanggilan.

Di sini `labels` tetap dideklarasikan dengan `const`, tetapi elemen di dalam array berubah. `const` membatasi assignment ulang terhadap nama `labels`; ia tidak membekukan isi array. Jangan memakai eksperimen ini pada input `sumPrices`: kontrak latihan meminta fungsi hanya membaca daftar.

Jalankan berkas eksperimen dari akar akademi:

```sh
node 03-javascript-dasar/10-array/eksperimen-array-saya.js
```

Prediksi hasil sebelum menjalankan. Keluaran yang diharapkan adalah `Pensil`, `Map`, `Penghapus`, lalu `3`. Jika kamu menulis ke indeks yang jauh melewati ujung array, JavaScript dapat membuat slot kosong di antaranya dan `length` ikut berubah. Itu berbeda dari menambahkan elemen berurutan dengan `push` dan tidak termasuk latihan ini.

## 6. Telusuri penjumlahan sebagai akumulator

Sekarang kebutuhan bendahara adalah menjumlahkan jumlah barang yang datang. Mulai dari berkas kosong `tutorial-array-saya.js` lagi. Ketik contoh ini seluruhnya:

```js
const quantities = [2, 0, 3];
let total = 0;

for (let index = 0; index < quantities.length; index = index + 1) {
  total = total + quantities[index];
}

console.log(total);
```

`total` disebut akumulator: nilai yang menyimpan hasil sementara dan diperbarui setiap putaran. Ia memakai `let` karena nilainya berubah. Setiap putaran membaca satu `quantities[index]`, menambahkannya ke `total`, lalu menyimpan hasil penjumlahan itu kembali ke `total`. Array `quantities` sendiri hanya dibaca.

Prediksi keluaran dan jalankan berkas tutorial dari akar akademi dengan perintah yang sama:

```text
5
```

| Tahap | Indeks yang dibaca | Nilai elemen | `total` sesudah operasi |
| --- | ---: | ---: | ---: |
| Awal | — | — | 0 |
| Putaran pertama | 0 | 2 | 2 |
| Putaran kedua | 1 | 0 | 2 |
| Putaran ketiga | 2 | 3 | 5 |
| Loop berhenti | 3 | tidak dibaca | 5 |

Prediksi lalu jalankan. Keluaran adalah `5`. Elemen nol tetap dibaca; nilainya tidak menambah total. Bila `quantities` kosong, tidak ada putaran sehingga `total` tetap `0`. Nilai awal nol cocok karena penjumlahan kosong tidak mempunyai elemen yang perlu ditambahkan.

## 7. Gunakan fungsi yang sudah dikenal untuk memberi hasil

Pada sesi fungsi, kamu belajar bahwa `return` memberikan nilai kepada pemanggil. Sekarang bungkus proses penjumlahan agar dapat dipakai kembali. Ganti seluruh isi `tutorial-array-saya.js` dengan versi lengkap berikut.

```js
function sumQuantities(quantities) {
  let total = 0;

  for (let index = 0; index < quantities.length; index = index + 1) {
    total = total + quantities[index];
  }

  return total;
}

const deliveryQuantities = [2, 0, 3];
console.log(sumQuantities(deliveryQuantities));
```

Parameter `quantities` menerima satu array sebagai argumen. Loop berjalan dengan aturan yang sama seperti subbab sebelumnya. `return total` mengirim angka hasil kepada pemanggil; `console.log` di luar fungsi menampilkan angka tersebut. Pemanggilan fungsi tidak perlu mengubah isi daftar untuk menghitungnya.

Jalankan lagi perintah untuk `tutorial-array-saya.js`; keluarannya tetap `5`. Untuk menguji daftar lain tanpa mengubah tutorial, buat berkas baru `variasi-sum-saya.js` dan salin seluruh fungsi `sumQuantities` dari contoh di atas. Ganti pemanggilan terakhir dengan dua pemanggilan berikut:

```js
console.log(sumQuantities([]));
console.log(sumQuantities([7]));
```

Prediksi hasilnya (`0` dan `7`), simpan, lalu jalankan `node 03-javascript-dasar/10-array/variasi-sum-saya.js` dari akar akademi. Berkas tutorial tetap menggunakan `[2, 0, 3]`.

## 8. Baca, prediksi, jalankan, selidiki, dan modifikasi

Sebelum melihat pembanding, baca fungsi `sumQuantities` pada subbab sebelumnya dan jawab dari ingatan:

1. Berapa kali badan loop berjalan untuk `[4, 0, 1]`?
2. Pada pemeriksaan indeks berapa loop berhenti?
3. Berapa nilai `total` sesudah setiap putaran?
4. Apakah daftar berubah setelah fungsi selesai? Sebutkan bagian kode yang mendukung jawabanmu.

Tulis prediksi. Jalankan tutorial dan catat keluaran. Setelah itu buat salinan kode dengan nama `jejak-array-saya.js`, ubah hanya daftar menjadi `[4, 0, 1]`, lalu prediksi dan jalankan lagi. Bandingkan jejakmu dengan tabel. Modifikasi berikutnya: ganti daftar pada salinan menjadi `[]`, kemudian `[8]`. Jelaskan mengapa perubahan jumlah putaran berbeda.

Untuk membuat program baru, gunakan kontrak latihan mandiri pada subbab berikutnya, bukan menyalin nama `sumQuantities`. Kasusnya memakai daftar harga dan fungsi dengan hasil yang harus dapat digunakan pemanggil.

## 9. Debugging: satu indeks terlalu jauh

Buat `diagnosis-array-saya.js` baru agar berkas contoh lama tetap utuh. Ketik kode salah berikut:

```js
const prices = [2000, 3500];
let total = 0;

for (let index = 0; index <= prices.length; index = index + 1) {
  total = total + prices[index];
}

console.log(total);
```

Sebelum menjalankan, telusuri putaran yang seharusnya terakhir. Jalankan:

```sh
node 03-javascript-dasar/10-array/diagnosis-array-saya.js
```

Keluaran menjadi `NaN`. Penyebabnya: kondisi `<=` masih benar ketika `index` sama dengan `prices.length`, yaitu 2. Pada indeks itu, `prices[2]` adalah `undefined`; operasi `number + undefined` menghasilkan `NaN`. Perbaiki satu simbol kondisi menjadi `<`, simpan, dan jalankan lagi. Hasil yang benar adalah `5500`.

Jika ingin memakai debugger VS Code, pasang breakpoint pada baris penjumlahan dan amati `index`, `prices[index]`, serta `total`. Temukan indeks pertama yang membaca `undefined`; jangan hanya mengganti kode berdasarkan tebakan. Berkas [contoh diagnosis yang tersedia](02-debug-array.js) memiliki gejala yang sama. Bila pernah diperbaiki, gunakan berkas salinan di atas untuk mereproduksi bug.

Kesalahan lain yang umum adalah menguji `index <= length - 1` tanpa alasan ketika `index < length` lebih langsung menunjukkan batas jumlah elemen. Pilih satu kondisi batas yang jelas dan uji pada daftar kosong, satu elemen, dan beberapa elemen.

## 10. Praktik terbimbing

Buat berkas baru `praktik-array-saya.js` pada folder sesi. Pengelola gudang menerima daftar kode rak, lalu perlu melihat kode pertama, jumlah kode, dan semua kode sesuai urutan. Gunakan `["A1", "B2", "C3"]`. Mulai dari berkas kosong dan kerjakan satu keluaran pada satu waktu.

Ganti seluruh isi berkas dengan tahap pertama. Prediksi lalu jalankan dari akar akademi:

```js
const codes = ["A1", "B2", "C3"];
console.log(codes[0]);
```

```sh
node 03-javascript-dasar/10-array/praktik-array-saya.js
```

Keluaran tahap pertama adalah `A1`. Berikutnya, tambahkan `console.log(codes.length);` pada baris setelah cetak pertama. Prediksi lalu jalankan; sekarang dua baris pertama adalah `A1` dan `3`.

Terakhir, tambahkan loop di bawah dua cetakan itu:

```js
for (let index = 0; index < codes.length; index = index + 1) {
  console.log(codes[index]);
}
```

Prediksi dan jalankan. Keluaran lengkapnya:

```text
A1
3
A1
B2
C3
```

Pada salinan praktik, tambahkan `codes.push("D4");` setelah deklarasi array. Prediksi perubahan panjang dan jumlah baris dari loop sebelum menjalankannya. Ulangi dengan `[]`. Bedakan tidak adanya elemen dari satu elemen string kosong: string kosong tetap satu elemen dan tetap menambah `length`.

## 11. Praktik mandiri: jumlahkan harga

Bendahara menerima array padat berisi rupiah bulat nonnegatif. Buat `mandiri-saya.js` dari berkas kosong di folder sesi dan tulis fungsi `sumPrices(prices)` yang mengembalikan jumlah seluruh harga dengan satu loop. Untuk latihan ini, input selalu array valid dan fungsi tidak boleh mengubahnya. Validasi tipe, data tidak sah, dan angka di luar rentang aman belum menjadi tujuan sesi ini.

Programmu harus mencetak hasil untuk daftar berikut dengan urutan yang sama:

1. `[1500, 0, 2500]` menghasilkan `4000`.
2. `[]` menghasilkan `0`.
3. `[1500]` menghasilkan `1500`.

**Kriteria penerimaan**

- Fungsi bernama `sumPrices` menerima array melalui parameter dan mengembalikan number.
- Satu loop membaca indeks yang sah; tidak ada indeks terakhir yang terlewat atau dibaca dua kali.
- `0` tetap diproses sebagai elemen, dan input kosong menghasilkan `0`.
- Fungsi tidak mengubah input.
- Output program tepat tiga baris sesuai hasil dan urutan di atas.
- Kamu dapat menjelaskan satu putaran, pemeriksaan loop terakhir, dan alasan nilai awal akumulator.

Tulis prediksi dan alasan sebelum menjalankan program:

```sh
node 03-javascript-dasar/10-array/mandiri-saya.js
```

Periksa kontrak output terhadap berkasmu:

```sh
node 03-javascript-dasar/uji-latihan.mjs 03.10
```

Pemeriksa ini membaca `mandiri-saya.js` dan membandingkan `stdout` dengan tiga baris contoh. Ia tidak membuktikan algoritmamu benar untuk semua daftar. Untuk menilai logika, baca loop dan `return` pada source, telusuri input yang berbeda, dan buat `variasi-array-saya.js` sebagai salinan eksperimen untuk mencetak input sebelum dan sesudah pemanggilan. Jangan menambah cetakan tersebut ke `mandiri-saya.js`, karena kontrak outputnya harus tetap tepat tiga baris.

Tes `node --test 03-javascript-dasar/10-array/uji.test.mjs` memeriksa fungsi terpisah pada `latihan.mjs`; itu bukan tes untuk `mandiri-saya.js`. Starter `latihan.mjs` masih berisi TODO dan sengaja tidak menjadi bagian dari pekerjaan sesi ini, jadi jika perintah itu dijalankan sekarang, tesnya gagal karena starter tersebut belum selesai. Jangan menyalin jawaban ke starter lama atau menganggap tes itu sebagai bukti program mandirimu.

## 12. Evaluasi dan langkah berikutnya

**Selesai jika** kamu dapat membedakan elemen, indeks, dan `length`; menelusuri kondisi loop sampai berhenti; menerangkan efek `push` dan batas `const`; serta membuat fungsi yang memproses array kosong, array dengan nol, dan array berisi satu atau lebih elemen. Catat kode, prediksi, output, jejak, perbaikan bug, variasi input, serta bantuan yang dipakai dalam [jurnal](../../30-progres-belajar/JURNAL.md). Ini bukti kegiatanmu, bukan penilaian kemampuan otomatis.

**Remedial** · Gambar slot indeks 0 dan 1 untuk `[5, 0]`. Tulis `length`, nilai yang dibaca, dan total setelah setiap putaran. Jika bingung antara nama tetap dan isi yang dapat berubah, ulangi eksperimen terpisah di subbab 5. Gunakan [petunjuk tutor](../../30-progres-belajar/TUTOR.md) dari konsep sebelum melihat kode.

**Langkah berikutnya** · [03.11 — Kelompokkan properti dalam object](../11-object/TEORI.md).

**Rujukan** · [R17](../../.internal/research/REFERENSI.md#r17), [R14](../../.internal/research/REFERENSI.md#r14), [R15](../../.internal/research/REFERENSI.md#r15), [R100](../../.internal/research/REFERENSI.md#r100), [R101](../../.internal/research/REFERENSI.md#r101), [R09](../../.internal/research/REFERENSI.md#r09).
