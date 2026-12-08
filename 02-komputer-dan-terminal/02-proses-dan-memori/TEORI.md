# 02.02 — Amati proses, thread, dan memori

**Tujuan** · Bedakan berkas program, proses yang menjalankannya, dan dua ukuran memori melalui bukti eksekusi.

**Prasyarat** · [02.01 — Path dan folder kerja](../01-file-dan-terminal/TEORI.md). Kamu sudah bisa membuat berkas, menyimpan dengan **⌘S**, menjalankan `node` dan menemukan folder kerja melalui `pwd`.

Kerjakan satu subbab dahulu. Program utama akan tumbuh dari satu cetak menjadi empat cetak. Nilai PID serta memori bergantung pada eksekusi nyata, sehingga kita memeriksa arti dan bentuk datanya. Pertahankan berkas `lihat-proses-saya.js` dan [contoh lama](02-contoh-proses.js) jika pernah kamu ubah. Tutorial baru memakai nama lain.

## 1. Berkas menyimpan instruksi ketika program belum berjalan

Bayangkan petugas mempunyai naskah pengumuman. Naskah tetap tersimpan walaupun belum ada orang membacakannya. Demikian pula berkas JavaScript di disk menyimpan teks instruksi. Kamu dapat menutup terminal, membuka kembali berkas dan membaca instruksi yang sama.

SSD menyimpan data melalui media elektronik. HDD memakai piringan magnetis. Keduanya dapat menyimpan berkas melewati berakhirnya satu proses. Menyimpan perubahan di editor memperbarui berkas. Perintah `node` memulai kegiatan menjalankan isi yang tersimpan. Jika hasil masih lama, periksa kedua tindakan itu secara terpisah.

Dari Explorer, buka `02-komputer-dan-terminal/02-proses-dan-memori`. Buat `tutorial-proses-saya.js` dari kosong. Jika sudah ada karya dengan nama tersebut, pilih nama lain dan sesuaikan perintah. Ketik satu baris berikut.

```js
console.log("Nomor proses");
```

Prediksi output, simpan dan jalankan dari akar akademi di terminal VS Code.

```sh
node 02-komputer-dan-terminal/02-proses-dan-memori/tutorial-proses-saya.js
```

Satu baris `Nomor proses` muncul, lalu prompt kembali. Instruksi cetak sudah kamu pakai di Modul 01. Kali ini kita menyelidiki kegiatan yang berlangsung ketika instruksi itu dijalankan. Ubah hanya label pada salinan, simpan dan ulangi untuk membuktikan bahwa isi berkas yang tersimpan dipakai pada eksekusi baru.

## 2. Proses adalah satu kejadian program yang sedang berjalan

Saat perintah dimulai, sistem operasi memberi Node sebuah proses. Proses merupakan instansi program yang sedang berjalan, dengan identitas dan keadaan sendiri. Istilah instansi di sini berarti satu kejadian eksekusi. Berkas yang sama dapat dipakai oleh beberapa proses tanpa menjadi beberapa berkas sumber.

Analogi dua orang membaca naskah yang sama membantu melihat perbedaannya. Naskah tetap satu, sedangkan setiap pembacaan mempunyai posisi dan waktu mulai sendiri. Batas analogi itu adalah bahwa komputer mengelola ruang alamat dan sumber daya proses menurut aturan sistem operasi, bukan menurut isi cerita naskahnya.

PID adalah singkatan *process identifier*, nomor identitas proses. Tambahkan satu baris berikut setelah cetak label.

```js
console.log(process.pid);
```

Node menyediakan `process` sebagai akses informasi prosesnya sendiri. Titik meminta bagian bernama `pid`. Nilai yang dibaca diberikan kepada `console.log` melalui kurung. Titik koma menandai akhir instruksi, mengikuti gaya contoh.

Sekarang berkas lengkapnya dua baris.

```js
console.log("Nomor proses");
console.log(process.pid);
```

Prediksi jumlah baris sebelum menjalankan. Harapannya label dan satu bilangan PID. Simpan lalu jalankan perintah yang sama dua kali. Catat PID masing-masing. Setiap eksekusi memulai proses baru, tetapi sistem operasi boleh memakai ulang nomor proses yang sudah berakhir. Nomor berbeda dapat diamati tanpa menjadi syarat mutlak setiap pasangan percobaan.

