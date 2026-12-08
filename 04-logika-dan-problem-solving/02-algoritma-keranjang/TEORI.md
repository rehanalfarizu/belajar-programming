# 04.02 — Gabungkan algoritma, array, dan object

**Tujuan** · Susun algoritma yang memeriksa setiap catatan, memilih kategori yang cocok, dan mengembalikan jumlah nilainya tanpa mengubah data awal.

**Prasyarat** · [04.01 — Ubah masalah menjadi urutan langkah](../01-alur-langkah/TEORI.md), [03.06 — Kondisi](../../03-javascript-dasar/06-kondisi/TEORI.md), [03.07 — Perulangan `for`](../../03-javascript-dasar/07-perulangan-for/TEORI.md), [03.09 — Fungsi](../../03-javascript-dasar/09-fungsi/TEORI.md), [03.10 — Array](../../03-javascript-dasar/10-array/TEORI.md), dan [03.11 — Object](../../03-javascript-dasar/11-object/TEORI.md). Kamu perlu dapat membaca properti object, mengakses array dengan indeks, menulis `for` dan `if`, serta memakai parameter dan `return`. Sesi ini menggabungkan konsep tersebut, bukan mengajarkan ulang seluruh syntax-nya.

**Peran berkas** · [Contoh](01-contoh-kategori.js) menjalankan kasus utama. [Diagnosis](02-debug-kategori.js) memiliki nama properti yang keliru. Buat program di berkas sendiri; jangan mengubah kedua pembanding.

## 1. Mulai dari aturan yang bisa diuji

Pengurus klub menyimpan transaksi sebagai catatan. Setiap catatan memiliki kategori dan jumlah rupiah. Mereka ingin mengetahui total untuk satu kategori tertentu, misalnya semua transaksi kategori `"makan"`.

Sebelum memilih syntax, tetapkan kontrak:

- Data berupa daftar catatan.
- Setiap catatan memiliki `category` berupa teks dan `amount` berupa bilangan bulat rupiah yang tidak negatif.
- Kategori yang dicari harus sama persis, termasuk huruf besar/kecil.
- Hasil adalah penjumlahan `amount` dari catatan yang cocok.
- Daftar kosong dan kategori tanpa kecocokan menghasilkan total `0`.
- Algoritma membaca data, tetapi tidak mengubah daftar atau catatannya.

Aturan ini menentukan perilaku, bukan hanya contoh keluaran. Bila nantinya kategori harus mengabaikan kapitalisasi atau spasi, itu perubahan kontrak yang memerlukan keputusan dan kasus uji baru.

## 2. Simpan catatan sebagai object di dalam array

Satu transaksi memiliki beberapa informasi yang berkaitan. Object mengelompokkan informasi itu sebagai properti: `category` menjelaskan jenisnya dan `amount` menyimpan nominalnya. Array menyimpan beberapa object dalam urutan tertentu.

```js
const entries = [
  { category: "makan", amount: 5000 },
  { category: "alat", amount: 3000 },
  { category: "makan", amount: 2000 }
];
```

Kurung siku `[` dan `]` membentuk array. Setiap `{ ... }` membentuk object dengan pasangan `namaProperti: nilai`. Koma memisahkan object dalam array dan properti dalam object. `"makan"` dan `"alat"` adalah string; `5000`, `3000`, dan `2000` adalah number. Bentuk data ini memungkinkan program membaca kategori dan jumlah dari catatan yang sama.

Indeks array dimulai dari `0`, bukan `1`. Karena itu, `entries[0]` adalah object pertama. Titik setelahnya mengakses properti object: `entries[0].category` menghasilkan `"makan"` dan `entries[0].amount` menghasilkan `5000`. `entries.length` menyatakan banyaknya elemen; untuk contoh ini nilainya `3`.

Array kosong ditulis `[]` dan memiliki `length` nol. Ia tidak memiliki object pada indeks `0`; algoritma yang memeriksa kondisi loop dengan benar tidak akan mencoba membaca elemen tersebut.

`const entries` mencegah nama `entries` dipasangkan ulang ke array lain, tetapi tidak membekukan isi array atau object. Jaminan “tidak mengubah data awal” berasal dari algoritma yang hanya membaca properti dan tidak memberi nilai baru ke elemen atau propertinya.

