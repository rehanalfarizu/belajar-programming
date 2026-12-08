# 04.01 — Ubah masalah menjadi urutan langkah

**Tujuan** · Uraikan kebutuhan sederhana, tulis algoritmanya dalam pseudocode, gambarkan alurnya, lalu lacak dan jalankan program JavaScript yang mengikuti rancangan itu.

**Prasyarat** · [Evaluasi JavaScript dasar](../../03-javascript-dasar/15-final-project.md). Kamu perlu dapat membaca nilai, variabel, operasi aritmetika, kondisi sederhana, serta hasil perbandingan. Pada latihan ini, “input” ditulis sebagai nilai tetap di dalam kode; program belum meminta pengguna mengetik melalui terminal.

**Peran berkas** · [Contoh](01-contoh-alur.js) adalah program pembanding yang dapat dijalankan. [Diagnosis](02-debug-alur.js) sengaja memakai operasi yang salah. Buat berkas milikmu sendiri sesuai tutorial; jangan mengubah kedua berkas pembanding.

## 1. Mulai dari kebutuhan, bukan dari syntax

Misalkan panitia membeli dua barang. Mereka ingin mengetahui total harga dari harga pertama Rp2.000 dan harga kedua Rp3.000. Kalimat ini menyebut tujuan, tetapi belum menjadi instruksi komputer. Kita perlu menjelaskan data yang tersedia, aturan hitungnya, dan bentuk hasil yang diinginkan.

Spesifikasi kecil untuk contoh ini adalah:

- Data yang diterima: dua nilai harga dalam rupiah.
- Aturan: jumlahkan kedua harga.
- Hasil: tampilkan satu nilai total.
- Batas contoh: kedua harga sudah diketahui dan tidak negatif; program tidak membaca input dari terminal.

Kebutuhan adalah masalah yang perlu diselesaikan. Aturan adalah batasan yang menentukan jawaban mana yang benar. Jika aturan berubah—misalnya ada biaya kemasan—algoritmanya mungkin juga perlu berubah. Jangan memilih syntax sebelum makna kebutuhan jelas.

Analogi resep membantu karena resep juga berisi langkah berurutan. Batas analoginya: komputer memerlukan nilai dan aturan yang lebih eksplisit daripada manusia yang dapat menebak maksud “tambahkan biaya bila perlu”. Algoritma yang baik menyebutkan kondisi yang dapat diperiksa.

## 2. Kenali input, proses, dan output

Input adalah data yang dipakai, proses adalah perubahan atau perhitungan atas data itu, dan output adalah hasil yang disampaikan. Ketiganya membantu kita memisahkan bagian masalah, tetapi tidak selalu berarti program harus membaca keyboard atau memakai tiga fungsi terpisah.

| Bagian | Contoh pesanan | Pertanyaan yang dijawab |
| --- | --- | --- |
| Input | Harga pertama `2000`; harga kedua `3000` | Nilai apa yang diketahui? |
| Proses | `2000 + 3000` | Aturan apa yang diterapkan? |
| Output | `5000` rupiah | Hasil apa yang perlu dilihat? |

Dalam program latihan nanti, input direpresentasikan oleh dua konstanta di kode. Pada aplikasi nyata, nilai itu mungkin datang dari formulir, file, atau layanan lain. Sumbernya berbeda, tetapi kita tetap perlu mengetahui nilainya sebelum menghitung.

Jangan mencampur output dengan proses. `console.log(...)` menampilkan nilai; ia tidak menghitung total. Operator `+` menghitung penjumlahan; ia tidak dengan sendirinya menampilkan hasil.

## 3. Pecah pekerjaan dengan dekomposisi

Dekomposisi berarti memecah masalah yang terasa besar menjadi bagian yang lebih mudah dikelola. Untuk kebutuhan dua harga tadi, kita dapat menguraikannya seperti ini:

1. Pastikan dua harga tersedia.
2. Jumlahkan harga pertama dan harga kedua.
3. Tampilkan jumlahnya.

