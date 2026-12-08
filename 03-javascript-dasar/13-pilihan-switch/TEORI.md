# 03.13 — Pilih aksi dari beberapa kode tetap

**Tujuan** · Memilih satu cabang dari beberapa nilai kode yang telah ditetapkan, menjelaskan titik masuk dan keluar `switch`, serta mengenali kapan `if` lebih sesuai.

**Prasyarat** · [03.06 — Kondisi](../06-kondisi/TEORI.md) untuk pemilihan cabang, [03.09 — Fungsi](../09-fungsi/TEORI.md) untuk mengembalikan hasil, dan [03.12 — Tata bahasa](../12-tata-bahasa/TEORI.md) untuk ekspresi serta statement. Kamu telah memakai string, `const`, `let`, `undefined`, perbandingan, assignment, dan `console.log`.

**Peran berkas** · [TEORI.md](TEORI.md) adalah bacaan dan tutorial. [Contoh pembanding](01-contoh-switch.js) menunjukkan satu kode yang cocok. [Contoh diagnosis](02-debug-switch.js) memiliki `break` yang hilang. `tutorial-switch-saya.js`, `diagnosis-switch-saya.js`, dan `mandiri-saya.js` adalah berkas kerja terpisah, bukan berkas yang diisi otomatis. Tes lama [uji.test.mjs](uji.test.mjs) memeriksa `latihan.mjs`, bukan tugas mandiri.

## 1. Kapan `switch` membantu?

Layanan pengiriman menerima kode tetap seperti `"pickup"` atau `"courier"` lalu perlu memilih label. Dengan `if`, program dapat menguji satu kondisi dan beralih ke cabang. `switch` menyediakan bentuk yang teratur ketika satu nilai dibandingkan dengan beberapa pilihan tetap.

`switch` kurang tepat untuk rentang seperti “jumlah kurang dari 20”, beberapa syarat gabungan, atau pilihan yang hanya memiliki dua hasil sederhana. Dalam keadaan itu, `if` sering membuat kondisi lebih mudah dibaca. Jangan memilih `switch` karena terlihat lebih panjang atau lebih “canggih”; pilih bentuk yang paling jelas menyatakan kebutuhan.

Model sakelar membantu membayangkan program memilih satu jalur, tetapi sakelar listrik tidak menggambarkan semua perilaku bahasa. Dalam JavaScript, label `case` menandai kemungkinan titik masuk ke urutan statement. Setelah masuk, eksekusi dapat berlanjut ke statement pada `case` berikutnya; karena itu kita juga harus memahami `break`.

## 2. Siapkan nilai sebelum membuat cabang

Buat berkas kosong `tutorial-switch-saya.js` di `03-javascript-dasar/13-pilihan-switch`. Ketik kode berikut sebagai seluruh isi:

```js
const code = 'pickup';
let label;

console.log(code);
console.log(label);
```

`code` menyimpan nilai kode yang diterima; `const` dipakai karena contoh tidak mengganti kode itu. `label` memakai `let` karena nilai hasil akan diisi cabang. Deklarasi `let label;` tanpa initializer membuat nilai awalnya `undefined`. Ini bukan label teks `"undefined"` dan bukan string kosong.

Simpan dengan **⌘S**. Prediksi dua baris keluaran beserta alasan, lalu dari akar akademi jalankan:

```sh
node 03-javascript-dasar/13-pilihan-switch/tutorial-switch-saya.js
```

Hasil awal adalah:

```text
pickup
undefined
```

Program belum memiliki aturan yang mengubah kode menjadi label; karena itu baris kedua menunjukkan bahwa `label` belum diberi nilai.

## 3. Tambahkan satu pilihan `case`

Ganti seluruh isi `tutorial-switch-saya.js` dengan kode berikut:

```js
const code = 'pickup';
let label;

switch (code) {
  case 'pickup':
    label = 'Ambil';
    break;
}

console.log(label);
```

