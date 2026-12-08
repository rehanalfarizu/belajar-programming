# 02.02 — Amati proses, thread, dan memori

**Tujuan** · Bedakan berkas program dan proses yang menjalankannya melalui dua eksekusi.

**Prasyarat** · [02.01 — Path dan folder kerja](../01-file-dan-terminal/TEORI.md).

## Dari program tersimpan menjadi proses

Berkas program tersimpan di SSD atau HDD. SSD menggunakan media elektronik. HDD menggunakan piringan magnetis. Ketika kamu menjalankan Node, macOS membuat sebuah *proses*, yaitu instansi program yang sedang berjalan dengan identitas bernama PID. Di dalamnya, satu atau lebih *thread* menjalankan pekerjaan yang dapat dijadwalkan pada CPU. Thread dalam proses yang sama berbagi ruang alamat memori. Kegiatan membaca berkas adalah contoh I/O (*input/output*), yaitu perpindahan data masuk atau keluar. Menunggu I/O yang lambat berbeda dari menghabiskan waktu untuk komputasi pada CPU.

Bayangkan naskah yang dibaca dua kali. Naskahnya dapat tetap sama, sedangkan kedua sesi pembacaan memiliki awal, akhir, dan keadaan sendiri. Pada komputer, keadaan itu mencakup nilai yang sedang dipakai dan sumber daya yang diberikan sistem operasi.

| Bagian | Perannya saat kamu menjalankan Node |
| --- | --- |
| File sumber | Menyimpan instruksi yang dapat dibaca lagi sesudah proses berakhir. |
| Proses | Memberi identitas, ruang alamat, dan akses pada sumber daya selama eksekusi. |
| Thread | Menjalankan urutan instruksi yang dapat dijadwalkan pada CPU. Setiap thread mempunyai keadaan kerja sendiri. |
| CPU | Mengeksekusi instruksi dari thread yang diberi waktu untuk berjalan. |
| RAM | Menampung bagian memori yang sedang residen. SSD atau HDD menyimpan berkas program untuk jangka lebih panjang. |

