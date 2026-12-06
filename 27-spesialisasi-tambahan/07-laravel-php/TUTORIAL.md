# PHP dari berkas kosong sampai API Laravel yang menyimpan data

Apa yang terjadi jika pengguna mengirim nama layanan kosong? Mulai dengan memutuskan apa yang disebut nama valid di program PHP. Setelah itu, ikuti keputusan yang sama saat Laravel menerima JSON dan ketika penyimpanan sudah terlibat.

## 1. Ketik fungsi PHP pertamamu

Di terminal VS Code, cek `php -v`. Lab Laravel memakai PHP 8.2 atau lebih baru. Buat folder pribadi dan masuk ke sana. Pilih nama baru jika folder sudah ada.

~~~sh
mkdir -p "$HOME/latihan-akademi/27" &&
mkdir "$HOME/latihan-akademi/27/07-php-dasar" &&
cd "$HOME/latihan-akademi/27/07-php-dasar" &&
pwd
~~~

Tekan **⌘N**, ketik kode di bawah, lalu tekan **⌘S** dan simpan sebagai `nama-layanan.php` di folder yang ditunjukkan oleh `pwd`.

~~~php
<?php

declare(strict_types=1);

function ringkasNama(string $nama): array
{
    $bersih = trim($nama);
    return ['nama' => $bersih, 'valid' => $bersih !== ''];
}

$hasil = ringkasNama('  Booking  ');
echo $hasil['nama'] . PHP_EOL;
var_export($hasil['valid']);
echo PHP_EOL;
~~~

| Potongan | Cara membacanya |
| --- | --- |
| `<?php` | Mulai kode PHP. Tanda `;` mengakhiri pernyataan seperti pemanggilan fungsi atau penugasan. |
| `declare(strict_types=1)` | Aktifkan pemeriksaan tipe skalar yang lebih ketat untuk pemanggilan fungsi dari berkas ini. Coba dengan teks dahulu. |
| `function ringkasNama(string $nama): array` | Fungsi menerima teks melalui variabel `$nama` dan mengembalikan array. Nama variabel PHP diawali `$`. |
| `$bersih = trim($nama)` | Buang spasi pada kedua ujung teks, lalu simpan hasilnya. Variabel masukan tetap mempunyai nilai sebelumnya. |
| `['nama' => $bersih, 'valid' => ...]` | Buat array asosiatif. Setiap kunci punya satu nilai. |
| `$bersih !== ''` | Bandingkan tipe dan nilai. Ekspresi menghasilkan `true` ketika teks bersih berbeda dari string kosong. |
| `$hasil['nama'] . PHP_EOL` | Ambil nilai kunci `nama` dan sambungkan tanda pindah baris dengan operator titik. `echo` menampilkannya. |

Prediksi kedua baris dari `php nama-layanan.php`. Kamu akan melihat `Booking` dan `true`. Ganti input menjadi tiga spasi. Prediksi isi array, jalankan ulang, dan cari baris kosong yang diikuti `false`. Jika PHP menampilkan `Parse error`, jalankan `php -l nama-layanan.php`. Periksa tanda kutip, titik koma, dan kurung di sekitar baris yang disebut.

Di berkas yang sama, pertahankan fungsi `ringkasNama`. Ganti bagian mulai dari `$hasil = ringkasNama(...)` hingga akhir dengan perulangan ini.

~~~php
foreach (['  Booking  ', '   ', 'Jadwal'] as $nama) {
    $hasil = ringkasNama($nama);
    if (!$hasil['valid']) {
        continue;
    }
    echo $hasil['nama'] . PHP_EOL;
}
~~~

`foreach` mengambil satu nama dari daftar setiap putaran. Tanda `!` membalik nilai benar atau salah. `continue` melompat ke putaran berikutnya. Prediksi baris yang dicetak, lalu jalankan `php nama-layanan.php`. Hasilnya `Booking` dan `Jadwal` pada baris terpisah. Jelaskan mengapa putaran tengah tidak mencetak apa pun.

## 2. Siapkan salinan aplikasi dan kenali peran Composer

Cek `composer --version` dan `php --ri pdo_sqlite`. Composer memasang pustaka PHP dengan versi dari `composer.lock`. Instalasi pertama mengambil paket lewat jaringan jika belum tersimpan di cache. Ekstensi `pdo_sqlite` menghubungkan PHP dan SQLite. Jika cek ekstensi gagal, gunakan instalasi PHP CLI yang menyediakan ekstensi itu sebelum lanjut.

Buat salinan baru untuk tahap framework. Perintah berikut mengasumsikan akademi berada di `~/Documents/belajar-programming`. Sesuaikan nilai `lab` jika lokasinya berbeda.

~~~sh
lab="$HOME/Documents/belajar-programming/27-spesialisasi-tambahan/07-laravel-php"
mkdir "$HOME/latihan-akademi/27/07-laravel" &&
cd "$HOME/latihan-akademi/27/07-laravel" &&
cp -R "$lab"/{app,bootstrap,database,public,routes,storage,artisan,composer.json,composer.lock,uji.php} . &&
composer install &&
php uji.php
~~~