| Waktu | Kegiatan | Bukti yang dapat dilihat |
| --- | --- | --- |
| Sebelum perintah | Berkas ada di disk | Tab editor dapat dibaca |
| Saat Node dimulai | Proses dibuat | Program dapat membaca PID sendiri |
| Saat cetak kedua | Nilai PID dibaca | Satu bilangan muncul |
| Sesudah selesai | Proses berakhir | Prompt kembali, berkas masih ada |

Tutup dan buka tab berkas setelah program selesai. Jelaskan mengapa teksnya masih tersedia walaupun kegiatan menjalankan program tadi telah berakhir.

## 3. Thread menjalankan pekerjaan di dalam proses

Sebuah proses mempunyai satu atau lebih thread. Thread adalah urutan pekerjaan yang dapat dijadwalkan oleh sistem operasi pada CPU. CPU menjalankan instruksi dari thread yang memperoleh giliran. Thread dalam satu proses berbagi ruang alamat, yaitu cara proses merujuk lokasi datanya. Setiap thread juga mempunyai keadaan kerja sendiri.

Pada Node, kode JavaScript sederhana ini dijalankan melalui thread utama. Node dapat memakai thread lain untuk kebutuhan lingkungan eksekusinya. Karena itu, satu proses Node tidak berarti komputer hanya mempunyai satu thread yang bekerja. `process.pid` memberi nomor proses, bukan nomor thread.