## 3. Bedakan total dari banyaknya kecocokan

`total` menjumlahkan rupiah, sedangkan `jumlahCocok` menghitung catatan yang memenuhi kondisi. Keduanya menjawab pertanyaan berbeda dan jangan diberi nama seolah-olah sama.

Misalnya, ada satu transaksi kategori `"buku"` bernilai `0`. Totalnya `0`, tetapi jumlah catatan yang cocok adalah `1`. Jika tidak ada transaksi kategori `"buku"`, totalnya juga `0`, tetapi jumlah kecocokannya `0`. Jadi angka total saja tidak memberi tahu apakah ada catatan yang dipilih.

Untuk algoritma utama, yang dibutuhkan hanya total. `jumlahCocok` berguna sebagai alat bantu jejak atau untuk kebutuhan lain. Jika bisnis meminta jumlah transaksi juga, tambahkan perhitungan itu secara eksplisit; jangan menafsirkan total sebagai hitungan.

## 4. Rancang proses sebelum menulis loop

Pseudocode menyatakan langkah tanpa bergantung pada syntax JavaScript. Berikut rancangan untuk kontrak pada §1:

```text
SET total menjadi 0
SET index menjadi 0
SELAMA index kurang dari banyaknya catatan
  AMBIL catatan pada posisi index
  JIKA kategori catatan sama persis dengan kategori yang dicari
    TAMBAHKAN nominal catatan ke total
  TAMBAHKAN 1 ke index
KEMBALIKAN total
```

`total` dimulai dari nol karena belum ada nominal yang diproses. Setiap catatan diperiksa satu kali. Jika cocok, nilainya menambah total; jika tidak cocok, total tidak berubah. `index` maju agar algoritma akhirnya mencapai akhir daftar. Setelah semua catatan diperiksa, total dikembalikan kepada pemanggil.

Kata “setiap” dan “sama persis” penting. Jika salah satu catatan terlewat, hasilnya kurang. Jika semua catatan dijumlahkan tanpa membandingkan kategori, hasilnya terlalu besar. Jika kondisi tidak pernah benar, total tetap nol meskipun data berisi kecocokan.

## 5. Pahami bagian `for` yang mengunjungi array

Dalam tutorial kita memakai loop `for` dengan tiga bagian:

```js
for (let index = 0; index < entries.length; index = index + 1) {
  // badan loop
}
```

Tiga bagian di dalam kurung dipisahkan oleh dua titik koma. Bagian pertama, `let index = 0`, berjalan sekali sebelum loop dan menyiapkan indeks pertama. Bagian kedua, `index < entries.length`, diperiksa sebelum setiap putaran. Jika benar, badan loop berjalan; jika salah, program keluar dari loop. Bagian ketiga, `index = index + 1`, berjalan setelah badan selesai, lalu kondisi diperiksa lagi. Kurung kurawal `{` dan `}` membatasi badan loop, sehingga deklarasi dan operasi di dalamnya dijalankan pada setiap putaran.

Untuk tiga catatan, indeks yang dipakai adalah `0`, `1`, dan `2`. Setelah putaran ketiga, indeks menjadi `3`; kondisi `3 < 3` salah sehingga loop berhenti. Tanda `<` mencegah akses `entries[3]`, karena indeks valid terakhir hanya `2`.

Untuk daftar kosong, `index` mulai dari `0` dan `entries.length` juga `0`. Kondisi `0 < 0` langsung salah, badan loop berjalan nol kali, dan total awal `0` dikembalikan. Ini alasan daftar kosong dapat ditangani tanpa cabang khusus.

`index = index + 1` mengubah nilai yang disimpan pada `index`. Jika bagian pembaruan hilang atau tidak pernah membuat indeks bertambah, kondisi dapat tetap benar dan loop tidak selesai. `for` cocok saat daftar memiliki batas yang dapat diketahui; `for...of` dan method array lain tidak dipakai di tutorial ini agar hubungan indeks dan `length` terlihat.

## 6. Periksa satu record dan cocokkan kategorinya