`switch (code)` mengevaluasi ekspresi `code` satu kali. Kurung kurawal membungkus badan switch. `case 'pickup':` menyediakan nilai yang dibandingkan dengan hasil ekspresi tersebut; tanda titik dua mengawali statement cabangnya. Untuk contoh ini, perbandingan menggunakan kesamaan ketat: nilai string harus sama, termasuk jenis dan huruf besar-kecil.

Jika nilainya cocok, eksekusi mulai dari statement setelah titik dua. `label = 'Ambil';` mengisi variabel hasil. `break;` menghentikan switch dan melanjutkan program pada statement sesudah kurung kurawal, yaitu `console.log(label);`. `break` tidak menghentikan seluruh program.

Prediksi lalu jalankan perintah yang sama. Keluaran:

```text
Ambil
```

Tanpa `break`, JavaScript tidak otomatis berhenti setelah statement pada cabang cocok. Sesi ini memakai `break` agar setiap kode memilih satu label saja.

`return` berbeda dari `break`. `break` meninggalkan `switch` tetapi program meneruskan statement setelah blok. Jika `switch` berada di dalam fungsi, `return` mengirim nilai kepada pemanggil dan mengakhiri fungsi; akibatnya switch juga berhenti. Contoh alternatif berikut menggunakan fungsi yang sudah dipelajari, tetapi belum perlu diketik ke berkas tutorial utama:

```js
function getLabel(code) {
  switch (code) {
    case 'pickup':
      return 'Ambil';
    default:
      return 'Tidak dikenal';
  }
}

console.log(getLabel('pickup'));
```

Cabang yang memakai `return` tidak membutuhkan `break`, karena eksekusi fungsi berakhir lebih dahulu. Jika fungsi harus menyimpan hasil lalu melakukan pekerjaan lain setelah `switch`, gunakan pola variabel `label` dan `break` seperti tutorial.

## 4. Tambahkan pilihan lain dan cabang `default`

Ganti seluruh isi berkas dengan versi lengkap berikut agar posisi `case` dan `default` terlihat bersama:

```js
const code = 'pickup';
let label;

switch (code) {
  case 'pickup':
    label = 'Ambil';
    break;
  case 'courier':
    label = 'Kirim';
    break;
  default:
    label = 'Tidak dikenal';
}

console.log(label);
```

Setiap `case` membandingkan nilai kode dengan nilai yang ditulis pada label itu. Hanya cabang dengan nilai cocok yang dipilih, selama tidak terjadi fall-through dari cabang sebelumnya. `default` dipilih jika tidak ada `case` yang cocok. Berdasarkan konvensi, letakkan `default` paling akhir agar alurnya mudah dibaca; bahasa mengizinkan posisi lain, tetapi itu bukan pola yang dibutuhkan di sini.

Prediksi hasil untuk `code = 'pickup'`, kemudian ubah hanya string menjadi `'courier'`, prediksi lagi, simpan dan jalankan. Hasilnya berturut-turut `Ambil` dan `Kirim`. Ubah menjadi `'bike'` dan jalankan sekali lagi; cabang `default` menghasilkan `Tidak dikenal`. Pulihkan `code` menjadi `'pickup'` sebelum melanjutkan.

| Nilai `code` | Titik masuk | Statement yang mengisi `label` | Keluaran |
| --- | --- | --- | --- |
| `'pickup'` | `case 'pickup'` | `label = 'Ambil'` | `Ambil` |
| `'courier'` | `case 'courier'` | `label = 'Kirim'` | `Kirim` |
| `'bike'` | `default` | `label = 'Tidak dikenal'` | `Tidak dikenal` |

## 5. Lacak fall-through ketika `break` tidak ada

*Fall-through* berarti eksekusi yang sudah masuk satu `case` meneruskan statement ke bawah, termasuk statement di `case` berikutnya, sampai menemukan `break` atau mencapai akhir switch. JavaScript tidak menguji ulang nilai `code` pada setiap label setelah eksekusi masuk. Karena itu, `case` bukan cabang `if` yang otomatis berhenti.

