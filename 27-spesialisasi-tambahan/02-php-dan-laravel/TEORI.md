# 27.02 — PHP, Composer dan Laravel

Baca peran PHP dalam web, jenis nilai, serta ekosistemnya. Gunakan [latihan fungsi PHP dari berkas kosong](../07-laravel-php/TUTORIAL.md#1-ketik-fungsi-php-pertamamu) untuk membuktikan pemahaman.

**Prasyarat** · [27.01](../01-pilih-spesialisasi/TEORI.md), [HTTP backend](../../13-backend-engineering/00-panduan.md).

## PHP, HTTP, dan browser

PHP memberi aturan menulis program dan runtime untuk menjalankannya. Di terminal, `php nama-layanan.php` membaca berkas dan menjalankan kode pada proses CLI. Pada situs yang memakai PHP, browser mengirim permintaan HTTP. Web server meneruskan permintaan yang sesuai ke aplikasi PHP, PHP menjalankan kode sisi server, lalu server mengirim respons berupa HTML, JSON, atau data lain. Browser menerima hasil respons itu dan memutuskan bagaimana menampilkannya.

Pemisahan ini menjelaskan dua cara latihan. Pada CLI, kamu dapat menguji fungsi validasi tanpa web server. Pada aplikasi web, metode, alamat, header, dan isi HTTP menjadi bagian dari kontrak. Fungsi dapat bekerja benar saat dipanggil langsung dan rute masih dapat gagal karena metode atau alamat tidak cocok. [Pengantar PHP](https://www.php.net/manual/en/intro-whatis.php), [HTTP backend](../../13-backend-engineering/00-panduan.md).

## Sintaks, nilai, dan keputusan

| Unsur | Makna dan alasan pemakaiannya |
| --- | --- |
| `<?php` | Beri tanda bahwa bagian berikutnya berisi kode PHP. Pada berkas yang hanya berisi PHP, tag penutup biasanya dihilangkan untuk mencegah keluaran spasi yang tidak disengaja. |
| `$nama = 'Booking';` | Simpan teks pada variabel. Tanda `$` menjadi bagian penulisan nama variabel, dan titik koma menutup pernyataan. |
| `int`, `float`, `string`, `bool`, `null` | Bedakan bilangan bulat, pecahan, teks, benar atau salah, dan ketiadaan nilai. `0`, `false`, `''`, dan `null` mewakili keadaan yang berbeda. |
| `['nama' => 'Booking']` | Bentuk array dengan kunci teks. Array PHP juga dapat dipakai sebagai daftar, misalnya `['Booking', 'Jadwal']`. Pada data request, baca dengan kunci yang sesuai. |
| `$nama === ''` | Bandingkan tipe sekaligus nilai. Pilihan ini membantu menyatakan bahwa yang ingin ditolak adalah string kosong. |
| `if`, `foreach`, dan `match` | Pilih tindakan berdasarkan kondisi, baca satu nilai per putaran, atau pilih suatu hasil berdasarkan pola nilai yang cocok. |

Sebagai contoh, fungsi `ringkasNama(string $nama): array` menerima teks, membuat hasil baru dengan `trim`, lalu mengembalikan data dan keputusan. Tipe parameter membantu pemanggil mengetahui bentuk nilai yang diharapkan. `declare(strict_types=1)` memperketat pemeriksaan tipe skalar pada pemanggilan dari berkas yang menyatakannya. Sebuah `string` tetap dapat kosong. Aturan validasi dibutuhkan untuk mengetahui apakah nilai itu layak dipakai. [Referensi bahasa PHP](../../.internal/research/REFERENSI.md#r67).

## Fungsi, kelas, namespace, dan kegagalan

Fungsi cocok untuk aturan yang dapat menerima masukan dan menghasilkan keluaran. Kelas mengelompokkan perilaku dan data yang saling berkaitan. Controller Laravel adalah kelas karena satu kelompok aksi dapat berbagi nama, konfigurasi, atau layanan. Sebuah objek adalah instans dari kelas. `$objek->metode()` memanggil metode pada objek, sedangkan `Kelas::metode()` mengakses metode statis kelas. `Kelas::class` menghasilkan nama kelas yang dapat dipakai oleh router.

Namespace memberi ruang nama seperti `App`, agar nama kelas dari aplikasi dan pustaka tidak saling bertabrakan. `use` memudahkan penulisan nama panjang. Composer menyediakan autoload, yaitu aturan untuk menemukan file ketika nama kelas dipakai. Jika nama kelas, namespace, dan lokasi file tidak sesuai, pesan kelas tidak ditemukan muncul sebelum controller dapat menjalankan logika.

Saat program tidak dapat meneruskan perhitungan, PHP dapat melempar exception. Pemanggil yang tahu cara menangani kasus tertentu dapat memakai `try` dan `catch`. Pada HTTP, framework dapat mengubah kegagalan yang dikenal menjadi respons. Misalnya, `404` menyatakan sumber daya yang diminta tidak ditemukan dan `422` dapat menyatakan data permintaan tidak memenuhi aturan. Simpan detail diagnosis di lingkungan latihan atau log, dan tetapkan isi respons yang memang ditujukan ke pengguna. [Exception pada PHP](https://www.php.net/manual/en/language.exceptions.php).

## Ekosistem PHP dari kode sampai aplikasi

| Bagian | Peran |
| --- | --- |
| PHP CLI | Menjalankan skrip, Artisan, dan tes dari terminal. Jalankan `php -v` untuk mengetahui versi interpreter yang dipakai terminal. |
| Composer | Membaca `composer.json`, memasang dependensi dari `composer.lock`, dan menghasilkan `vendor/autoload.php`. |
| PDO dan driver | Memberi antarmuka koneksi basis data. `pdo_sqlite` diperlukan agar program bisa memakai SQLite melalui PDO. |
| Laravel | Menyusun routing, middleware, controller, validasi, konfigurasi, dan komponen data dalam satu aplikasi PHP. |
| Web server dan runtime aplikasi | Menerima HTTP untuk aplikasi yang dilayani di jaringan. Pada latihan, server lokal bisa dijalankan dengan PHP CLI. |

File kode biasanya dicatat bersama `composer.json` dan `composer.lock`. Folder `vendor` dibuat melalui instalasi dependensi. Konfigurasi lokal seperti kredensial koneksi disimpan di luar kode sumber. Untuk melihat penerapannya dalam satu aplikasi, baca [teori Laravel PHP dan SQLite](../07-laravel-php/TEORI.md). [Dokumentasi dasar Composer](https://getcomposer.org/doc/01-basic-usage.md).

## Bangun dan bandingkan

Baca [Status.php](../lab/php/Status.php). Prediksi return `booking` dan error pada nama asing. Jalankan `php 27-spesialisasi-tambahan/lab/php/uji.php`. Baca [manifest](../lab/php/composer.json) dan bandingkan panggilan fungsi dengan route `GET /status/{service}`. Jalankan `composer --working-dir=27-spesialisasi-tambahan/lab/php install` lalu `php 27-spesialisasi-tambahan/lab/php/uji.php --laravel`. Lacak Request, Router dan JsonResponse.

## Latihan mandiri dan debugging

Pindahkan validasi ke Form Request pada aplikasi Laravel latihan. Jika menyimpan data, pakai migration dan transaksi, uji dua request yang membawa SKU sama, dan batasi akses pada middleware yang sesuai. Bandingkan SQL PDO berparameter dengan Eloquent untuk kontrak sama. Jika autoload gagal, cek direktori, versi PHP dan `vendor/autoload.php`. Tangani 404 berbeda dari validasi 422.

## Bukti penguasaan

Jalankan `php 27-spesialisasi-tambahan/lab/php/uji.php` dan uji router bila Composer tersedia. Catat lingkup fixture komponen atau framework lengkap, input sah dan penolakan. Rujukan [PHP](../../.internal/research/REFERENSI.md#r67) dan [Laravel](../../.internal/research/REFERENSI.md#r66).

**Langkah berikutnya** · [27.03 — Python dan Go](../03-python-dan-go/TEORI.md).
