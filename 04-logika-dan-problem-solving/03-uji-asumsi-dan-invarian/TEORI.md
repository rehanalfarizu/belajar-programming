# 04.03 — Uji asumsi dengan contoh penyangkal

**Tujuan** · Rumuskan kontrak hitungan, temukan masukan kecil yang membedakan dua dugaan, dan jelaskan mengapa penghitung tetap benar setelah setiap putaran.

**Prasyarat** · [04.02 — Gabungkan algoritma, array, dan object](../02-algoritma-keranjang/TEORI.md), [03.06 — Kondisi](../../03-javascript-dasar/06-kondisi/TEORI.md), [03.07 — Perulangan `for`](../../03-javascript-dasar/07-perulangan-for/TEORI.md), [03.09 — Fungsi](../../03-javascript-dasar/09-fungsi/TEORI.md), dan [03.10 — Array](../../03-javascript-dasar/10-array/TEORI.md). Kamu perlu dapat membandingkan angka, membaca array dengan indeks, mengikuti penghitung dalam loop, serta memakai parameter dan `return`.

**Peran berkas** · [Contoh](01-contoh-invarian.js) menghitung stok yang memenuhi batas. [Diagnosis](02-debug-invarian.js) sengaja menambahkan nilai stok alih-alih menghitung catatan. Bangun dan uji program sendiri pada berkas baru.

## 1. Tetapkan pertanyaan dan kontrak

Operator gudang ingin tahu berapa jenis barang yang memiliki stok sedikitnya tiga unit. Data contoh adalah daftar jumlah stok `[3, 2, 7]`; ambang minimumnya `3`. Aturan “sedikitnya tiga” berarti nilai yang sama dengan tiga juga dihitung. Jawaban untuk data ini adalah `2`: stok `3` dan `7` memenuhi aturan, sedangkan `2` tidak.

Kontrak menyebut masukan yang didukung, aturan, hasil dan batasnya:

- Masukan berupa array padat berisi bilangan bulat stok dan satu bilangan bulat minimum.
- Setiap nilai dalam data latihan berada antara `-1.000.000` dan `1.000.000`; program menerima data yang sudah sesuai, bukan memvalidasi bentuk masukan.
- Syarat inklusif adalah `nilai >= minimum`.
- Hasil adalah banyaknya elemen yang memenuhi syarat; duplikat dihitung sebagai elemen terpisah.
- Array kosong menghasilkan `0`.
- Algoritma membaca array, tetapi tidak mengubahnya.

Kontrak bukan uraian tentang bagaimana kode dibuat. Ia mengatakan perilaku apa yang diharapkan. Loop, penghitung, dan operator adalah pilihan implementasi untuk menghasilkan perilaku tersebut.

## 2. Bedakan asumsi, dugaan, dan bukti

Asumsi adalah syarat yang dianggap benar tentang masukan atau konteks sebelum algoritma dipakai. Dalam latihan ini, kita mengasumsikan masukan sudah berupa array bilangan bulat dan ambangnya juga bilangan bulat. Program tidak memeriksa atau memperbaiki masukan yang melanggar kontrak; hal itu harus ditambahkan jika aplikasi membutuhkannya.

Dugaan adalah klaim yang masih perlu diuji, misalnya “menggunakan `>` sama saja dengan aturan sedikitnya”. Bukti adalah alasan yang dapat diperiksa, seperti menelusuri kondisi pada masukan tepat di ambang. Satu keluaran yang kebetulan benar belum membuktikan dugaan untuk semua masukan.

Menulis asumsi secara jelas mencegah kita salah menafsirkan hasil. Bila data salah bentuk, hasil uji di luar kontrak tidak menjawab apakah algoritma memenuhi aturan yang disepakati.

## 3. Pilih contoh penyangkal yang membedakan aturan

Contoh penyangkal adalah masukan sah yang memperlihatkan suatu dugaan tidak selalu benar. Untuk membedakan `nilai >= minimum` dari `nilai > minimum`, gunakan satu nilai yang tepat sama dengan batas:

| Nilai | Minimum | `>=` | `>` |
| ---: | ---: | --- | --- |
| 3 | 3 | memenuhi | tidak memenuhi |