Buat salinan `diagnosis-switch-saya.js` dari kode pada subbab 4. Hapus hanya `break;` setelah `label = 'Ambil';`. Dengan `code` tetap `'pickup'`, eksekusi mengisi `label` dengan `'Ambil'`, lalu meneruskan ke statement pada `case 'courier'`, mengubah nilai menjadi `'Kirim'`, dan berhenti pada `break` di cabang itu. Output akhir menjadi `Kirim`.

Prediksi dan jalankan salinan tersebut:

```sh
node 03-javascript-dasar/13-pilihan-switch/diagnosis-switch-saya.js
```

Pulihkan `break;`, simpan, dan jalankan lagi. Hasilnya kembali `Ambil`. Fall-through dapat dipakai dengan sengaja untuk menggabungkan beberapa label ke statement yang sama, tetapi penghilangan `break` yang tidak disengaja sering menyebabkan bug. Di latihan sesi ini, tiap kode memiliki satu hasil sehingga setiap cabang yang mengisi label diakhiri `break`.

## 6. Pahami kecocokan ketat dan batas normalisasi

Nilai `case` dicocokkan secara ketat, bukan dengan konversi otomatis. String `'pickup'` cocok dengan `'pickup'`, tetapi tidak dengan `'Pickup'`, `'PICKUP'`, atau string kosong. Angka `1` tidak sama dengan string `'1'`. Jika kode yang diterima belum dikenal, `default` yang menghasilkan pesan penolakan.

Pada tutorial, ganti `code` menjadi `'PICKUP'`, prediksi lalu jalankan. Keluaran menjadi `Tidak dikenal`. Pulihkan `code` menjadi `'pickup'` sebelum subbab berikutnya. Jangan menambahkan `toLowerCase()` atau menghapus spasi tanpa kebutuhan yang disepakati: normalisasi mengubah kontrak program dan bisa menyamarkan input yang seharusnya ditolak.

Ekspresi pada `switch (...)` dievaluasi satu kali untuk menentukan nilai yang akan dicocokkan. JavaScript mengevaluasi ekspresi `case` berurutan sampai menemukan kecocokan pertama atau kehabisan daftar; setelah titik masuk ditemukan, ekspresi `case` yang lebih bawah tidak diuji ulang, meski statement mengalami fall-through. Selanjutnya JavaScript menjalankan statement sesuai urutan sampai `break` atau akhir badan. Nilai `default` bukan nilai pembanding khusus, melainkan jalur cadangan ketika tidak ada kecocokan.

## 7. Bandingkan dengan `if`

Untuk membandingkan perilaku yang sama, buat `perbandingan-if-saya.js` dari berkas kosong dan ketik seluruh isi:

```js
const code = 'pickup';
let label;

if (code === 'pickup') {
  label = 'Ambil';
} else if (code === 'courier') {
  label = 'Kirim';
} else {
  label = 'Tidak dikenal';
}

console.log(label);
```

`===` membandingkan nilai dan jenis tanpa konversi; bila kondisi pertama salah, JavaScript memeriksa `else if`, lalu menjalankan `else` jika semua kondisi salah. Prediksi lalu jalankan dari akar akademi:

```sh
node 03-javascript-dasar/13-pilihan-switch/perbandingan-if-saya.js
```

Keluaran awal adalah `Ambil`. Ubah hanya kode menjadi `'courier'`, lalu `'bike'`; hasilnya menjadi `Kirim` dan `Tidak dikenal`. Kedua bentuk dapat menyatakan kontrak label yang sama. `if` lebih mudah diperluas ketika syarat berbentuk rentang, misalnya `quantity < 20`, atau ketika beberapa nilai harus diperiksa dalam satu kondisi. Untuk dua cabang sederhana, `if/else` sering lebih ringkas daripada switch.

