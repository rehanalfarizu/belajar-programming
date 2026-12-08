# 03.08 — Hentikan loop pada kondisi yang tepat

**Tujuan** · Jelaskan kemajuan keadaan menuju kondisi berhenti, lalu bedakan while, break, continue dan do...while melalui jejak.

**Prasyarat** · [03.07 — for](../07-perulangan-for/TEORI.md). Kamu sudah bisa menelusuri kondisi sebelum badan, assignment, penghitung dan akumulator, serta kasus nol putaran.

Kerjakan subbab berurutan. [Contoh](01-contoh-while.js) menggabungkan tiga tahap yang akan kamu coba terpisah. [Diagnosis](02-debug-while.js) memiliki arah perbandingan keliru. Pertahankan pekerjaan lama; tutorial memakai file baru.

## 1. Pilih pengulangan berdasarkan kondisi keadaan

Pada for, kita menempatkan penghitung dan pembaruannya di kepala loop. Ada kebutuhan yang lebih mudah dibaca melalui keadaan yang masih harus dipenuhi. Sebagai contoh, proses hitung mundur berjalan selama jumlah tersisa masih positif. Kata “selama” dapat diterjemahkan ke keyword `while`.

`while` memeriksa kondisi sebelum setiap putaran. Jika kondisi benar, badan dijalankan, lalu program kembali memeriksa kondisi. Jika salah sejak awal, badan tidak berjalan sama sekali. Perubahan keadaan diletakkan di badan, sehingga pembuat program harus dapat menunjukkan langkah yang membuat kondisi akhirnya salah.

Bayangkan petugas mengosongkan empat kotak, satu kotak tiap kegiatan. Jumlah tersisa berkurang sampai nol. Analogi ini menyoroti kemajuan. Dalam program, label “pengulangan” tidak menjamin kemajuan itu. Kondisi yang terus benar dengan nilai yang tidak berubah dapat membuat program tidak selesai.

## 2. Ketik satu loop tanpa break atau continue

Buat `tutorial-while-saya.js` dari berkas kosong di `03-javascript-dasar/08-perulangan-while`. Jika sudah ada karya dengan nama itu, pilih nama baru. Ketik program berikut.

```js
let remaining = 4;
while (remaining > 0) {
  remaining = remaining - 1;
  console.log(remaining);
}
```

`while` adalah keyword. Kurung biasa mengapit kondisi `remaining > 0`. Kurung kurawal membatasi badan. Ada satu pengurangan dan satu cetak dalam tiap putaran. `let` dipakai karena `remaining` menerima assignment baru. Tidak ada bagian pembaruan otomatis di kepala while seperti bagian ketiga for.

Prediksi urutan nilai, simpan dengan **⌘S** dan jalankan dari akar akademi di terminal VS Code.

```sh
node 03-javascript-dasar/08-perulangan-while/tutorial-while-saya.js
```

Hasilnya 3, 2, 1 dan 0 pada empat baris. Kondisi pertama membaca 4, kemudian pengurangan menghasilkan 3 sebelum cetak pertama. Number 4 tidak tercetak karena posisi cetaknya setelah pengurangan. Setelah cetak 0, kondisi `0 > 0` salah dan loop berakhir.

Ubah nilai awal menjadi 0. Prediksi tidak ada output karena badan tidak masuk. Ubah menjadi 1 dan periksa satu baris 0. Pulihkan 4 sebelum melanjutkan. Pada setiap perubahan, simpan dan pakai perintah tutorial yang sama.

## 3. break menghentikan loop terdekat segera

Kebutuhan baru meminta angka positif saja. Sesudah pengurangan menghasilkan nol, kita ingin keluar sebelum cetak. Ganti seluruh isi berkas tutorial dengan tahap berikut.

```js
let remaining = 4;
while (remaining > 0) {
  remaining = remaining - 1;
  if (remaining === 0) {
    break;
  }
  console.log(remaining);
}
```