Di setiap putaran, `const entry = entries[index];` mengambil object pada posisi saat ini dan memberinya nama lokal `entry`. Nilai `index` berubah dari putaran ke putaran, sehingga `entry` menunjuk catatan yang sedang diperiksa. Deklarasi `const` mencegah nama `entry` diikat ulang dalam putaran itu; kita tidak perlu mengubah object.

Kondisinya berbentuk:

```js
if (entry.category === category) {
  // catatan ini cocok
}
```

`entry.category` membaca properti kategori pada catatan sekarang. `category` adalah string yang dicari. `===` membandingkan nilai secara ketat; `"makan"` cocok dengan `"makan"`, tetapi tidak sama dengan `"Makan"` atau `"makan "`. Kondisi ini adalah predikat: pertanyaan benar/salah yang memutuskan apakah catatan ikut dihitung.

Pada bentuk `if (kondisi) { ... }`, keyword `if` memulai percabangan, tanda kurung membatasi kondisi, dan kurung kurawal membatasi statement yang dijalankan jika kondisi bernilai benar. Saat kategori berbeda, program melewati badan `if`, tetapi tetap melanjutkan loop ke catatan berikutnya. Jangan menaruh pembaruan `index` hanya di dalam cabang cocok, sebab catatan yang tidak cocok dapat membuat loop terjebak.

## 7. Perbarui akumulator, lalu kembalikan hasil

Akumulator adalah nilai yang dipertahankan dan diperbarui selama beberapa putaran. `total` menjadi akumulator karena ia menyimpan jumlah sementara. Jika catatan cocok, operasi `total = total + entry.amount` dievaluasi dalam urutan berikut:

1. Baca nilai `total` saat ini.
2. Baca `entry.amount`.
3. Tambahkan kedua angka.
4. Simpan hasilnya kembali ke `total`.

Variabel `total` memakai `let` karena nilainya memang berubah dari satu kecocokan ke kecocokan berikutnya. Setelah loop selesai, `return total;` memberikan hasil dari fungsi kepada pemanggil. `return` bukan `console.log`: ia mengirim nilai kembali dan mengakhiri pemanggilan fungsi. Pemanggil dapat mencetak atau memakai hasil itu untuk perhitungan lain.

Letakkan `return total` setelah loop. Jika diletakkan di dalam loop, fungsi berhenti pada putaran pertama; catatan berikutnya tidak diperiksa. Untuk daftar kosong, badan loop tidak berjalan, tetapi fungsi tetap mencapai `return total` dan mengembalikan nilai awal `0`.

## 8. Jaga invarian saat menelusuri loop

Invarian adalah pernyataan tentang keadaan yang tetap benar pada setiap tahap yang diperiksa. Untuk algoritma ini, setelah `k` catatan diproses, `total` harus sama dengan jumlah nominal dari catatan yang cocok di antara `k` catatan pertama. “Bagian yang sudah diproses” berubah setiap putaran, sehingga total tidak boleh mencakup catatan yang belum diperiksa.

| Keadaan | Catatan yang sedang diperiksa | Cocok? | `total` setelah langkah | `jumlahCocok` untuk jejak |
| --- | --- | --- | ---: | ---: |
| Sebelum loop | — | — | 0 | 0 |
| Putaran 1 | `makan`, 5000 | Ya | 5000 | 1 |
| Putaran 2 | `alat`, 3000 | Tidak | 5000 | 1 |
| Putaran 3 | `makan`, 2000 | Ya | 7000 | 2 |
| Setelah loop | Semua selesai | — | 7000 | 2 |

`jumlahCocok` pada tabel hanya alat untuk menjelaskan jejak; program latihan utama tidak perlu menyimpan hitungan itu. Jika total setelah putaran kedua menjadi `8000`, misalnya, telusuri apakah kategori `alat` keliru ikut dijumlahkan. Jika tetap `0` setelah putaran pertama, periksa apakah nama properti dan nilai pembanding sama dengan data.

## 9. Tutorial kecil — bangun algoritma dari file kosong

Buat `percobaan-saya.js` di folder `04-logika-dan-problem-solving/02-algoritma-keranjang`. Simpan setiap tahap dan jalankan dari akar akademi dengan:

```sh
node 04-logika-dan-problem-solving/02-algoritma-keranjang/percobaan-saya.js
```

### 9.1 Baca satu nilai dari object dalam array

Isi file kosong dengan data dan satu pembacaan properti:

```js
const entries = [
  { category: "makan", amount: 5000 },
  { category: "alat", amount: 3000 },
  { category: "makan", amount: 2000 }
];
const category = "makan";
console.log(entries[0].category);
```

Sebelum menjalankan, prediksi teks yang dicetak. Hasilnya `makan`: indeks `0` menunjuk object pertama, lalu `.category` membaca nilai propertinya. Program belum menghitung total.

### 9.2 Siapkan total awal

**Ganti baris terakhir saja** dengan dua baris berikut:

```js
let total = 0;
console.log(total);
```

Prediksi lalu jalankan. Output `0` menunjukkan nilai awal akumulator. Belum ada loop, jadi tidak ada catatan yang sudah dijumlahkan. Jangan mengganti `let` dengan `const`: algoritma nanti harus memperbarui nilai `total`.

### 9.3 Kunjungi setiap catatan

**Ganti baris `console.log(total);`** dengan loop berikut. Data dan `let total = 0;` tetap dipertahankan.

```js
for (let index = 0; index < entries.length; index = index + 1) {
  const entry = entries[index];
  console.log(entry.category);
}
```

Prediksi tiga baris, lalu jalankan. Outputnya `makan`, `alat`, `makan`. Kondisi loop benar untuk indeks `0`, `1`, dan `2`; sesudah pembaruan terakhir, kondisi salah. Ini membuktikan setiap posisi dibaca, tetapi belum ada pemilihan kategori.

### 9.4 Tambahkan seleksi dan penjumlahan

Sekarang **ganti seluruh isi** `percobaan-saya.js` dengan versi lengkap berikut agar output berada setelah loop, bukan di dalamnya:

```js
const entries = [
  { category: "makan", amount: 5000 },
  { category: "alat", amount: 3000 },
  { category: "makan", amount: 2000 }
];
const category = "makan";
let total = 0;

for (let index = 0; index < entries.length; index = index + 1) {
  const entry = entries[index];
  if (entry.category === category) {
    total = total + entry.amount;
  }
}

console.log(total);
```

Sebelum menjalankan, isi jejak §8. Outputnya `7000`. Baris `if` menolak catatan `"alat"`; dua catatan `"makan"` menambah nominal `5000` dan `2000`. Jika `console.log(total)` dimasukkan ke dalam loop, tiga total sementara akan tercetak; karena kebutuhan hanya meminta satu hasil akhir, pencetakan berada setelah `}` loop.

Ubah sementara `category` dari `"makan"` menjadi `"alat"`. Prediksi `3000`, jalankan, lalu pulihkan `"makan"`. Perubahan ini mengubah pilihan data, bukan algoritma.

## 10. PRIMM: buktikan pemahaman dengan variasi

**Predict** — Tanpa menjalankan, tulis output contoh dan jelaskan kategori mana yang dipilih.

**Run** — Dari akar akademi jalankan pembanding:

```sh
node 04-logika-dan-problem-solving/02-algoritma-keranjang/01-contoh-kategori.js
```

Output `7000` karena hanya dua transaksi `"makan"` yang dijumlahkan.

**Investigate** — Telusuri satu putaran per baris memakai tabel pada §8. Tulis ulang keadaan `total`, indeks, dan hasil kondisi setelah setiap catatan; jangan hanya menyalin output akhir.

**Modify** — Salin contoh ke `percobaan-saya.js`, ubah hanya kategori yang dicari menjadi `"alat"`, prediksi dan jalankan. Hasilnya `3000`; pulihkan `"makan"` sebelum tahap berikutnya.

**Make** — Buat `total-relawan-saya.js` dari file kosong di folder sesi. Catatan kegiatan relawan adalah `"baca"` selama 30 menit, `"rapikan"` selama 20 menit, lalu `"baca"` selama 15 menit. Rancang pseudocode dan flowchart untuk menghitung total waktu kategori `"baca"`, tulis program baru, dan jelaskan mengapa waktu `"rapikan"` tidak ikut dijumlahkan. Prediksi total `45` menit sebelum menjalankan perintah `node 04-logika-dan-problem-solving/02-algoritma-keranjang/total-relawan-saya.js` dari akar akademi.