Pada masalah kecil ini, keduanya cukup sederhana. Pilih bentuk yang membuat daftar pilihan dan jalur default terlihat jelas bagi orang yang nanti membaca dan mengubah kode. Jangan membuat helper, object pemetaan, atau abstraksi tambahan sebelum kebutuhan nyata memerlukannya.

## 8. Prediksi, jalankan, selidiki, modifikasi, lalu buat

Sebelum melihat pembanding, jawab dari ingatan:

1. Berapa kali ekspresi `code` dievaluasi untuk memilih cabang?
2. Apa yang menghentikan fall-through setelah label `Ambil` diberikan?
3. Apa hasil untuk string `'SIMPAN'`?
4. Apakah `default` mencocokkan string tertentu?

Catat prediksi dan alasan, jalankan `tutorial-switch-saya.js`, lalu bandingkan dengan output. Buat salinan bernama `jejak-switch-saya.js`; ubah hanya nilai `code` dari `'pickup'` menjadi `'courier'`, prediksi dan jalankan:

```sh
node 03-javascript-dasar/13-pilihan-switch/jejak-switch-saya.js
```

Bandingkan output, lalu coba kode tidak dikenal. Setelah mengamati tiga hasil, hapus `break` pada satu cabang di salinan dan tulis urutan setiap assignment ke `label`. Pulihkan `break`. Untuk membuat program baru, gunakan kontrak latihan mandiri berikutnya, bukan hanya mengganti string pada contoh.

## 9. Debugging: hentikan cabang pada titik yang benar

Berkas [contoh diagnosis](02-debug-switch.js) memiliki `code = 'pickup'`. Jalankan dari akar akademi:

```sh
node 03-javascript-dasar/13-pilihan-switch/02-debug-switch.js
```

Gejala awal adalah `Kirim`, padahal nilai input `pickup` seharusnya menghasilkan `Ambil`. Periksa urutan statement pada `case 'pickup'`. Nilai cocok dan assignment pertama memang terjadi, tetapi tanpa `break` eksekusi berlanjut ke `case 'courier'` dan menimpa label. Buat salinan `diagnosis-switch-saya.js`, tambahkan `break;` tepat setelah assignment pickup, prediksi, simpan, dan jalankan ulang. Output yang benar `Ambil`.

Uji juga input yang tidak cocok. Pastikan default memberi label `Tidak dikenal`. Perbaikan baru terbukti setelah gejala awal direproduksi, penyebabnya ditelusuri, satu bagian diubah, dan hasil tes ulang sesuai.

## 10. Praktik terbimbing: pilih cara menerima makanan

Buat `praktik-switch-saya.js` dari berkas kosong. Kantin memiliki tiga kode metode: `'ambil'` berarti `Ambil sendiri`, `'antar'` berarti `Antar ke meja`, dan semua nilai lain berarti `Metode tidak dikenal`.

Ketik kode awal berikut sebagai seluruh isi:

```js
const method = 'ambil';
let label;

switch (method) {
  case 'ambil':
    label = 'Ambil sendiri';
    break;
  default:
    label = 'Metode tidak dikenal';
}

console.log(label);
```

Prediksi dan jalankan dari akar akademi:

```sh
node 03-javascript-dasar/13-pilihan-switch/praktik-switch-saya.js
```

Hasil awal adalah `Ambil sendiri`. Sisipkan potongan berikut tepat sebelum `default`; bagian lain tidak berubah:

```js
  case 'antar':
    label = 'Antar ke meja';
    break;
```

Prediksi lalu jalankan; untuk input awal output tidak berubah.

Ubah hanya nilai `method` menjadi `'antar'`, prediksi dan jalankan. Keluaran menjadi `Antar ke meja`. Terakhir uji `'ANTAR'` dan string kosong; keduanya harus menghasilkan `Metode tidak dikenal`. Jelaskan peran `case`, `break`, dan `default` untuk setiap hasil.

