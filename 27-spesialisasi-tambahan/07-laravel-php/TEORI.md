# 27.07 — Laravel PHP dengan Eloquent dan SQLite

**Cara belajar** · Baca teori untuk memahami aliran HTTP, cakupan Laravel, dan peran basis data. Lanjutkan ke [praktikum](TUTORIAL.md) saat siap menerapkan konsepnya.

**Prasyarat** · [PHP, Composer dan Laravel](../02-php-dan-laravel/TEORI.md), [HTTP backend](../../13-backend-engineering/00-panduan.md), dan [basis data](../../14-database-engineering/00-panduan.md). Lab memakai Laravel 12, PHP 8.2 atau lebih baru, Composer, dan ekstensi `pdo_sqlite`.

**Tujuan** · Menelusuri permintaan JSON dari rute sampai penyimpanan, lalu membuktikan data yang salah ditolak.

## Mengapa aplikasi PHP memakai Laravel?

Aplikasi web perlu menangani tugas yang berulang. Ia harus mencocokkan alamat dengan kode, memeriksa input, menangani kegagalan, membuka koneksi, dan membentuk respons. Ketika setiap bagian memakai cara sendiri, satu perubahan aturan bisa tersebar di banyak file. Laravel memberi susunan yang konsisten untuk tugas-tugas tersebut, sehingga kamu dapat mencari rute, validasi, dan data pada bagian yang punya tanggung jawab jelas.