`break` adalah instruksi untuk keluar dari pengulangan terdekat. Baris setelah break dalam putaran itu tidak dijalankan. Pada kasus nol ini, program juga tidak memulai putaran while berikutnya. Prediksi hasil 3, 2 dan 1, lalu simpan serta jalankan.

Bentuk ini menunjukkan lokasi penghentian di tengah badan. Jika kebutuhan dapat dinyatakan sepenuhnya melalui kondisi while dan urutan yang lebih sederhana, break belum tentu diperlukan. Pada rangkaian tutorial ini kita memakai perubahan kecil agar kamu dapat melihat tepat pekerjaan mana yang dilewati.

**Investigasi** · Jika cetak dipindah sebelum pemeriksaan nol, jelaskan apakah nol kembali muncul. Lakukan pada salinan bernama `variasi-while-saya.js` di folder sesi dan jalankan `node 03-javascript-dasar/08-perulangan-while/variasi-while-saya.js`. Pertahankan tutorial utama untuk tahap berikutnya.

## 4. continue melewati sisa satu putaran

Kebutuhan berikutnya juga melewati tampilan angka 2. Tambahkan pemeriksaan berikut sesudah blok if untuk nol dan sebelum cetak pada tutorial utama.

```js
if (remaining === 2) {
  continue;
}
```

`continue` mengakhiri badan pada putaran sekarang, kemudian alur while kembali memeriksa kondisi. Ia tidak keluar dari seluruh loop. Karena pengurangan telah terjadi sebelum pemeriksaan ini, keadaan tetap maju dari 2 ke 1 pada putaran berikutnya.

Program lengkap setelah penambahan adalah berikut.

```js
let remaining = 4;
while (remaining > 0) {
  remaining = remaining - 1;
  if (remaining === 0) {
    break;
  }
  if (remaining === 2) {
    continue;
  }
  console.log(remaining);
}
```

Tulis jejak sebelum menjalankan. Harapannya 3 lalu 1. Saat nilai 2 diperoleh, hanya sisa badan yang dilewati. Saat nilai 0 diperoleh, break mengakhiri loop.

| Putaran | Nilai sebelum badan | Setelah pengurangan | Jalur | Output |
| --- | --- | --- | --- | --- |
| 1 | 4 | 3 | Kedua if gagal | 3 |
| 2 | 3 | 2 | Continue | Tidak ada |
| 3 | 2 | 1 | Kedua if gagal | 1 |
| 4 | 1 | 0 | Break | Tidak ada |

Ganti awal 4 menjadi 2, prediksi hanya 1, lalu buktikan. Untuk awal 0, tidak ada putaran. Cocokkan dengan [contoh bawaan](01-contoh-while.js) melalui `node 03-javascript-dasar/08-perulangan-while/01-contoh-while.js` setelah memulihkan 4.

## 5. Pastikan setiap jalur membawa keadaan menuju berhenti

Continue dapat melewati pembaruan jika pembaruan ditulis terlalu akhir. Bayangkan kondisi `remaining === 2` diperiksa sebelum pengurangan, lalu cabangnya langsung continue. Pada nilai 2, sisa badan dilewati, termasuk pengurangan. Pengujian while berikutnya melihat nilai 2 lagi. Keadaan itu dapat terulang tanpa batas.

Jangan menjalankan variasi tersebut sebagai langkah awal. Telusuri dua putaran pada kertas atau debugger dan buktikan bahwa nilainya tidak maju. Perbaiki urutan sehingga pengurangan terjadi sebelum continue, atau gunakan struktur kondisi yang tetap memperbarui keadaan pada semua jalur. Jika percobaan sendiri telanjur tidak berhenti, tekan **Ctrl+C** di terminal.

For dan while mempunyai perbedaan pada tempat continue melanjutkan alur. Pada while, ia menuju pengujian kondisi. Pada for, bagian pembaruan kepala dijalankan sebelum pengujian berikutnya. Pilih bentuk yang memudahkan pembaca melihat kemajuan. Jangan menganggap continue selalu melakukan pembaruan nilai yang kamu tulis di badan.