Node dapat menjalankan JavaScript pada thread utama dan tetap memakai thread lain untuk pekerjaan runtime. `process.pid` memberi identitas **proses**, sementara identitas thread adalah konsep lain. [Worker threads Node.js](https://nodejs.org/download/release/v24.11.1/docs/api/worker_threads.html).

## 1. Lihat identitas proses

1. Gunakan `lihat-proses-saya.js` di `02-komputer-dan-terminal/02-proses-dan-memori`. Jika sudah berisi pekerjaanmu, baca dulu dan gunakan salinan bernama lain untuk mengulang dari kosong. Sesuaikan nama pada perintah `node` jika memakai salinan. Ketik satu instruksi dan prediksi keluarannya.

~~~js
console.log("Nomor proses");
~~~

Simpan lalu jalankan dari akar akademi. Saat file hanya berisi instruksi ini, terminal menampilkan satu baris `Nomor proses`.

~~~sh
node 02-komputer-dan-terminal/02-proses-dan-memori/lihat-proses-saya.js
~~~

2. Pada baris berikutnya, ketik `console.log(process.pid)`. Node menyediakan `process` untuk mengakses informasi prosesnya sendiri. Titik mengambil nilai bernama `pid`. Kamu memberikan nilai itu sebagai masukan `console.log`. Prediksi jenis keluaran sebelum menyimpan.
3. Jalankan dari akar akademi dengan `node 02-komputer-dan-terminal/02-proses-dan-memori/lihat-proses-saya.js`. Kamu akan melihat label dan satu angka PID. Jalankan kembali dan bandingkan. Setiap eksekusi memulai proses baru, dan sistem operasi dapat memakai ulang nomor dari proses yang telah berakhir.

| Langkah | Bagian | Hasil |
| --- | --- | --- |
| Luncurkan Node | Shell memulai proses Node, lalu Node membaca berkas sumber. | Proses memiliki satu PID. |
| Baris 1 | Label dikirim ke terminal. | Satu baris teks. |
| Baris 2 | Nilai PID diambil dan dikirim. | Satu baris bilangan. |
| Akhir program | Eksekusi selesai dan shell menerima kendali kembali. | Prompt kembali, berkas masih tersimpan. |

## 2. Baca RSS dan heap V8

CPU memakai register dan cache untuk akses cepat. RAM menampung halaman memori aktif. Sistem operasi mengelola pemetaan antara ruang alamat yang dilihat proses dan penyimpanan yang mendukung halaman itu. Di lapisan JavaScript, *call stack* mencatat panggilan fungsi aktif. *Heap* V8 menyediakan penyimpanan dinamis yang dikelola mesin JavaScript. *Garbage collector* dapat memakai kembali penyimpanan dari objek yang tidak lagi terjangkau.

Di akhir `lihat-proses-saya.js`, tambahkan `console.log(process.memoryUsage().rss)`. Kurung pada `memoryUsage()` meminta Node mengambil sampel. Panggilan itu menghasilkan objek berisi beberapa ukuran, dan `.rss` mengambil satu angka darinya. RSS (*resident set size*) mengukur memori proses yang residen dalam RAM, dalam byte. Simpan dan jalankan. Sertakan satu baris lagi dengan `console.log(process.memoryUsage().heapUsed)` untuk mengukur bagian heap V8 yang dipakai, juga dalam byte.

Kedua fungsi pengukuran dipanggil pada waktu yang berbeda. Bandingkan lingkupnya. RSS mencakup bagian memori yang lebih luas dari heap JavaScript, sedangkan `heapUsed` memberi tahu bagian heap yang dipakai V8. Untuk memeriksa dugaan kebocoran, ulangi pekerjaan yang sama dan amati apakah pemakaian bertambah secara berkelanjutan. Dua angka yang berbeda saja belum menunjukkan penyebab. [Dokumentasi Node.js tentang pengukuran memori](https://nodejs.org/download/release/v24.11.1/docs/api/process.html#processmemoryusage).

[Kode contoh lama](02-contoh-proses.js) dapat dibaca sebagai pembanding bila masih dalam bentuk awal. Jika sudah kamu ubah selama eksperimen, simpan perubahan tersebut. [Acuan pemelihara](contoh.mjs) memakai satu sampel untuk membuktikan bahwa RSS dan heap terpakai sama-sama dapat dibaca.

## 3. Amati umur proses

Ketik `sleep 20` di terminal. `sleep` menunggu selama angka detik yang diberikan. Sambil menunggu, cari `sleep` di Activity Monitor. Akhiri percobaan dengan **Ctrl+C** pada terminal atau tunggu hingga prompt kembali. Ulangi dengan `sleep 1` dan jelaskan mengapa proses singkat sulit dilihat. Prediksi apakah proses yang sebagian besar menunggu masih dapat terlihat meskipun penggunaan CPU-nya kecil.

## Praktik mandiri dan kontrak

Buat `bukti-proses-saya.md` untuk rekan yang ingin membedakan identitas proses dan pemakaian memori. Gunakan dua eksekusi nyata. Catat perintah, PID, RSS dalam byte, heap V8 dalam byte, dan apa yang dapat disimpulkan untuk setiap eksekusi. Jelaskan apa yang terjadi pada file setelah proses berakhir.

Kontrak program `lihat-proses-saya.js` adalah empat baris. Label `Nomor proses` diikuti PID, RSS, dan heap V8 sebagai tiga bilangan bulat positif. Tes ini menjalankan berkas milikmu dan memeriksa bentuk keluaran.

~~~sh
node --test 02-komputer-dan-terminal/02-proses-dan-memori/uji-observasi.test.mjs
~~~

Periksa secara manual tempat ketiga nilai diambil. Pada salinan pribadi, tukar urutan RSS dan heap. Catat mengapa baris ketiga masih bisa berupa bilangan meski artinya berubah. Tes memeriksa bentuk data, sedangkan penelusuran kode membuktikan asal setiap angka.

## Debugging dan tes

Di salinan percobaan, salah-ejakan `pid` sebagai `pidd`. Pada objek ini, nama tersebut tidak tersedia, sehingga `console.log` mencetak `undefined` walaupun proses dapat keluar dengan status sukses. Prediksi nomor barisnya, buktikan, pulihkan ejaan, lalu uji ulang. Catat perintah dan gejala lengkap. Selesai jika kamu dapat menjelaskan beda program, proses, thread, CPU, dan RAM dari bukti yang kamu ambil.

<details>
<summary>Pemeriksaan otomatis untuk pemelihara</summary>

Perintah `node --test 02-komputer-dan-terminal/02-proses-dan-memori/uji.test.mjs` memeriksa latihan kosakata.

</details>

**Langkah berikutnya** · [02.03 — Telusuri bilangan biner dan teks](../03-bit-byte-dan-teks/TEORI.md).

**Rujukan** · [R03](../../.internal/research/REFERENSI.md#r03), [R22](../../.internal/research/REFERENSI.md#r22), [R45](../../.internal/research/REFERENSI.md#r45), [R95](../../.internal/research/REFERENSI.md#r95).