PHP menjalankan kode, Composer menyediakan pustaka, dan Laravel mengatur cara pustaka serta kode aplikasi bekerja sama. Pada bab ini, PHP menyusun dan memeriksa nilai. Laravel mengelola aliran HTTP. SQLite menyimpan baris layanan. [Dasar bahasa PHP](../02-php-dan-laravel/TEORI.md), [siklus permintaan Laravel 12](https://laravel.com/php/docs/12.x/lifecycle).

## HTTP sebagai kontrak

HTTP memberi bentuk pada komunikasi program. Klien mengirim metode, alamat, header, serta badan permintaan jika diperlukan. Server membalas dengan kode status, header, dan badan respons. Contoh `POST /api/status` meminta pembuatan data dengan badan `{"nama":"Booking"}`. Header `Content-Type: application/json` menjelaskan bahwa badan berisi JSON. Header `Accept: application/json` menjelaskan format respons yang diharapkan oleh klien.

`GET /api/status/{id}` mengambil data berdasarkan ID. Rute mendaftarkan pola `{id}` dan menyampaikan nilai yang cocok ke controller. `POST /api/status` menulis data baru. Pemisahan peran GET dan POST membuat tes, log, dan penggunaan API lebih mudah ditelusuri. [Dokumentasi routing Laravel 12](https://laravel.com/php/docs/12.x/routing).

| Status | Keputusan pada lab |
| --- | --- |
| `201 Created` | Nama diterima, baris dibuat, lalu ID dikembalikan. |
| `200 OK` | Baris yang dicari ditemukan dan datanya dikirim. |
| `404 Not Found` | Alamat tidak cocok dengan rute, atau ID yang sudah diterima rute tidak ditemukan oleh controller. |
| `422 Unprocessable Content` | Permintaan dapat dipahami, tetapi nama gagal memenuhi aturan dan tidak disimpan. |

Dua kasus dapat memiliki status `404` dengan penyebab berbeda. Jika router tidak memilih controller, periksa metode, awalan `/api`, dan pola ID. Jika controller dipanggil tetapi pencarian gagal, periksa data yang sudah tersimpan.

## Susunan aplikasi dan siklus satu permintaan

- **Titik masuk** `public/index.php` memuat autoload Composer dan konfigurasi dari `bootstrap/app.php`. Di aplikasi nyata, direktori publik adalah batas file yang dapat disajikan lewat web.
- **Kernel HTTP** menjembatani server dan aplikasi. Ia menerima request dan mengoordinasikan tahapan sebelum menghasilkan response.
- **Middleware** mengerjakan aturan lintas endpoint. Middleware dapat meneruskan permintaan, menyiapkan konteks, atau mengembalikan respons lebih awal. Contohnya pemeriksaan login, pembatasan laju, dan pencatatan waktu respons.
- **Router** memilih aksi berdasarkan metode dan path. **Controller** membaca data yang relevan, menjalankan pekerjaan, lalu mengembalikan respons.
- **Model dan koneksi basis data** menerjemahkan pekerjaan data menjadi operasi yang dipahami SQLite.

Container adalah komponen yang membantu membangun dan menyediakan objek yang dibutuhkan aplikasi. Misalnya, Laravel dapat menyediakan objek `Request` sebagai parameter controller. *Service provider* mendaftarkan dan menyiapkan layanan. Bentuk seperti `Route::post(...)` menggunakan *facade*, yaitu akses bergaya statis ke layanan yang dikelola framework. Ketiganya mempermudah konsistensi antarbagian, dan memahami perannya membantu saat aplikasi gagal dimuat atau jenis dependensi yang tersedia salah. [Container](https://laravel.com/php/docs/12.x/container), [provider](https://laravel.com/php/docs/12.x/providers), [facade](https://laravel.com/php/docs/12.x/facades).

## Validasi, model, dan penyimpanan

Pada `store`, `$request->validate(...)` memeriksa bahwa `nama` dibutuhkan, bertipe teks, dan panjangnya paling banyak 40 karakter. Jika validasi gagal, Laravel menghasilkan respons sebelum menjalankan `create`. Jika berhasil, hasil validasi menjadi data masukan untuk penyimpanan. Dengan alur itu, kamu bisa menguji aturan sekaligus membuktikan bahwa penolakan tidak menambah baris.

Eloquent adalah *object-relational mapper* atau ORM. Ia menghubungkan objek PHP dengan data relasional. Model `Layanan` menetapkan nama tabel dan field yang boleh diisi melalui *mass assignment*. Operasi `create($data)` memasukkan satu baris dan mengembalikan model. `findOrFail($id)` mencari ID dan memberi kegagalan yang dapat diterjemahkan Laravel menjadi `404`. SQL tetap menjadi pekerjaan basis data, sehingga query, indeks, dan aturan tabel tetap memengaruhi hasilnya.

| Mekanisme | Pertanyaan yang dijawabnya |
| --- | --- |
| Validasi request | Apakah nilai ini layak diterima, misalnya atribut `nama` berisi teks? |
| Migrasi | Bentuk tabel, kolom, dan aturan apa yang harus ada saat aplikasi dijalankan? |
| Constraint | Aturan apa yang harus dijaga basis data walaupun dua permintaan datang hampir bersamaan? |
| Transaksi | Operasi mana yang harus berhasil atau dibatalkan sebagai satu kesatuan? |

Jika kode layanan harus unik, validasi bisa memberikan pesan sebelum menyimpan. Indeks unik pada basis data juga diperlukan untuk menjaga keunikan pada penulisan bersamaan. Untuk satu alur yang membuat layanan sekaligus menulis riwayat, transaksi dapat memastikan keduanya tersimpan bersama atau keduanya dibatalkan. [Validasi](https://laravel.com/php/docs/12.x/validation), [Eloquent](https://laravel.com/php/docs/12.x/eloquent), [migrasi](https://laravel.com/php/docs/12.x/migrations).

## Ekosistem aplikasi Laravel PHP

| Bagian | Kapan akan kamu pakai |
| --- | --- |
| Artisan dan Composer | Artisan menjalankan tugas aplikasi seperti daftar rute, migrasi, dan pekerjaan terjadwal. Composer mengelola paket PHP dan autoload. |
| Blade, aset frontend, dan API | Blade menghasilkan HTML di server. Jalur API mengirim JSON ke klien yang menentukan tampilannya. Vite membantu merakit aset frontend ketika aplikasi memakainya. |
| Autentikasi, otorisasi, dan sesi | Autentikasi menetapkan identitas. Otorisasi memeriksa tindakan yang diizinkan. Sesi mempertahankan keadaan antarpermintaan sesuai konfigurasi. |
| Cache, antrean, dan scheduler | Cache menyimpan hasil untuk dipakai lagi. Antrean memindahkan pekerjaan seperti email ke proses pekerja. Scheduler menentukan waktu tugas dijalankan. |
| Konfigurasi, log, dan tes | Konfigurasi mengatur lingkungan. Log membantu menelusuri kegagalan. Tes memeriksa perilaku yang penting dari fungsi hingga batas HTTP dan basis data. |

Pilih komponen berdasarkan masalah. Tes lab memakai SQLite dalam memori agar perubahan data antar-eksekusi dimulai dari keadaan baru. Percobaan server lokal memakai file SQLite sementara supaya permintaan POST dan GET yang terpisah dapat membaca data yang sama. Pada lingkungan yang memiliki database, pekerja antrean, atau server HTTP lain, periksa masing-masing bagian secara terpisah menggunakan konfigurasi lingkungan tersebut. [Dokumentasi antrean](https://laravel.com/php/docs/12.x/queues), [tes HTTP](https://laravel.com/php/docs/12.x/http-tests).

## Ikuti perjalanan satu permintaan

| Tahap | Berkas atau komponen | Tugasnya |
| --- | --- | --- |
| 1 | [Bootstrap](bootstrap/app.php) | Menyiapkan aplikasi dan mendaftarkan kelompok rute API. |
| 2 | [Rute](routes/api.php) | Memilih aksi sesuai metode dan alamat HTTP. Prefix bawaan kelompok API adalah `/api`. |
| 3 | [Controller](app/LayananController.php) | Memeriksa nama, meminta penyimpanan, dan membentuk respons. |
| 4 | [Model Eloquent](app/Layanan.php) dan [migrasi](database/migrations/2026_01_01_000000_create_layanan_table.php) | Menerjemahkan operasi model ke SQL dan menetapkan struktur tabel. |

Pada [latihan sebelumnya](../02-php-dan-laravel/TEORI.md), kamu memanggil fungsi PHP dan komponen router secara langsung. Di sini, aplikasi Laravel mengatur alur request, validasi, migrasi dan respons dalam satu praktikum.

## Praktik terbimbing

Jalankan dari akar akademi. Composer membaca `composer.lock` agar versi instalasi bisa diulang.

~~~sh
composer --working-dir=27-spesialisasi-tambahan/07-laravel-php install
php 27-spesialisasi-tambahan/07-laravel-php/artisan route:list --path=api/status
php 27-spesialisasi-tambahan/07-laravel-php/uji.php
~~~

Sebelum menjalankan perintah tes, prediksi hasil empat permintaan. [Tes HTTP](uji.php) menjalankan migrasi pada SQLite dalam memori dan memakai inti pemroses HTTP Laravel. Kasusnya adalah nama sah (`201`), ID yang baru dibuat (`200`), ID asing (`404`), dan nama kosong (`422`). Periksa juga mengapa baris yang tersimpan hanya satu.

## Praktik HTTP dan debugging

Untuk mencoba lewat terminal dengan database sementara, gunakan dua panel terminal. Jalankan blok ini dari akar akademi pada panel pertama.

~~~sh
cd 27-spesialisasi-tambahan/07-laravel-php
folder_uji=$(mktemp -d)
touch "$folder_uji/layanan.sqlite"
DB_URL= DB_CONNECTION=sqlite DB_DATABASE="$folder_uji/layanan.sqlite" php artisan migrate --force
DB_URL= DB_CONNECTION=sqlite DB_DATABASE="$folder_uji/layanan.sqlite" php -S 127.0.0.1:8081 -t public public/index.php
~~~

Pada panel kedua, kirim contoh ini. Amati kode status dan nilai `id`, lalu buka `/api/status/` diikuti ID itu. Hentikan server dengan **Ctrl+C** setelah selesai.

~~~sh
curl -i -X POST http://127.0.0.1:8081/api/status \
  -H 'Accept: application/json' \
  -H 'Content-Type: application/json' \
  --data '{"nama":"Booking"}'
~~~

Jika hasilnya `404`, periksa metode, alamat, dan daftar rute. Jika validasi tampil sebagai HTML atau pengalihan, periksa header `Accept`. Jika PDO melaporkan `could not find driver`, periksa `php --ri pdo_sqlite`.

## Latihan mandiri dan bukti penguasaan

Pada salinan lab, tambahkan aturan kode layanan unik. Tentukan dahulu cara menangani dua permintaan dengan kode sama. Tulis tes untuk satu kode sah, satu kode yang diulang, dan jumlah baris yang tetap benar. Jelaskan aturan mana yang ditangani validasi dan mana yang dijamin basis data.

Serahkan empat status dari tes awal serta bukti latihanmu. Rujukan [Laravel](../../.internal/research/REFERENSI.md#r66), [routing Laravel 12](https://laravel.com/php/docs/12.x/routing), dan [migrasi Laravel 12](https://laravel.com/php/docs/12.x/migrations).

**Langkah berikutnya** · [27.08 — Goravel untuk Go](../08-goravel/TEORI.md).