Belum perlu membuat thread baru untuk empat cetak ini. Membuatnya menambah cara koordinasi yang belum dibutuhkan. Untuk membaca dokumentasi nanti, hubungkan istilah proses dengan identitas serta sumber daya, dan thread dengan urutan kerja yang dijadwalkan. [Dokumentasi worker threads Node24.11.1](https://nodejs.org/download/release/v24.11.1/docs/api/worker_threads.html) menjadi rujukan perbedaan tersebut.

**Investigasi** · Dari dua eksekusi, jelaskan apakah bukti PID saja dapat membuktikan jumlah thread. Jawabannya belum. Bukti yang kamu ambil menyatakan identitas proses. Pengukuran harus ditafsirkan sesuai informasi yang benar-benar dibaca.

## 4. RSS mengukur memori proses yang residen

Program membutuhkan memori untuk instruksi serta data selama bekerja. RAM menampung bagian memori yang sedang berada di memori fisik. Pengukuran RSS, singkatan *resident set size*, menyatakan ukuran memori proses yang residen dalam RAM. Satuannya byte. Byte adalah satuan data yang akan dibahas lebih rinci di [02.03](../03-bit-byte-dan-teks/TEORI.md).

Tambahkan satu baris di akhir berkas tutorial dua baris tadi.

```js
console.log(process.memoryUsage().rss);
```

Baca dari bagiannya. `process.memoryUsage` memilih operasi pengukuran. Kurung `()` memanggilnya saat itu. Hasilnya sebuah catatan berisi beberapa ukuran, yang dalam JavaScript disebut object. Bagian `.rss` mengambil satu ukuran dari catatan hasil itu. `console.log` menerima angka tersebut dan menampilkannya. Kamu belum perlu membuat object atau fungsi sendiri untuk membaca hasil fasilitas Node ini.

```text
process.memoryUsage() mengambil sampel saat ini
hasil sampel memiliki bagian rss dalam byte
.rss memilih angka itu
console.log menampilkannya pada satu baris
```

Prediksi apakah output ketiga harus selalu sama. Simpan lalu jalankan ulang. Harapannya tiga baris, yaitu label, PID dan angka RSS positif. Angka dapat berubah akibat versi Node, sistem operasi, pekerjaan dan waktu pengambilan. Jangan menyalin angka contoh sebagai hasil pengukuranmu sendiri.

## 5. Heap V8 mempunyai lingkup pengukuran yang lebih khusus

V8 adalah mesin yang dipakai Node untuk menjalankan JavaScript. Heap V8 merupakan area penyimpanan dinamis untuk data yang dikelola mesin tersebut. Dalam catatan pengukuran Node, `heapUsed` menyatakan bagian heap V8 yang sedang dipakai. RSS mencakup memori proses lebih luas, termasuk bagian lain di luar heap JavaScript.

Tambahkan satu baris terakhir berikut.

```js
console.log(process.memoryUsage().heapUsed);
```

Bentuk pemanggilannya sama dengan tahap RSS. Kali ini, nama bagian hasil yang diambil adalah `heapUsed`. Kapitalisasi `U` perlu cocok. Dua panggilan `memoryUsage()` pada program terjadi pada waktu berbeda, sehingga jangan memperlakukannya sebagai satu sampel serentak.

Program lengkap yang telah kamu ketik sekarang mempunyai empat baris berikut.

```js
console.log("Nomor proses");
console.log(process.pid);
console.log(process.memoryUsage().rss);
console.log(process.memoryUsage().heapUsed);
```

Simpan, prediksi urutan dan jalankan. Harapannya satu label lalu PID, RSS dan heap terpakai sebagai tiga bilangan bulat positif. Jelaskan dari kode sumber asal setiap angka. Membandingkan dua angka memori belum cukup untuk menyimpulkan kebocoran atau menyalahkan satu baris program.

[Acuan pemelihara](contoh.mjs) mengambil satu sampel untuk pembanding. Kamu dapat membacanya sesudah eksperimen dasar. Variabel dan object di dalamnya akan dibahas di tahap pemrograman berikutnya. [Dokumentasi memoryUsage Node24.11.1](https://nodejs.org/download/release/v24.11.1/docs/api/process.html#processmemoryusage) menjelaskan lingkup ukuran yang diambil.

## 6. Amati proses yang cukup lama untuk ditemukan

Proses empat cetak biasanya berakhir cepat, sehingga sulit dicari dengan tangan pada Activity Monitor. Kita memakai program yang menunggu agar umur proses dapat diamati tanpa menambah syntax timer JavaScript.

Buka Activity Monitor terlebih dahulu melalui Spotlight dengan **⌘Space**, ketik nama aplikasi dan buka. Siapkan kolom pencariannya. Setelah itu, ketik perintah berikut di terminal.

```sh
sleep 20
```

`sleep` adalah nama program. Angka 20 adalah argumen durasi dalam detik. Selama menunggu, prompt belum kembali karena shell menunggu program itu selesai. Kembali ke Activity Monitor yang sudah terbuka dan cari `sleep` pada kolom pencarian. Perhatikan proses dapat ada walaupun pemakaian CPU kecil.

Tunggu sampai selesai atau tekan **Ctrl+C** pada terminal. Ulangi dengan `sleep 1` dan bandingkan kesulitan menemukan prosesnya. Catat pengamatan nyata. Jika aplikasi belum dibuka atau proses tidak tertangkap, tulis hal itu sebagai batas observasi.

CPU digunakan untuk komputasi, sedangkan program juga dapat menunggu data dari disk atau jaringan. Perpindahan data masuk/keluar disebut I/O. Menunggu tidak selalu berarti CPU sibuk. Memeriksa gejala itu memerlukan pengamatan yang sesuai, bukan kesimpulan dari lamanya program saja.

## 7. Peta orientasi memori untuk tahap berikutnya

Bagian ini merupakan peta orientasi, belum menjadi target hafalan atau bukti penguasaan sesi. Ukuran yang perlu kamu baca tetap PID, RSS dan heap terpakai.

Register adalah tempat penyimpanan kecil yang digunakan CPU saat menjalankan instruksi. Cache menyimpan data dekat CPU untuk mengurangi sebagian waktu akses. RAM dan disk mempunyai peran berbeda dalam sistem. Sistem operasi mengelola pemetaan ruang alamat proses, sehingga angka yang dilihat proses tidak langsung menjadi penjelasan susunan fisik semua datanya.

Pada lapisan eksekusi JavaScript, call stack mencatat panggilan fungsi yang sedang aktif. Garbage collector mengelola pengambilan kembali penyimpanan dari object yang sudah tidak terjangkau oleh program. Kedua istilah menjelaskan bagian mekanisme yang akan diperdalam setelah fungsi dan object dipahami. Mengamati `heapUsed` sekali belum membuktikan kapan collector bekerja atau object mana yang dilepas.

Hubungkan kembali ke tujuan pengukuran. Untuk membedakan program dan proses, PID sudah membantu. Untuk mengamati ukuran memori, gunakan RSS dan heap sesuai lingkupnya. Untuk menyelidiki kebocoran, diperlukan pengulangan pekerjaan serta bukti retensi, yang dipelajari pada [05.14](../../05-javascript-lanjutan/14-retensi-dan-memori/TEORI.md). Kamu belum diminta mendiagnosis kebocoran dari empat baris ini.

## 8. Praktik terbimbing dan tugas mandiri

**Latihan terbimbing** · Buat `lihat-proses-saya.js` dari berkas kosong jika belum ada. Jika berkasnya sudah berisi pekerjaan, pertahankan dan baca dahulu. Buat program empat baris dengan label `Nomor proses`, lalu PID proses nyata, RSS dan heap terpakai. Gunakan fasilitas pengukuran yang telah dicoba. Tulis prediksi bentuk hasil dan simpan sebelum menjalankan.

```sh
node 02-komputer-dan-terminal/02-proses-dan-memori/lihat-proses-saya.js
node --test 02-komputer-dan-terminal/02-proses-dan-memori/uji-observasi.test.mjs
```

Pemeriksa menjalankan berkas milikmu, memeriksa label dan tiga angka positif. Review source tetap diperlukan untuk memastikan angka benar-benar berasal dari PID serta dua ukuran yang diminta. Pada salinan, tukar urutan RSS dan heap. Prediksi mengapa tes bentuk angka masih dapat lulus walaupun arti urutan menjadi salah. Pulihkan urutan pada salinan setelah mencatat bukti.

Buat `bukti-proses-saya.md` untuk rekan yang ingin memahami hasil. Catat dua eksekusi nyata, perintah, PID, satuan RSS serta heap, dan simpulan yang dibatasi bukti. Jelaskan apa yang terjadi pada file setelah proses selesai. **Latihan mandiri dengan kebutuhan berbeda** · Tim dukungan membutuhkan format laporan singkat untuk mencocokkan proses dengan pemakaian RAM. Buat `profil-pengukuran-saya.js` di folder sesi dari berkas kosong jika belum ada. Cetak lima baris berurutan, yaitu teks `Pemeriksaan inventaris`, label `PID`, PID nyata, label `RSS dalam byte`, dan RSS nyata. Tentukan sendiri instruksi yang membaca dua nilai tersebut. Laporan ini tidak meminta heap. Jangan menuliskan nomor hasil ukur sebagai literal jawaban.

```sh
node 02-komputer-dan-terminal/02-proses-dan-memori/profil-pengukuran-saya.js
```

Sebelum menjalankan, tulis prediksi bentuk lima baris. Jalankan dua kali, cocokkan setiap label dengan sumber nilainya, lalu pada salinan ubah label kegiatan menjadi `Pemeriksaan loket` tanpa mengubah pembacaan PID/RSS. Jelaskan bagian yang berubah dan bagian yang tetap melakukan pengukuran. Untuk diagnosis, salah-ejakan nama ukuran pada salinan dan buktikan cara menemukan penyebab dari baris output. Pemeriksaan tugas ini manual terhadap file serta hasil nyata, bukan melalui tes empat baris sebelumnya. Lampirkan jejak dan batas simpulan dalam dokumen bukti. Tidak perlu timer atau mengedit karya lama.

## 9. Debugging dan evaluasi

Pada salinan, salah-ejakan `.pid` menjadi `.pidd`. Prediksi baris kedua. Node menyediakan `pid`, sedangkan bagian bernama `pidd` tidak tersedia pada object ini. Hasil pembacaannya adalah nilai khusus `undefined`, yang menyatakan tidak ada nilai melalui bagian itu. Program masih dapat selesai dengan status sukses walaupun kebutuhan data tidak terpenuhi.

Buktikan gejalanya, cocokkan ejaan dengan dokumentasi, perbaiki satu karakter, simpan dan jalankan kembali. Periksa apakah gejala hilang tanpa mengganti angka hasil secara langsung. Pertahankan [contoh lama yang mungkin sudah kamu ubah](02-contoh-proses.js) sebagai riwayat kerja.

**Selesai jika** kamu dapat menjelaskan perbedaan file, proses dan thread; menunjukkan asal tiga angka dari kode; menyebut satuan serta batas simpulan pengukuran; dan mereproduksi satu gejala di salinan beserta perbaikannya. Catat hasil serta tingkat bantuan dalam [jurnal](../../30-progres-belajar/JURNAL.md). Pengamatan Activity Monitor dinilai dari bukti yang kamu ambil sendiri.

<details>
<summary>Pemeriksaan otomatis untuk pemelihara</summary>

Perintah `node --test 02-komputer-dan-terminal/02-proses-dan-memori/uji.test.mjs` memeriksa latihan kosakata.

</details>

**Langkah berikutnya** · [02.03 — Telusuri bilangan biner dan teks](../03-bit-byte-dan-teks/TEORI.md).

**Rujukan** · [R03](../../.internal/research/REFERENSI.md#r03), [R22](../../.internal/research/REFERENSI.md#r22), [R45](../../.internal/research/REFERENSI.md#r45), [R95](../../.internal/research/REFERENSI.md#r95).