Setiap bagian menjawab satu pertanyaan: data apa yang dibutuhkan, operasi apa yang dilakukan, dan bagaimana hasil disampaikan. Untuk contoh kecil ini, daftar tersebut sudah cukup. Masalah besar dapat dipecah lagi menjadi bagian-bagian lebih kecil, tetapi tidak perlu membuat banyak submasalah bila tiga langkah sudah jelas.

Dekomposisi bukan sekadar memecah kalimat menjadi banyak bullet. Bagian yang dibuat harus membantu memahami atau menyelesaikan kebutuhan. Jika langkah “hitung total” masih ambigu, uraikan lagi menjadi rumus atau keputusan yang dapat diperiksa.

## 4. Temukan pola yang benar-benar berulang

Pengenalan pola adalah mencari kesamaan yang dapat membantu menyelesaikan beberapa bagian dengan aturan yang sama. Pada dua harga ini, kedua nilai punya peran yang sama dalam rumus: masing-masing ditambahkan ke total. Karena jumlah harga tepat dua dan sudah ditentukan, satu operasi penjumlahan langsung lebih jelas daripada membuat mekanisme perulangan.

Pola bukan alasan untuk menganggap semua data sama. Harga tetap perlu dipertahankan sebagai nilai yang berbeda, meskipun operasi terhadapnya sama. Jika jumlah barang kelak berubah-ubah, masalahnya berbeda: kita perlu merepresentasikan daftar barang dan mengulang proses. Array dan loop sudah dipelajari sebelumnya, tetapi penggunaannya tidak diperlukan untuk dua nilai tetap ini.

Gunakan pola ketika beberapa bagian sungguh mengikuti aturan serupa. Jangan menambah loop atau abstraksi hanya karena mungkin berguna pada kasus yang lebih besar; pilih bentuk yang memenuhi kebutuhan sekarang dan mudah diperiksa.

## 5. Pilih informasi dengan abstraksi

Abstraksi adalah membuat gambaran yang lebih sederhana dengan mempertahankan informasi yang dibutuhkan untuk keputusan saat ini. Untuk menjumlahkan harga, nama warna bungkus dan lokasi rak tidak memengaruhi hasil, jadi keduanya boleh diabaikan.

Namun, informasi yang tidak penting untuk satu aturan bisa menjadi penting untuk aturan lain. Jika harga berbeda berdasarkan ukuran atau kategori barang, ukuran atau kategori harus ikut dipertimbangkan. Abstraksi bukan menghapus data sembarangan; kita harus menyebutkan tujuan dan aturan sebelum memutuskan data mana yang tidak relevan.

Tanyakan: “Apakah mengubah data ini, sambil menjaga data lainnya, dapat mengubah hasil menurut kebutuhan?” Jika jawabannya ya, data itu belum boleh diabaikan.

## 6. Tulis algoritma sebelum memilih bahasa

Algoritma adalah urutan instruksi yang jelas untuk mencapai hasil dan berhenti setelah langkah yang ditetapkan selesai. Satu masalah dapat memiliki lebih dari satu algoritma yang benar, selama semuanya mematuhi aturan yang sama.

Pseudocode adalah cara menuliskan langkah algoritma dengan bahasa yang lebih terstruktur daripada paragraf, tetapi tidak terikat pada syntax JavaScript. Notasinya bukan satu bahasa baku yang harus dijalankan komputer. Untuk sesi ini kita memakai `MULAI`, `INPUT`, `SET`, `TAMPILKAN`, dan `SELESAI` agar urutan serta maksud setiap langkah terlihat.

```text
MULAI
  INPUT hargaPertama
  INPUT hargaKedua
  SET total ← hargaPertama + hargaKedua
  TAMPILKAN total
SELESAI
```

`←` dibaca “simpan nilai di sebelah kanan ke nama di sebelah kiri”. Ini notasi pseudocode yang dipilih di sini, bukan operator JavaScript. Baris `SET` menghitung penjumlahan terlebih dahulu, lalu menyimpan hasilnya sebagai `total`. `TAMPILKAN` menggunakan nilai itu setelah tersedia. Jika baris `TAMPILKAN` dipindah sebelum `SET`, algoritma mencoba memakai hasil sebelum menghitungnya.

