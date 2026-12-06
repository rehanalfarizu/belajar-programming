# 02.02 — Amati proses, thread, dan memori

**Tujuan** · Bedakan berkas program dan proses yang menjalankannya melalui dua eksekusi.

**Prasyarat** · [02.01 — Path dan folder kerja](../01-file-dan-terminal/TEORI.md).

## Tutorial kecil — Lihat identitas proses

Berkas program tersimpan di SSD atau HDD. SSD menggunakan media elektronik. HDD menggunakan piringan magnetis. Ketika kamu menjalankan Node, macOS membuat sebuah *proses*, yaitu instansi program yang sedang berjalan dengan identitas bernama PID. Di dalamnya, satu atau lebih *thread* menjalankan pekerjaan yang dapat dijadwalkan pada CPU. Thread dalam proses yang sama berbagi ruang alamat memori. Kegiatan membaca berkas adalah contoh I/O (*input/output*), yaitu perpindahan data masuk atau keluar. Menunggu I/O yang lambat berbeda dari menghabiskan waktu untuk komputasi pada CPU.

1. Buat `lihat-proses-saya.js` di `02-komputer-dan-terminal/02-proses-dan-memori`. Ketik dan jalankan satu instruksi yang mencetak label `Nomor proses`.
2. Pada baris berikutnya, ketik `console.log(process.pid)`. Node menyediakan `process` untuk mengakses informasi prosesnya sendiri. Titik mengambil nilai bernama `pid`. Kamu memberikan nilai itu sebagai masukan `console.log`. Prediksi jenis keluaran sebelum menyimpan.
3. Jalankan dari akar akademi dengan `node 02-komputer-dan-terminal/02-proses-dan-memori/lihat-proses-saya.js`. Kamu akan melihat label dan satu angka PID. Jalankan kembali dan bandingkan. Setiap eksekusi memulai proses baru, dan sistem operasi dapat memakai ulang nomor dari proses yang telah berakhir.

| Langkah | Bagian | Hasil |
| --- | --- | --- |
| Luncurkan Node | Berkas sumber dibaca. | Proses memiliki satu PID. |
| Baris 1 | Label dikirim ke terminal. | Satu baris teks. |
| Baris 2 | Nilai PID diambil dan dikirim. | Satu baris bilangan. |
| Akhir program | Eksekusi selesai dan shell menerima kendali kembali. | Prompt kembali, berkas masih tersimpan. |

## Tutorial kecil — Baca satu sampel memori

CPU memakai register dan cache untuk akses cepat. RAM menampung halaman memori aktif. Sistem operasi mengelola pemetaan antara ruang alamat yang dilihat proses dan penyimpanan yang mendukung halaman itu. Di lapisan JavaScript, *call stack* mencatat panggilan fungsi aktif. *Heap* V8 menyediakan penyimpanan dinamis yang dikelola mesin JavaScript. *Garbage collector* dapat memakai kembali penyimpanan dari objek yang tidak lagi terjangkau.

Di akhir `lihat-proses-saya.js`, tambahkan `console.log(process.memoryUsage().rss)`. Kurung pertama pada `memoryUsage()` meminta Node mengambil satu sampel. `.rss` mengambil angka dari sampel itu. *Resident set size* adalah ukuran memori proses yang residen dalam RAM, dalam byte. Coba ganti `rss` dengan `heapUsed` dan prediksi satuannya. `heapUsed` mengukur bagian heap V8 yang dipakai. Karena keduanya diambil pada eksekusi berbeda, gunakan besaran ini untuk menjelaskan jenis pengukuran dan hindari menyimpulkan perbedaan pasti dari angka tunggal.

Gunakan [alat observasi](02-contoh-proses.js) jika perlu pembanding. `node 02-komputer-dan-terminal/02-proses-dan-memori/02-contoh-proses.js` mencetak label, PID, RSS, dan ukuran heap, masing-masing pada satu baris. Ketiga angka dapat berubah antareksekusi.

## Praktik terbimbing dan mandiri

Ketik `sleep 20` di terminal. `sleep` menunggu selama angka detik yang diberikan. Sambil menunggu, cari `sleep` di Activity Monitor. Akhiri percobaan dengan **Ctrl+C** pada terminal atau tunggu hingga prompt kembali. Ulangi dengan `sleep 1` dan jelaskan mengapa proses singkat sulit dilihat. Amati satu indikator CPU atau memori dari aplikasi yang tetap terbuka.

Untuk kerja mandiri, buat `bukti-proses-saya.md` di folder sesi. Pilih dua kali eksekusi program sebagai masukan. Buat tabel berisi satu baris per eksekusi dengan PID, angka memori, satuan, dan pengamatan. Sertakan perintah, penjelasan apa yang terjadi pada berkas sesudah proses selesai, dan apa yang dapat disimpulkan dari kasus proses singkat. Batasannya satu sampel tiap eksekusi dan angka asli dari perangkatmu. Hasil yang diterima bisa diperiksa orang lain dengan mengikuti perintah dan melihat label serta tiga angka. Tanyakan apakah dua angka berbeda sudah cukup untuk menyatakan adanya kebocoran memori.

## Debugging dan tes

Di salinan percobaan, salah-ejakan `pid` sebagai `pidd`. Prediksi hasilnya. `undefined` pada percobaan ini berarti nama properti yang dicari tidak ditemukan. Pulihkan ejaan, simpan, dan cocokkan lagi dengan bilangan PID. Catat perintah dan gejala lengkap. Selesai jika kamu dapat menjelaskan beda program, proses, thread, CPU, dan RAM dari bukti yang kamu ambil.

<details>
<summary>Pemeriksaan otomatis untuk pemelihara</summary>

Perintah `node --test 02-komputer-dan-terminal/02-proses-dan-memori/uji.test.mjs` memeriksa latihan kosakata.

</details>

**Langkah berikutnya** · [02.03 — Telusuri bilangan biner dan teks](../03-bit-byte-dan-teks/TEORI.md).

**Rujukan** · [R03](../../.internal/research/REFERENSI.md#r03), [R22](../../.internal/research/REFERENSI.md#r22), [R45](../../.internal/research/REFERENSI.md#r45), [R95](../../.internal/research/REFERENSI.md#r95).