Dengan input ini, kedua aturan menghasilkan jawaban berbeda: aturan kontrak menghitung satu item, sedangkan dugaan eksklusif tidak menghitungnya. Nilai `4` bukan contoh penyangkal yang baik untuk dua dugaan itu karena keduanya menghitungnya. Pilih masukan terkecil yang mengisolasi perbedaan agar penyebabnya jelas.

Contoh penyangkal menguji klaim tertentu; ia bukan pengganti semua tes. Setelah aturan batas diuji, tetap periksa daftar kosong, beberapa kecocokan, dan nilai yang berada di bawah ambang.

## 4. Bedakan menghitung catatan dari menjumlahkan nilainya

Untuk pertanyaan “berapa banyak nilai yang memenuhi?”, penghitung berubah satu kali untuk setiap nilai yang lolos. Untuk pertanyaan “berapa total stok yang lolos?”, penjumlah menambahkan nilai stok. Keduanya tidak dapat dipertukarkan.

Pada satu stok `5` dengan minimum `3`, hasil hitungan adalah `1`, tetapi hasil penjumlahan adalah `5`. Ini contoh paling kecil untuk membantah dugaan bahwa boleh menambahkan nilai barang ke penghitung.

Gunakan nama `count` untuk banyak catatan dan `total` untuk jumlah nominal. Jika kebutuhan meminta kedua hasil, pelihara dua nilai dengan alasan yang jelas. Jangan menebak makna angka hanya dari output akhir.

## 5. Rancang loop dan penghitung

Pseudocode berikut menjelaskan algoritma tanpa bergantung pada JavaScript:

```text
SET count menjadi 0
SET index menjadi 0
SELAMA index kurang dari banyaknya nilai
  AMBIL nilai pada index
  JIKA nilai lebih besar atau sama dengan minimum
    TAMBAHKAN 1 ke count
  TAMBAHKAN 1 ke index
KEMBALIKAN count
```

`count` dimulai dari nol karena belum ada nilai yang diperiksa. Untuk setiap nilai yang memenuhi syarat, ia bertambah satu; jika tidak memenuhi, ia tidak berubah. `index` tetap maju setelah kedua kemungkinan, sehingga nilai berikutnya akan diperiksa.

`index` mulai dari nol karena indeks array pertama adalah `0`. Kondisi `index < values.length` menjaga loop tetap di dalam daftar. Saat indeks mencapai panjang array, kondisi salah dan loop berhenti. Untuk array kosong, kondisi awal `0 < 0` sudah salah; tidak ada elemen yang diakses dan hasil tetap nol.

## 6. Pahami invarian loop melalui tiga tahap

Invarian loop adalah pernyataan tentang keadaan yang tetap benar pada titik yang sama di setiap putaran. Untuk penghitung ini, pernyataannya ialah:

> Sebelum memeriksa `values[index]`, `count` sama dengan jumlah nilai yang memenuhi batas di antara indeks `0` sampai `index - 1`.

Tiga bagian berikut menjelaskan mengapa pernyataan itu berlaku:

1. **Awal** — Sebelum putaran pertama, bagian yang sudah dibaca kosong. Tidak ada nilainya yang memenuhi batas, dan `count` dimulai dari `0`. Jadi invarian benar.
2. **Pemeliharaan** — Jika nilai saat ini memenuhi batas, algoritma menambah `count` satu. Jika tidak, hitungan tidak berubah. Dalam kedua kasus, setelah indeks maju, `count` sama dengan banyaknya nilai yang memenuhi batas pada bagian daftar yang sudah dibaca. Invarian tetap benar.
3. **Akhir** — Indeks bertambah satu setiap putaran dan array memiliki panjang tetap. Akhirnya `index` sama dengan `values.length`, kondisi loop salah, dan seluruh array sudah diproses. Invarian lalu menyatakan bahwa `count` adalah jumlah semua nilai yang memenuhi kontrak.

Invarian membantu menemukan letak kesalahan. Jika pernyataan itu benar sebelum loop tetapi salah setelah satu putaran, periksa perubahan penghitung atau batas kondisi. Jika ia benar setelah semua putaran, hasil akhir mengikuti kontrak karena tidak ada elemen tersisa yang belum diperiksa.