Periksa apakah setiap istilah punya arti dan apakah setiap langkah dapat dilakukan tanpa menebak. “Hitung total” kurang jelas bila tidak disebutkan harga mana yang dijumlahkan; “tampilkan hasil” lebih jelas bila hasil yang dimaksud sudah diberi nama.

## 7. Gambarkan langkah dengan flowchart

Flowchart adalah gambar yang menunjukkan urutan aktivitas dan arah perpindahan antar langkah. Ia membantu orang lain melihat urutan, percabangan, atau bagian yang terlewat. Flowchart bukan program, dan gambar yang rapi tidak menjamin aturan bisnisnya benar.

Pada konvensi umum yang dipakai di latihan ini, oval atau persegi panjang membulat menandai awal/akhir, jajaran genjang menandai input/output, persegi panjang menandai proses, belah ketupat menandai keputusan, dan panah menunjukkan arah alur. Variasi simbol dapat ditemukan di alat atau standar lain; makna dan arah panah tetap harus dapat dipahami. Sebuah keputusan harus menyebut pertanyaan yang bisa dijawab dan memiliki jalur keluar yang dibedakan, biasanya “ya” dan “tidak”.

Gambarkan algoritma dua harga yang sama dengan pseudocode pada §6:

1. Gambar oval bertuliskan `Mulai`.
2. Hubungkan ke jajaran genjang bertuliskan `Baca hargaPertama dan hargaKedua`.
3. Hubungkan ke persegi panjang bertuliskan `total = hargaPertama + hargaKedua`.
4. Hubungkan ke jajaran genjang bertuliskan `Tampilkan total`.
5. Hubungkan ke oval bertuliskan `Selesai`.

Urutan yang sama dapat dibaca sebagai diagram teks berikut. Garis miring, kurung, dan kurung siku hanya membantu melihat kelompok langkah; saat menggambar, gunakan bentuk flowchart yang dijelaskan di atas.

```text
       (Mulai)
          |
 / Baca dua harga /
          |
 [ Hitung total ]
          |
 / Tampilkan total /
          |
      (Selesai)
```

Baca panah dari awal sampai akhir. Setiap langkah harus dapat dicocokkan dengan satu baris pseudocode. Pada contoh ini tidak ada belah ketupat karena tidak ada pilihan yang harus dibuat.

## 8. Terjemahkan rancangan menjadi JavaScript

Sekarang kita membuat program kecil dengan data yang sama. Buat `alur-saya.md` di folder `04-logika-dan-problem-solving/01-alur-langkah` untuk menyimpan rancanganmu. Mulai dari berkas kosong dan ketik kerangka berikut; bagian setelah titik dua adalah tempatmu mengisi hasil dari §2, §6, dan §7.

```text
# Pesanan dua barang

Input:
Proses:
Output:

Pseudocode:

Flowchart:
```

Flowchart boleh digambar dengan pensil di kertas lalu disimpan sebagai foto milikmu, atau dibuat memakai simbol dan panah yang bisa kamu gambar di alat yang sudah tersedia. Jangan memasang alat baru hanya untuk sesi ini. Pastikan gambar tetap menunjukkan bentuk input/output, proses, arah, dan awal/akhir.

Buat `percobaan-saya.js` di folder yang sama. Untuk tahap pertama, isi file kosong dengan dua baris berikut. `const` membuat nama variabel yang tidak dapat diikat ulang; tanda `=` pada deklarasi ini memasangkan nama dengan nilai awal. Nama harga menjelaskan arti kedua angka.

```js
const hargaPertama = 2000;
const hargaKedua = 3000;
console.log(hargaPertama);
```

Sebelum menjalankan, prediksi baris output. Simpan file, lalu dari akar akademi jalankan:

```sh
node 04-logika-dan-problem-solving/01-alur-langkah/percobaan-saya.js
```

Hasilnya `2000`, sebab `console.log` menerima nilai `hargaPertama`. Program belum menjumlahkan dua harga.

Sekarang **ganti seluruh isi** `percobaan-saya.js` dengan versi yang mengikuti pseudocode:

```js
const hargaPertama = 2000;
const hargaKedua = 3000;
const total = hargaPertama + hargaKedua;
console.log(total);
```