## 11. Praktik terbimbing — jumlahkan iuran terpilih

Klub sekolah memiliki catatan berikut:

```js
const entries = [
  { category: "kertas", amount: 700 },
  { category: "jilid", amount: 1500 },
  { category: "kertas", amount: 0 }
];
const category = "kertas";
```

Di `percobaan-saya.js`, ganti seluruh data array dan nilai `category` dengan catatan ini; pertahankan loop dan perhitungan yang sudah dibuat. Sebelum menjalankan, buat tabel tiga putaran yang berisi kategori, hasil perbandingan, total sebelum, dan total sesudah. Prediksi hasil akhir `700`. Catatan `kertas` bernilai nol tetap cocok dan dihitung sebagai satu catatan, tetapi penambahannya tidak mengubah total.

Gambarkan flowchart: `Mulai` → baca daftar dan kategori → keputusan “masih ada catatan?” → jika ya, baca satu object → keputusan “kategori sama?” → tambahkan nominal hanya pada jalur ya → maju ke catatan berikutnya → jika tidak ada lagi, tampilkan total → `Selesai`. Labeli kedua jalur setiap belah ketupat dan pastikan jalur tidak cocok tetap menuju catatan berikutnya.

## 12. Latihan mandiri — jumlahkan dana perpustakaan

**Briefing** · Perpustakaan sekolah menerima catatan dana dengan kategori dan jumlah rupiah. Buat fungsi yang mengembalikan total hanya untuk kategori yang diminta. Masalah ini berbeda dari pengeluaran klub dan iuran kertas pada contoh.

Buat `mandiri-saya.js` dari file kosong di folder sesi. Fungsi yang diminta bernama `sumByCategory(entries, category)`. Parameter `entries` menerima array object dengan properti `category` berupa string dan `amount` berupa bilangan bulat rupiah nonnegatif; parameter `category` adalah string yang dicari persis. Fungsi mengembalikan satu angka dan tidak mengubah array atau object awal.

Di berkas ini, buat pemanggil yang menampilkan hasil untuk empat keadaan berikut. Gunakan data utama yang terdiri dari buku Rp2.000 dan alat Rp500. Panggil fungsi untuk kategori `"buku"`, kategori `"transport"` yang tidak ada, array kosong, lalu satu catatan `"buku"` dengan nominal nol.

| Kasus | Hasil yang diharapkan |
| --- | ---: |
| Kategori buku pada data utama | 2000 |
| Kategori tidak ditemukan | 0 |
| Array kosong | 0 |
| Satu catatan cocok bernilai nol | 0 |

Output program harus tepat empat baris: `2000`, `0`, `0`, `0`. Kasus terakhir menghasilkan total nol dengan satu kecocokan; array kosong juga menghasilkan total nol tetapi tanpa kecocokan.

Jalankan program dari akar akademi:

```sh
node 04-logika-dan-problem-solving/02-algoritma-keranjang/mandiri-saya.js
```

Lalu jalankan pemeriksa keluaran:

```sh
node 04-logika-dan-problem-solving/uji-latihan.mjs 04.02
```

Di luar definisi fungsi, panggilan seperti `console.log(sumByCategory(entries, "buku"));` mengirim dua argumen ke parameter dan mencetak nilai yang dikembalikan. Pemeriksa menjalankan `mandiri-saya.js` dan membandingkan empat baris `stdout`. Ia tidak membuktikan bahwa fungsi melakukan penyaringan atau mengembalikan hasil; mencetak empat literal jawaban dapat lolos pemeriksaan output. Karena itu, tunjukkan source, telusuri setidaknya satu catatan yang cocok dan satu yang tidak, serta catat data sebelum dan sesudah pemanggilan untuk membuktikan input tidak berubah.