## 7. Bangun program bertahap dari file kosong

Buat `percobaan-saya.js` di folder `04-logika-dan-problem-solving/03-uji-asumsi-dan-invarian`. Setiap kali memeriksa, simpan file dan jalankan perintah ini dari akar akademi:

```sh
node 04-logika-dan-problem-solving/03-uji-asumsi-dan-invarian/percobaan-saya.js
```

### 7.1 Uji batas dengan satu nilai

Isi file kosong dengan kode berikut:

```js
const minimum = 3;
const stock = 3;
let count = 0;

if (stock >= minimum) {
  count = count + 1;
}

console.log(count);
```

`const` menyimpan nilai tetap untuk `minimum` dan `stock`; `let` dipakai untuk `count` karena nilainya dapat berubah. Tanda kurung setelah `if` membatasi perbandingan. Kurung kurawal berisi langkah yang dijalankan hanya jika perbandingan benar. `>=` berarti “lebih besar atau sama dengan”; `=` pada `count = count + 1` menyimpan hasil penambahan kembali ke `count`.

Sebelum menjalankan, prediksi output. Hasilnya `1`: `3 >= 3` benar, sehingga penghitung berubah dari `0` menjadi `1`, lalu nilai dicetak.

### 7.2 Gunakan contoh penyangkal terkecil

Ubah **hanya** `>=` menjadi `>`. Tulis prediksi, simpan, lalu jalankan lagi. Output menjadi `0`, sebab `3 > 3` salah. Satu nilai tepat batas sudah cukup untuk membantah anggapan bahwa kedua operator selalu sama.

Pulihkan `>=` sebelum mengubah program menjadi loop. Jangan mengubah nilai data untuk membuat keluaran kembali benar; bukti yang dicari adalah perbedaan perilaku kedua operator pada input yang sama.

### 7.3 Ulangi pemeriksaan untuk daftar

Sekarang **ganti seluruh isi** file dengan versi yang memeriksa semua nilai:

```js
const stocks = [3, 2, 7];
const minimum = 3;
let count = 0;

for (let index = 0; index < stocks.length; index = index + 1) {
  const stock = stocks[index];
  if (stock >= minimum) {
    count = count + 1;
  }
}

console.log(count);
```

Array `stocks` berisi tiga nilai berurutan. Bagian `let index = 0` menyiapkan indeks; `index < stocks.length` menguji apakah masih ada nilai; `index = index + 1` maju setelah badan loop. `stocks[index]` mengambil satu nilai. `if` hanya menjalankan penambahan jika syarat inklusif benar.

Isi tabel jejak sebelum menjalankan. Output akhirnya `2`, karena nilai `3` dan `7` memenuhi batas. Hanya `count` yang dicetak, bukan total unit stok.

## 8. Baca, prediksi, dan telusuri contoh

Sebelum menjalankan [contoh](01-contoh-invarian.js), prediksi hasil dan jelaskan nilai mana yang akan menaikkan penghitung. Dari akar akademi, jalankan:

```sh
node 04-logika-dan-problem-solving/03-uji-asumsi-dan-invarian/01-contoh-invarian.js
```

Outputnya `2`. Isi jejak ini dengan alasan sebelum melihat penjelasannya:

| Langkah | `index` | `stock` | `stock >= 3` | `count` setelah kondisi |
| --- | ---: | ---: | --- | ---: |
| Sebelum loop | — | — | — | 0 |
| Putaran pertama | 0 | 3 | benar | 1 |
| Putaran kedua | 1 | 2 | salah | 1 |
| Putaran ketiga | 2 | 7 | benar | 2 |
| Setelah loop | 3 | — | loop selesai | 2 |

Setelah putaran pertama, bagian yang sudah diproses hanya `[3]`, jadi `count` harus satu. Setelah putaran kedua, bagian itu `[3, 2]`, jadi `count` tetap satu. Setelah putaran ketiga, seluruh daftar diproses dan hitungannya dua.

## 9. PRIMM: uji dugaan, bukan sekadar output

**Predict** — Sebelum menjalankan, prediksi hasil jika kondisi contoh diubah dari `>=` menjadi `>`. Beri alasan untuk nilai `3`, `2`, dan `7` secara terpisah.