## 6. do...while menjalankan badan sebelum pengujian

Beberapa kebutuhan menyatakan pekerjaan pertama harus dilakukan sebelum menilai apakah perlu mengulang. Bentuk `do...while` menempatkan pengujian setelah badan. Buat `tutorial-do-while-saya.js` sebagai file baru pada folder sesi. Jika nama sudah dipakai untuk karya lama, pilih nama baru dan sesuaikan perintah. Ketik contoh berikut.

```js
let attempts = 1;
do {
  console.log(attempts);
  attempts = attempts + 1;
} while (attempts < 1);
```

`do` membuka badan yang dijalankan lebih dahulu. Sesudah kurung kurawal penutup, `while (...)` menilai apakah putaran berikutnya diperlukan. Titik koma setelah kurung mengakhiri statement do...while. Jangan menghilangkan bagian penutup itu ketika mengetik.

Prediksi jumlah baris, simpan dan jalankan dari akar.

```sh
node 03-javascript-dasar/08-perulangan-while/tutorial-do-while-saya.js
```

Output adalah 1. Badan pertama berjalan, attempts menjadi 2, lalu kondisi `2 < 1` salah. Jika perbandingan yang sama diperiksa sebelum badan melalui while, badan tidak akan masuk ketika nilai awal 1. Gunakan do...while hanya ketika “setidaknya sekali” sesuai kebutuhan. Untuk wadah yang targetnya sudah nol, pengisian wajib sekali justru dapat melanggar kebutuhan tanpa penambahan.

## 7. Bangun alasan berhenti sebelum menulis pengisian

Wadah perlu mencapai sedikitnya 10 liter. Kita mulai dari 0 dan menambah 4 tiap putaran. Nilai yang bergerak adalah volume. Penghitung putaran merupakan data kedua untuk laporan. Dalam bahasa manusia, selama volume belum mencapai target, tambahkan satu dosis lalu hitung satu kegiatan pengisian.

Karena dosis positif, volume bergerak 0,4,8,12. Syarat `volume < target` akhirnya salah pada 12. Syarat `volume !== target` berbahaya untuk kebutuhan ini karena deret tidak pernah mencapai 10 persis. Nama operator yang dipilih harus sesuai arti “sedikitnya”, bukan “harus sama”.

| Volume sebelum pengujian | Apakah di bawah 10? | Perubahan bila masuk | Putaran selesai |
| --- | --- | --- | --- |
| 0 | true | Menjadi 4 | 1 |
| 4 | true | Menjadi 8 | 2 |
| 8 | true | Menjadi 12 | 3 |
| 12 | false | Tidak ada | 3 |

Ini merupakan logika tugas mandiri. Terjemahkan sendiri ke deklarasi, kondisi, assignment serta dua cetak. Kamu sudah melihat masing-masing bagian pada tutorial lain, tetapi belum diberi program jawaban pengisian lengkap.

Jika dosis 0, kemajuan tersebut hilang. Kontrak latihan mensyaratkan dosis positif dan target nonnegatif. Penanganan input di luar kontrak memerlukan pemeriksaan tambahan. Jika kapasitas tidak boleh dilampaui, rumus dosis terakhir harus berbeda. Jangan diam-diam mengubah aturan “setidaknya” menjadi “tepat” tanpa meninjau kebutuhan.

## 8. Praktikum, variasi dan diagnosis

Buat `mandiri-saya.js` pada folder sesi dari berkas kosong jika belum ada. Pertahankan hasil lama. Hitung pengisian wadah melalui while sesuai logika sebelumnya. Cetak jumlah putaran pada baris pertama dan volume akhir pada baris kedua. Untuk target 10 dan dosis 4, hasilnya 3 lalu 12.

```sh
node 03-javascript-dasar/08-perulangan-while/mandiri-saya.js
node 03-javascript-dasar/uji-latihan.mjs 03.08
```