Sebelum menjalankan lagi, telusuri dari atas ke bawah. Dua baris pertama menyimpan input tetap; baris ketiga membaca kedua nilai, melakukan `+`, lalu menyimpan hasil `5000` pada `total`; baris keempat mencetak nilai tersebut. Prediksi output, simpan, dan jalankan perintah yang sama. Output yang benar adalah `5000`.

Ganti sementara hanya `hargaKedua` dari `3000` menjadi `0`. Prediksi dulu, lalu jalankan. Output menjadi `2000`. Langkah algoritma tidak berubah karena aturan tetap “jumlahkan dua harga”; hanya nilai input yang berubah. Pulihkan `3000` sebelum melanjutkan.

## 9. Prediksi, jalankan, selidiki, ubah, dan buat

Urutan kerja ini sering diringkas dengan PRIMM: Predict (prediksi), Run (jalankan), Investigate (selidiki), Modify (ubah), dan Make (buat). Tujuannya bukan menebak output saja; kamu membandingkan prediksi dengan hasil lalu mencari alasan di dalam urutan operasi.

**Predict** — Tanpa menjalankan, tulis nilai `total` dan output dari [contoh](01-contoh-alur.js). Jelaskan nilai mana yang dijumlahkan.

**Run** — Dari akar akademi, jalankan:

```sh
node 04-logika-dan-problem-solving/01-alur-langkah/01-contoh-alur.js
```

Program mencetak `5000`. Jika output berbeda, pastikan terminal berada di akar akademi dan file contoh tidak diubah.

**Investigate** — Isi jejak sebelum melihat tabel jawaban. Perhatikan bahwa tiap baris berikut terjadi berurutan.

| Langkah | Pernyataan/operasi | Nilai sesudah langkah |
| --- | --- | --- |
| 1 | Deklarasi `hargaPertama` | `2000` |
| 2 | Deklarasi `hargaKedua` | `3000` |
| 3 | Evaluasi `hargaPertama + hargaKedua` | `5000` |
| 4 | Deklarasi `total` | `5000` |
| 5 | `console.log(total)` | Mencetak `5000` |

**Modify** — Jangan ubah file pembanding. Salin kodenya ke `percobaan-saya.js`, ubah hanya harga kedua menjadi `0`, lalu prediksi dan jalankan lagi. Catat bahwa deklarasi `total` menghitung ulang hasil dari nilai yang baru; output yang diharapkan `2000`. Setelah itu kembalikan harga ke `3000` sebelum memakai file ini untuk tugasmu.

**Make** — Buat `durasi-belajar-saya.js` dari file kosong. Masalah barumu: catatan belajar menunjukkan 35 menit pada hari pertama dan 25 menit pada hari kedua; tampilkan jumlah menit untuk dua hari. Tulis lebih dulu input, proses, dan output di `alur-saya.md`, lalu gambarkan urutannya. Terapkan konsep variabel dan penjumlahan yang sama, tetapi gunakan nama data dan program baru. Output yang diharapkan `60`; jika waktu hari kedua nol, total pada variasi itu `35`. Jalankan file dari akar akademi dan catat alasan outputnya.

## 10. Tambahkan keputusan hanya jika aturan membutuhkannya

Contoh dua harga tadi selalu melakukan penjumlahan, jadi tidak membutuhkan percabangan. Sekarang lihat aturan bisnis yang berbeda: pesanan dikenai biaya kemasan Rp1.000 jika ada sedikitnya satu barang. Untuk contoh ini, anggap `jumlahBarang` dan `totalHargaBarang` sudah diketahui. Jika tidak ada barang, biaya dan total pesanan adalah nol.

Data contoh harus konsisten: jika `jumlahBarang` bernilai nol, `totalHargaBarang` juga nol. Jika keduanya bertentangan, kebutuhan belum menjelaskan apakah data harus ditolak atau diperbaiki; algoritma ini sengaja belum menambahkan aturan validasi tersebut.

Pseudocode berikut memakai `JIKA`, `MAKA`, `JIKA TIDAK`, dan `AKHIR JIKA`. Ini juga notasi penjelas, bukan syntax yang dapat dijalankan. Kondisi `jumlahBarang > 0` menjawab pertanyaan “apakah barang ada?”.