**Run** — Jalankan contoh pada §8 dan cocokkan output `2` dengan prediksi awal.

**Investigate** — Untuk setiap putaran, catat `index`, `stock`, hasil kondisi, dan nilai `count` sesudahnya. Periksa bahwa nilai yang tidak cocok tetap membuat indeks bergerak.

**Modify** — Salin contoh ke `percobaan-saya.js`, ubah satu operator menjadi `>`, jalankan, lalu pulihkan `>=`. Dengan data `[3, 2, 7]`, hasil eksklusif menjadi `1`; nilai tepat batas yang hilang menjelaskan perbedaannya.

**Make** — Buat `hitung-hari-suhu-saya.js` dari file kosong. Masalah baru: sebuah alat mencatat suhu harian `[18, 17, 20]` derajat, dan laporan ingin menghitung jumlah hari yang mencapai sedikitnya `18` derajat. Tulis input, aturan, output, pseudocode, dan jejak; prediksi hasil `2` sebelum menulis program. Jelaskan mengapa hari dengan suhu `17` tidak menambah penghitung.

## 10. Praktik terbimbing — jumlah paket yang melewati batas

Gudang memeriksa panjang tiga paket `[3, 2, 7]` sentimeter. Tugasnya menghitung paket dengan panjang sedikitnya `3` sentimeter. Gunakan `percobaan-saya.js` pada §7.3.

Gambarkan flowchart: `Mulai` → siapkan penghitung dan indeks → keputusan “masih ada nilai?” → jika ya, baca satu nilai → keputusan “nilai >= minimum?” → naikkan penghitung hanya pada jalur ya → maju ke indeks berikutnya → kembali ke keputusan “masih ada nilai?” → jika tidak, tampilkan penghitung → `Selesai`. Labeli semua jalur ya/tidak. Jalur yang tidak memenuhi batas tetap harus bergerak ke indeks berikutnya.

Jejaki dua variasi tanpa menjalankan sebelum memprediksi:

| Nilai | Minimum | Hasil yang diharapkan |
| --- | ---: | ---: |
| `[4]` | 3 | 1 |
| `[3]` | 3 | 1 |

Kasus kedua penting karena tepat di batas. Ubah program sementara untuk mencoba kedua kasus, lalu pulihkan data awal. Periksa bahwa flowchart, pseudocode, dan kondisi kode menyatakan aturan inklusif yang sama.

## 11. Latihan mandiri — hitung hari yang melewati ambang suhu

**Briefing** · Sensor mencatat suhu harian. Buat fungsi yang mengembalikan berapa hari dengan suhu sama dengan atau lebih tinggi daripada ambang yang ditentukan. Masalah ini memakai konteks berbeda dari stok barang dan panjang paket.

Buat `mandiri-saya.js` dari file kosong di folder sesi. Definisikan `countAtLeast(values, minimum)` untuk array padat berisi bilangan bulat dalam rentang `-1.000.000` sampai `1.000.000`. `minimum` juga bilangan bulat pada rentang tersebut. Setiap elemen dihitung sendiri, termasuk duplikat; array kosong menghasilkan `0`. Fungsi tidak memvalidasi masukan di luar kontrak dan tidak mengubah array.

Gunakan bentuk deklarasi fungsi yang dipelajari pada 03.09. Parameter `values` dan `minimum` menerima data saat fungsi dipanggil; fungsi mengembalikan angka dengan `return`, sedangkan pemanggil menampilkannya. Setelah fungsi didefinisikan, `console.log(countAtLeast([2, 3, 3], 3));` memanggilnya dengan array dan ambang `3`, lalu mencetak nilai yang dikembalikan.

Tampilkan hasil untuk tiga kasus berikut:

| Masukan | Hasil |
| --- | ---: |
| `[2, 3, 3]`, minimum `3` | 2 |
| `[]`, minimum `3` | 0 |
| `[-2]`, minimum `-2` | 1 |

Keluaran program harus tepat tiga baris: `2`, `0`, `1`. Kasus pertama menghitung dua nilai yang memenuhi, termasuk duplikat; kasus kedua tidak memulai putaran; kasus ketiga membuktikan bilangan negatif tepat di batas tetap dihitung.