Perintah terakhir menjalankan migrasi pada SQLite dalam memori dan menguji empat respons. Cari `201` untuk penyimpanan sukses, `200` untuk pembacaan berhasil, `404` untuk ID asing, dan `422` untuk masukan yang gagal validasi. Aplikasi telah menyediakan bootstrap dan tes tersebut. Sekarang kamu akan menulis rute dan controller kecil sendiri untuk melihat hubungan kedua bagian itu.

## 3. Ketik rute, controller, dan tes pertamamu

Pada berkas `routes/api.php` di salinanmu, ketik `use App\PingController;` bersama impor yang lain. Tambahkan baris berikut di bagian rute.

~~~php
Route::get('/ping', [PingController::class, 'show']);
~~~

`::` mengakses anggota kelas. `Route::get` mendaftarkan permintaan HTTP GET. `PingController::class` memberi nama kelas dan `'show'` memberi nama metode yang akan dipanggil. Grup API memberi awalan `/api`. Prediksi apakah alamat lengkapnya `/ping` atau `/api/ping`.

Buat dan simpan `app/PingController.php` pada salinanmu.

~~~php
<?php

declare(strict_types=1);

namespace App;

use Illuminate\Http\JsonResponse;

final class PingController
{
    public function show(): JsonResponse
    {
        return response()->json(['status' => 'siap']);
    }
}
~~~

`namespace App` mengelompokkan nama kelas aplikasi. `use` memungkinkan kamu menulis nama pendek `JsonResponse`. Composer sudah punya aturan untuk mencari kelas `App` di folder `app`. `public` mengizinkan Laravel memanggil metode `show`. `->` memanggil metode `json` pada objek yang dihasilkan oleh `response()`. Array PHP tersebut menjadi badan JSON. Respons JSON memakai kode `200` jika kode lain tidak disediakan.

Jalankan `php artisan route:list --path=api/ping` dari salinan aplikasi. Setelah rute muncul, buka `uji.php` di salinan. Sisipkan potongan ini tepat sebelum baris `echo` terakhir. Fungsi `kirim` sudah tersedia di tes itu untuk mengirim permintaan ke inti HTTP Laravel.

~~~php
[$status, $body] = kirim($kernel, 'GET', '/api/ping');
periksa($status === 200 && $body['status'] === 'siap', 'GET ping harus 200 dengan status siap');
~~~

`[$status, $body] = ...` membagi dua keluaran berdasarkan urutan. `===` memeriksa tipe dan nilai yang sama. `&&` mengharuskan kedua syarat benar. Jalankan `php uji.php`. Ubah alamat pada tes menjadi `/ping`, jalankan ulang, dan cari pesan `GET ping harus 200 dengan status siap`. Pulihkan `/api/ping` dan jalankan kembali. Jika rute muncul di Artisan tetapi file kelas gagal ditemukan, cocokkan nama berkas, namespace, dan kelas.

## 4. Telusuri data yang benar-benar disimpan

Buka `app/LayananController.php` pada salinan dan temukan metode `store`. Baca dalam urutan ini.

1. `Request $request` menerima objek permintaan. `$request->validate(...)` memberikan array berisi data yang diterima jika aturannya terpenuhi. Pada JSON dengan `Accept: application/json`, nama kosong menghentikan alur dengan `422`.
2. `Layanan::query()->create($data)` menggunakan Eloquent, lapisan yang memetakan objek PHP ke data di tabel. Model `app/Layanan.php` menentukan nama tabel dan field yang boleh diisi. Berkas migrasi di `database/migrations` menetapkan struktur tabelnya.
3. `$layanan->id` membaca properti hasil penyimpanan. Respons `201` membawa ID yang kemudian dipakai pada GET. Lihat metode `show`. `findOrFail` mencari baris menurut ID. Jika tidak ada, Laravel membentuk `404`.

Sekarang uji satu aturan yang kamu ubah. Di `uji.php`, sisipkan potongan berikut sebelum pemeriksaan jumlah baris `Layanan::query()->count()`.

~~~php
[$status] = kirim($kernel, 'POST', '/api/status', ['nama' => 'ABCDEFGH']);
periksa($status === 422, 'Nama delapan karakter harus ditolak');
~~~

Baca aturan `max:40` pada controller dan prediksi hasil tes pertama. Jalankan `php uji.php`. Tes akan gagal dengan pesan di atas karena delapan karakter masih diperbolehkan. Ganti aturannya menjadi `max:7` di controller, lalu jalankan tes lagi. `Booking` tetap berhasil karena terdiri dari tujuh karakter. `ABCDEFGH` ditolak. Pemeriksaan di akhir memastikan jumlah baris tetap satu.

## 5. Kerjakan perubahan yang berbeda

Tetapkan aturan baru untuk nama yang terlalu pendek. Tentukan batas, tulis satu nama tepat pada batas dan satu nama di bawahnya, lalu tulis tes sebelum mengubah aturan. Periksa kode HTTP untuk dua nama itu dan jumlah baris yang benar-benar tersimpan. Catat rute yang menerima permintaan, baris yang memutuskan validitas, dan alasan tes pertama gagal.

Setelah itu, ikuti panduan mencoba server lokal jika kamu ingin melihat permintaan dari terminal kedua. [Kembali ke sesi Laravel PHP](TEORI.md#praktik-http-dan-debugging).