Tes hanya mencocokkan dua baris dataset contoh. Tunjukkan letak while, sumber data target/dosis, pembaruan volume serta penghitung, dan alasan kondisi terakhir gagal. Salin pekerjaan menjadi `variasi-pengisian-saya.js` dengan nama baru jika diperlukan. Jalankan melalui `node 03-javascript-dasar/08-perulangan-while/variasi-pengisian-saya.js`. Ubah hanya target dengan dosis tetap 4.

| Target | Putaran | Volume akhir |
| --- | --- | --- |
| 10 | 3 | 12 |
| 8 | 2 | 8 |
| 0 | 0 | 0 |
| 1 | 1 | 4 |

Prediksi lalu catat hasil aktual setiap variasi. Untuk target 0, nilai awal sudah memenuhi kebutuhan sehingga badan tidak masuk. Menulis output 3 dan 12 secara tetap belum menunjukkan pengulangan atau kondisi yang benar.

Jalankan diagnosis bawaan dengan `node 03-javascript-dasar/08-perulangan-while/02-debug-while.js`. Pada sumber awal, kondisi `volume > target` salah sejak 0 melawan 10 sehingga output 0. Reproduksi di salinan, jelaskan arah perbandingan, perbaiki dan uji target yang terlampaui. Jika berkas telah berubah selama belajar, gunakan kondisi awal tersebut pada file diagnosis milikmu.

Untuk transfer, petugas mengurangi antrean sejumlah satu pekerjaan setiap putaran sampai tidak ada pekerjaan tersisa. Tentukan sendiri jumlah awal, cetak nomor pekerjaan yang masih tersisa setelah tiap pengurangan, dan tulis kasus awal 0. Buat program baru, jelaskan kemajuan menuju berhenti, serta bandingkan letak cetaknya dengan laporan akhir wadah. Setelahnya kerjakan [Mini Project stok](03-mini-project-stok.md).

**Selesai jika** kamu dapat menelusuri kondisi awal/akhir, menjelaskan perbedaan break dan continue, membuktikan kemajuan semua jalur, memilih while atau do...while berdasarkan kebutuhan, dan membuat program mandiri yang mengikuti variasi input. Bukti debugger berasal dari pengamatan nyata; tabel manual dapat digunakan bila GUI belum dioperasikan.

**Remedial** · Hapus break/continue pada salinan dan telusuri dua putaran while biasa. Tambahkan satu mekanisme setelah jalur dasar dipahami. Catat prediksi, hasil, diagnosis serta bantuan di [jurnal](../../30-progres-belajar/JURNAL.md). Gunakan [tutor](../../30-progres-belajar/TUTOR.md) untuk satu kesulitan dahulu.

<details>
<summary>Kontrak dan tes latihan sebelumnya</summary>

Simpan pekerjaan lama di tempatnya jika kamu pernah menggunakan starter ini. Jalur utama memakai pemeriksaan hasil pada berkas `.js` milikmu.

Sebuah wadah memuat `0` liter. Tambahkan `4` liter per putaran dengan `while` sampai setidaknya `10` liter. Input tetap nonnegatif dan dosis positif. Cetak jumlah putaran dan isi akhir pada dua baris. Uji manual target nol sebelum memulihkan target `10`. Jalankan `node 03-javascript-dasar/08-perulangan-while/latihan.mjs`, lalu tes di bawah.

```sh
node --test 03-javascript-dasar/08-perulangan-while/uji.test.mjs
```

Tes memeriksa hasil latihan. Pada starter, kegagalan adalah tanda pekerjaan belum selesai. Simpan perubahan sebelum menjalankan tes lagi.

</details>

**Langkah berikutnya** · [Mini Project stok](03-mini-project-stok.md).

**Rujukan** · [R14](../../.internal/research/REFERENSI.md#r14), [R15](../../.internal/research/REFERENSI.md#r15). [MDN · while](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/while), [MDN · do...while](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/do...while), [MDN · continue](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/continue).