Jalankan program dari akar akademi:

```sh
node 04-logika-dan-problem-solving/03-uji-asumsi-dan-invarian/mandiri-saya.js
```

Lalu jalankan pemeriksa keluaran:

```sh
node 04-logika-dan-problem-solving/uji-latihan.mjs 04.03
```

Pemeriksa mencocokkan tiga baris `stdout`, bukan bukti invarian atau logika. Program yang mencetak literal `2`, `0`, `1` dapat lolos pemeriksaan output. Tinjau source, buat tabel jejak, dan uji salinan dengan operator `>` pada nilai tepat batas.

**Kriteria penerimaan**

- `countAtLeast` mengembalikan jumlah elemen yang memenuhi syarat; ia tidak mencetak dari dalam fungsi.
- Tiga kasus kontrak menghasilkan keluaran yang ditetapkan.
- Duplikat dihitung per elemen dan array kosong mengembalikan nol.
- Contoh `[3]` dengan minimum `3` menunjukkan perbedaan antara `>=` dan `>`.
- Data input tidak berubah setelah pemanggilan fungsi.
- Penjelasan menghubungkan setiap putaran, nilai penghitung, invarian, dan hasil setelah loop.

## 12. Diagnosis: jumlah nilai bukan jumlah elemen

Jalankan [berkas diagnosis](02-debug-invarian.js) dari akar akademi:

```sh
node 04-logika-dan-problem-solving/03-uji-asumsi-dan-invarian/02-debug-invarian.js
```

Output awalnya `7`, padahal hanya satu dari dua nilai yang memenuhi batas `3`. Periksa badan `if`: program menambahkan `stock` ke `count`, sehingga ia menjumlahkan besar nilai, bukan menghitung elemen. Salin kode ke berkas sementara, ubah hanya operasi penghitung menjadi penambahan satu, prediksi, lalu jalankan ulang. Output setelah koreksi harus `1`.

Kasus satu nilai `5` dengan minimum `3` adalah contoh penyangkal yang kecil untuk membedakan implementasi salah (hasil `5`) dari kontrak hitungan (hasil `1`). Jangan mengubah daftar bug agar hasilnya kebetulan cocok.

## 13. Tes lama, refleksi, dan langkah berikutnya

`uji.test.mjs` pada folder ini menguji starter `latihan.mjs`, bukan `mandiri-saya.js`. Perintahnya `node --test 04-logika-dan-problem-solving/03-uji-asumsi-dan-invarian/uji.test.mjs`. Starter masih memiliki `TODO`, jadi tes legacy sengaja tidak dijalankan dan tidak boleh diisi untuk membuatnya lulus. Pemeriksa `uji-latihan.mjs 04.03` hanya membandingkan output; source dan jejak tetap menjadi bukti terpisah.

**Refleksi** · Mengapa daftar satu nilai tepat di ambang lebih informatif daripada daftar yang nilainya semua jauh di atas ambang? Bagaimana kamu tahu loop akhirnya berhenti? Tunjukkan pernyataan invarian sebelum putaran pertama dan sesudah putaran terakhir.

**Penerapan** · Gunakan teknik ini saat meninjau aturan penerimaan laporan stok atau alarm kapasitas. Mulailah dari kontrak, lalu pilih kasus batas yang dapat membantah dugaan implementasi.

**Remedial** · Buat tiga kolom: nilai, kondisi, dan penghitung sesudah kondisi. Lakukan untuk array kosong dan satu nilai tepat di batas. Bila masih buntu, minta [petunjuk bertahap](../../30-progres-belajar/TUTOR.md). Catat prediksi dan hasil di [jurnal](../../30-progres-belajar/JURNAL.md).

**Langkah berikutnya** · [04 — Mini Project](../04-mini-project.md).

**Rujukan** · [R10](../../.internal/research/REFERENSI.md#r10) mendukung konteks algoritma; [R13](../../.internal/research/REFERENSI.md#r13) kondisi; [R14](../../.internal/research/REFERENSI.md#r14) loop; [R17](../../.internal/research/REFERENSI.md#r17) array; [R19](../../.internal/research/REFERENSI.md#r19) test runner yang sudah ada.