```text
MULAI
  INPUT jumlahBarang
  INPUT totalHargaBarang
  JIKA jumlahBarang > 0 MAKA
    SET total ← totalHargaBarang + 1000
  JIKA TIDAK
    SET total ← 0
  AKHIR JIKA
  TAMPILKAN total
SELESAI
```

Saat menggambarnya, gunakan jajaran genjang untuk dua input, belah ketupat berisi `jumlahBarang > 0?`, dan dua panah berlabel `ya` serta `tidak`. Jalur `ya` menuju proses penambahan biaya; jalur `tidak` menuju proses mengisi total dengan nol. Satukan kembali kedua jalur sebelum output. Tanpa label jalur, pembaca tidak tahu kapan masing-masing langkah dipilih.

Kasus jumlah barang satu dan harga total nol menghasilkan total `1000`: barangnya tetap ada meskipun gratis. Jika kondisi diganti menjadi `totalHargaBarang > 0`, program salah untuk kasus itu. Model masalah yang tepat menentukan variabel kondisi yang tepat; jangan memakai nilai harga sebagai pengganti jumlah barang.

## 11. Praktik terbimbing — periksa jalur keputusan

Di `alur-saya.md`, tambahkan flowchart aturan biaya kemasan pada §10. Mulai dari `Mulai`, lanjutkan ke input, keputusan, dua jalur, penggabungan, output, lalu `Selesai`. Tulis label `ya` dan `tidak` pada panah keluar dari belah ketupat. Periksa bahwa setiap jalur menetapkan `total` sebelum output.

Telusuri kedua kasus ini di kertas. Jangan menjalankan program baru untuk kasus ini; tujuan latihan adalah memeriksa rancangan.

| `jumlahBarang` | `totalHargaBarang` | Jalur | `total` yang diharapkan |
| --- | --- | --- | --- |
| `1` | `0` | `ya` | `1000` |
| `0` | `0` | `tidak` | `0` |

Jika hasilmu berbeda, ikuti tiap panah dan tulis perubahan nilai. Jangan memilih jalur berdasarkan tebakan atau berdasarkan apakah nominal harganya nol.

## 12. Latihan mandiri — total pesanan kantin

**Briefing** · Kantin mencatat tiga harga tetap: Rp1.200, Rp2.800, dan Rp500. Buat program latihan yang menampilkan total pesanan normal dan total apabila harga barang ketiga diubah menjadi nol. Ini dua kumpulan data tetap, bukan aplikasi yang meminta harga dari pengguna.

Buat `mandiri-saya.js` di folder sesi dengan file kosong. Tulis kebutuhan dan pseudocode ringkas di `alur-saya.md`, lalu gambarkan flowchart untuk satu perhitungan total. Pada program, pertahankan urutan penjumlahan yang dinyatakan kebutuhan. Jangan memasukkan aturan biaya kemasan; itu hanya contoh keputusan pada §10.

Rancang dua baris keluaran sebagai dua perhitungan dari data yang disebutkan, bukan sebagai teks jawaban yang ditulis langsung. Kasus kedua memakai `1200`, `2800`, dan `0`.

**Keluaran wajib** · Dua baris angka, tepat berurutan: `4500`, lalu `4000`. Angka ditampilkan tanpa teks tambahan atau pemisah ribuan.

| Kasus | Harga | Keluaran |
| --- | --- | --- |
| Normal | `1200`, `2800`, `500` | `4500` |
| Harga item ketiga nol | `1200`, `2800`, `0` | `4000` |
| Seluruh harga nol, pemeriksaan manual tambahan | `0`, `0`, `0` | `0` |

Input pada kontrak ini adalah bilangan bulat rupiah yang tidak negatif. “Harga item nol” tidak selalu berarti pesanan kosong; jika nanti kebijakan bergantung pada keberadaan barang, jumlah barang perlu dicatat terpisah. Data seperti warna bungkus tidak diperlukan untuk menjumlahkan harga, kecuali aturan bisnis menyatakannya memengaruhi harga.

Jalankan programmu dari akar akademi:

```sh
node 04-logika-dan-problem-solving/01-alur-langkah/mandiri-saya.js
```

Lalu jalankan pemeriksa keluaran yang membaca berkas kerjamu:

```sh
node 04-logika-dan-problem-solving/uji-latihan.mjs 04.01
```

Pemeriksa itu membandingkan dua baris `stdout` dengan kontrak contoh. Ia tidak membuktikan bahwa program menghitung dengan benar: literal `4500` dan `4000` yang ditulis langsung juga dapat cocok. Karena itu, tinjau source, cocokkan setiap operasi dengan pseudocode, buat jejak manual, dan ubah harga di salinan sementara untuk memastikan hasil berubah sesuai alasanmu.

**Kriteria penerimaan**

- `mandiri-saya.js` menghasilkan dua baris sesuai kasus normal dan harga nol.
- Kedua hasil dihitung dari nilai harga masing-masing, bukan dicetak sebagai literal `4500` dan `4000`.
- `alur-saya.md` memuat input, proses, output, pseudocode, dan flowchart dengan arah yang jelas.
- Jejak manual menunjukkan nilai setelah setiap operasi pada kasus normal dan harga nol.
- Salin berkas ke `variasi-saya.js`, ubah ketiga harga menjadi nol di salinan, prediksi bahwa setiap total menjadi nol, lalu jalankan salinan dari akar akademi. Jangan ubah `mandiri-saya.js` untuk pemeriksaan tambahan itu.
- Kamu menjelaskan mengapa harga nol tidak otomatis berarti tidak ada barang, dan data mana yang dapat diabaikan untuk kebutuhan ini.

## 13. Diagnosis: perbaiki urutan operasi yang salah

Jalankan [berkas diagnosis](02-debug-alur.js) dari akar akademi:

```sh
node 04-logika-dan-problem-solving/01-alur-langkah/02-debug-alur.js
```

Program menghasilkan `-1000`, bukan total yang diharapkan `5000`. Sebelum mengubah apa pun, tulis hipotesis: operasi mana yang digunakan dan operasi mana yang dibutuhkan menurut aturan? Salin program ke berkas sementara di folder sesi, koreksi satu operasi saja, prediksi lagi, lalu jalankan ulang. Output setelah koreksi seharusnya `5000`. Bandingkan tiap baris program dengan pseudocode; jangan mengubah harga untuk menyamarkan kesalahan operator.

## 14. Pemeriksaan, batas tes, dan langkah berikutnya

`uji.test.mjs` yang berada di folder ini merupakan tes kontrak lama untuk berkas terpisah `latihan.mjs`. Perintahnya `node --test 04-logika-dan-problem-solving/01-alur-langkah/uji.test.mjs`. Berkas yang dites masih berupa starter `TODO`, jadi kegagalannya tidak mengukur latihan `mandiri-saya.js` di atas. Jangan mengisi starter atau menganggap tes itu memeriksa tugas baru. Pemeriksaan tugas sesi ini adalah `uji-latihan.mjs 04.01`, yang hanya mencocokkan output; review source dan variasi input tetap diperlukan.

Sebelum menyatakan latihan selesai, jelaskan tanpa melihat kode: apa input dan outputnya, mengapa operasi penjumlahan dilakukan sebelum pencetakan, dan bagaimana kamu mengetahui jalur `ya` atau `tidak` pada contoh biaya kemasan. Jika belum yakin, tulis kembali tabel input–proses–output lalu telusuri satu kasus setiap kali.

**Langkah berikutnya** · [04.02 — Gabungkan algoritma, array, dan object](../02-algoritma-keranjang/TEORI.md).

**Rujukan** · [R08](../../.internal/research/REFERENSI.md#r08) mendukung syntax JavaScript yang sudah dipelajari; [R10](../../.internal/research/REFERENSI.md#r10) membahas algoritma dan hubungannya dengan pemrograman; [R104](../../.internal/research/REFERENSI.md#r104) mendukung konsep dekomposisi, pola, abstraksi, dan algoritma; [R105](../../.internal/research/REFERENSI.md#r105) mendukung tujuan, arah, serta simbol flowchart.