**Kasus tambahan** · Uji data `[{ category: "buku", amount: 0 }, { category: "buku", amount: 800 }]` untuk kategori `"buku"`. Prediksi total `800` dan dua kecocokan. Uji pula `"Buku"` untuk membuktikan kontrak pencocokan persis; hasilnya `0`. Gunakan salinan sementara bila variasi perlu mengubah data.

**Kriteria penerimaan**

- `sumByCategory` mengembalikan total kecocokan, bukan mencetak total dari dalam fungsi.
- Empat pemanggilan pada kasus kontrak menghasilkan tepat empat baris yang ditentukan.
- Kondisi kategori membedakan teks dengan kapitalisasi berbeda.
- Data awal tetap sama setelah fungsi dipanggil.
- Jejak manual membedakan jumlah catatan cocok dari jumlah rupiah, khususnya saat hasil total `0`.
- Kamu menjelaskan mengapa loop berhenti untuk daftar kosong dan mengapa total awal harus `0`.

## 13. Diagnosis: properti yang salah membuat semua kecocokan terlewat

Jalankan berkas diagnosis dari akar akademi:

```sh
node 04-logika-dan-problem-solving/02-algoritma-keranjang/02-debug-kategori.js
```

Output awalnya `0`, padahal dua catatan berisi kategori `"makan"`. Bandingkan properti yang dibaca kondisi dengan object pada data: apakah object memiliki `type` atau `category`? Tulis hipotesis, lalu salin kode ke berkas sementara dan ubah hanya nama properti pada kondisi. Setelah perbaikan, output yang diharapkan `7000`.

Telusuri kembali setiap putaran. Jika pembacaan properti menghasilkan `undefined`, perbandingan ketat dengan `"makan"` bernilai salah; akibatnya badan `if` tidak berjalan dan akumulator tetap `0`. Periksa data dan kondisi, bukan mengganti nilai hasil agar tampak benar.

## 14. Pemeriksaan, tes lama, dan langkah berikutnya

`uji.test.mjs` pada folder ini mengimpor `sumByCategory` dari starter terpisah `latihan.mjs`, bukan dari `mandiri-saya.js`. Perintah legacy-nya `node --test 04-logika-dan-problem-solving/02-algoritma-keranjang/uji.test.mjs`. Starter itu masih memiliki `TODO`, jadi tes tersebut belum menjadi bukti tugas mandiri dan sengaja tidak dijalankan sebagai hasil pelajar. Jangan mengisi starter demi membuat tes lama lulus.

Jika membaca kontrak legacy, tesnya memeriksa jumlah beberapa kecocokan `5500`, pencocokan persis, daftar kosong, nilai nol yang diikuti nominal positif, serta input beku yang tidak boleh berubah. Kasus itu dapat menjadi bahan evaluasi lanjutan setelah starter dan alat uji yang memang ditetapkan untuknya dibahas. Pemeriksa `uji-latihan.mjs 04.02` saat ini hanya mengukur output empat kasus; gunakan source dan jejak sebagai bukti logika.

**Periksa pemahaman** · Terangkan langkah yang membuat hasil tetap benar ketika satu catatan tidak cocok. Apa beda total nol karena tidak ada catatan dengan total nol dari satu transaksi gratis? Mengapa fungsi mengembalikan nilai setelah loop, bukan di dalamnya?

**Remedial** · Gambar tiga kotak untuk tiga catatan. Di bawah masing-masing, tulis kondisi cocok/tidak cocok dan total sesudahnya. Ulangi dengan daftar kosong dan satu nominal nol sebelum menjalankan kode lagi. Gunakan [petunjuk bertahap](../../30-progres-belajar/TUTOR.md) jika masih buntu.

**Langkah berikutnya** · [04.03 — Uji asumsi dengan contoh penyangkal](../03-uji-asumsi-dan-invarian/TEORI.md).

**Rujukan** · [R10](../../.internal/research/REFERENSI.md#r10) mendukung konteks algoritma; [R13](../../.internal/research/REFERENSI.md#r13) kondisi; [R14](../../.internal/research/REFERENSI.md#r14) loop; [R16](../../.internal/research/REFERENSI.md#r16) fungsi; [R17](../../.internal/research/REFERENSI.md#r17) array; [R18](../../.internal/research/REFERENSI.md#r18) object.