## 11. Latihan mandiri: petakan kode layanan gudang

Layanan peminjaman memakai kode tindakan `'simpan'` dan `'antar'`. Buat `mandiri-saya.js` dari berkas kosong di folder sesi dan tulis fungsi `dispatchLabel(code)` yang mengembalikan label:

- `'simpan'` menghasilkan `Masukkan rak`.
- `'antar'` menghasilkan `Kirim petugas`.
- Semua nilai string lain menghasilkan `Belum dikenal`.

Gunakan `switch` dan buat pemanggilan berurutan untuk `'simpan'`, `'antar'`, string kosong, dan `'SIMPAN'`. Fungsi harus mengembalikan satu string per pemanggilan dan tidak mencetak dari dalam fungsi. Program mencetak hasil pemanggilan di luar fungsi.

**Kriteria penerimaan**

- `mandiri-saya.js` mendefinisikan fungsi `dispatchLabel(code)` dengan cabang dua kode dan default.
- Kedua kode yang didukung mendapat label yang tepat.
- String kosong dan kode beda kapitalisasi ditangani sebagai tidak dikenal.
- Setiap cabang berhenti tanpa fall-through; fungsi mengembalikan nilai.
- Output tepat empat baris sesuai data dan urutan kontrak.
- Kamu bisa menjelaskan titik masuk dan titik keluar untuk setiap input.

Prediksi keluaran dan tuliskan alasan sebelum menjalankan. Simpan, lalu dari akar akademi jalankan:

```sh
node 03-javascript-dasar/13-pilihan-switch/mandiri-saya.js
```

## 12. Evaluasi, tes, dan langkah berikutnya

Dari akar akademi, uji keluaran berkas mandirimu:

```sh
node 03-javascript-dasar/uji-latihan.mjs 03.13
```

Pemeriksa menjalankan `mandiri-saya.js` dan membandingkan empat baris `stdout` dengan kontrak contoh. Lulus pemeriksa belum membuktikan setiap cabang berhenti di tempat yang benar; tinjau source, telusuri input yang cocok dan tidak cocok, lalu uji variasi di salinan. Jangan menambah output debug ke berkas mandiri karena akan mengubah kontrak empat baris.

Tes legacy `node --test 03-javascript-dasar/13-pilihan-switch/uji.test.mjs` memeriksa `deliveryLabel` pada `latihan.mjs`, bukan fungsi `dispatchLabel` mandirimu. Starter lama masih berisi TODO; selama TODO belum dikerjakan, kegagalan tes itu menunjukkan starter belum selesai dan tidak menilai latihan baru. Jangan menyalin jawaban ke starter atau memakai tes tersebut sebagai bukti tugas mandiri.

**Selesai jika** · Kamu dapat menjelaskan kecocokan ketat, cabang default, fall-through, posisi `break`, perbedaan return dan break, serta alasan memilih switch atau if. Catat prediksi, output, jejak, perbaikan bug dan bantuan yang dipakai dalam [jurnal](../../30-progres-belajar/JURNAL.md). Jurnal adalah bukti proses, bukan penilaian kemampuan otomatis.

**Remedial** · Buat tabel untuk nilai input, case yang cocok, assignment, dan titik keluar. Uji ulang satu kode cocok, kode tidak dikenal, dan perbedaan kapitalisasi. Minta [petunjuk konseptual](../../30-progres-belajar/TUTOR.md) jika belum dapat menjelaskan jalurnya.

**Langkah berikutnya** · [14 — Tulis pemeriksaan perilaku](../14-pemeriksaan-perilaku.md).

**Rujukan** · [R13](../../.internal/research/REFERENSI.md#r13) untuk alur kontrol dan pilihan cabang; [R103](../../.internal/research/REFERENSI.md#r103) untuk semantik switch, strict matching, `default`, fall-through, `break`, dan `return`.
