# Ekosistem Laravel PHP, Go, dan Rust

Laravel adalah keluarga framework web. Laravel PHP memberi susunan pengembangan aplikasi di atas PHP dan Composer. Pada 1 Desember 2026 tim Laravel merilis beta Laravel Rust, lalu pada 2 Desember 2026 merilis beta Laravel Go. Ketiganya menyediakan bagian aplikasi web seperti routing, validasi, penyimpanan, dan antrean, dengan model eksekusi serta API yang mengikuti bahasa masing-masing. Goravel dan Rustavel adalah proyek komunitas dengan paket, dokumentasi, serta arsitektur sendiri. [Rilis Laravel Rust](https://laravel.com/blog/introducing-laravel-for-rust), [rilis Laravel Go](https://laravel.com/blog/introducing-laravel-for-go), [rilis Goravel](../.internal/research/REFERENSI.md#r98), [revisi Rustavel](../.internal/research/REFERENSI.md#r99).

## Apa yang tetap sama saat bahasa berubah?

Bayangkan aplikasi layanan menerima permintaan `GET /api/status/booking` dan mengembalikan status layanan. Pada tiap edisi, router harus mencocokkan metode dan alamat, mengambil parameter jika ada, menjalankan aturan, lalu mengirim respons. Ketika data disimpan, aplikasi juga perlu memvalidasi input, menulis perubahan, serta menetapkan apa yang terjadi saat data tidak ditemukan atau operasi gagal.

| Bagian | Laravel PHP | Laravel Go | Laravel Rust |
| --- | --- | --- | --- |
| Runtime aplikasi | PHP menjalankan kode. Composer mengelola pustaka dan autoload. | Program Go terkompilasi berjalan dengan runtime Go dan pustaka `net/http`. | Program Rust terkompilasi berjalan dengan Tokio dan menangani HTTP melalui Axum. |
| Tempat mendaftarkan rute API | `routes/api.php` pada aplikasi lab. | `routes/api.go` yang terhubung lewat bootstrap. | `src/routes/api.rs` yang terhubung melalui `src/app.rs`. |
| Bentuk kode pemroses | Metode controller yang membaca request dan menghasilkan response. | Fungsi dengan parameter `*web.Request` dan hasil `*web.Response`. | Handler async dengan argumen bertipe dan hasil yang dapat diubah menjadi response. |
| Pengaturan dependensi | Container dan service provider. | Layanan aplikasi disusun secara eksplisit melalui konstruktor. | Service provider, container, serta ekstraktor layanan bertipe. |
| Akses data | Eloquent, query builder, dan migrasi Laravel PHP. | Model dan migrasi Laravel Go, dengan pilihan driver database. | Model bertipe dan migrasi Laravel Rust. |

Kesamaan istilah membantu membaca dokumentasi, tetapi nama paket dan bentuk fungsi mengikuti edisi yang dipakai. Mulai dari [siklus request Laravel PHP](https://laravel.com/php/docs/12.x/lifecycle), [siklus request Laravel Go](https://laravel.com/go/docs/lifecycle), atau [siklus request Laravel Rust](https://laravel.com/rust/docs/lifecycle).

## Laravel Go

### Mengapa memakai Laravel di aplikasi Go?

Pustaka standar Go cukup untuk membuat server dan routing sederhana. Setelah aplikasi membutuhkan validasi yang konsisten, model, autentikasi, antrean, dan pengujian terintegrasi, Laravel Go menyediakan susunan serta komponen untuk tugas-tugas itu. Ia memakai `net/http` sebagai dasar sehingga konsep seperti `http.Handler`, middleware, dan `context.Context` tetap berlaku.

Penggunaan goroutine memungkinkan satu permintaan menunggu I/O sambil runtime menjadwalkan pekerjaan lain. Jika satu endpoint lambat, periksa query, antrean koneksi, waktu tunggu layanan luar, dan alur pekerjaan di handler. Jenis runtime saja belum menjelaskan sumber waktu tunggu. [Pengantar Laravel Go](https://laravel.com/blog/introducing-laravel-for-go).

### Dari program Go ke aplikasi web

| Bagian | Tugasnya dan alasan kamu membukanya |
| --- | --- |
| `main.go` | Titik masuk executable. Aplikasi memanggil `laravel.Run` dengan opsi bootstrap. |
| `bootstrap/app.go` | Menghubungkan rute, middleware, migrasi, dan setelan aplikasi. Periksa ini ketika file rute ada tetapi belum didaftarkan. |
| `routes/web.go` | Rute halaman dengan grup middleware web seperti cookie, sesi, dan perlindungan CSRF. |
| `routes/api.go` | Rute API. Pendaftaran API memberi awalan `/api` secara bawaan. |
| `handlers/` | Lokasi untuk mengelompokkan fungsi pemroses menurut tugas. Rute dapat tetap ringkas saat logika bertambah. |
| `services/services.go` | Tempat menyusun layanan aplikasi seperti pembaca status atau klien HTTP. Konstruktor memperlihatkan apa yang dibutuhkan setiap komponen. |
| `go.mod` dan `.env` | Modul dan dependensi ada di `go.mod`. Alamat database, kunci, dan pengaturan per lingkungan berada pada konfigurasi runtime. |

Saat klien mengirim request, kernel menyiapkan konteks dan menjalankan middleware global. Router memilih rute. Middleware pada rute memeriksa aturan tambahan. Laravel memproses badan permintaan sebelum handler, termasuk mendeteksi input rusak atau terlalu besar. Handler membentuk respons, dan respons kembali melalui middleware. [Siklus request](https://laravel.com/go/docs/lifecycle), [layanan Laravel Go](https://laravel.com/go/docs/services), [routing](https://laravel.com/go/docs/routing).

### Membaca satu handler Go

Di dalam fungsi pendaftaran rute API pada proyek Laravel Go, bentuk ini menambahkan endpoint baca. Pada bagian import Go, `web` berasal dari `go.laravel.com/web`.

~~~go
route.Get("/status/{layanan}", func(r *web.Request) *web.Response {
	nama := r.PathValue("layanan")
	return web.Text("Layanan yang diminta: " + nama)
})
~~~

`route.Get` mencocokkan metode GET. `{layanan}` memberi nama parameter, dan `PathValue` mengambil nilai yang dicocokkan. Fungsi menerima pointer ke request dan mengembalikan pointer ke response. `web.Text` membentuk respons teks. Untuk `GET /api/status/booking`, hasil yang diharapkan adalah `Layanan yang diminta: booking`. Endpoint ini hanya membaca parameter. Aturan untuk menerima atau menolak layanan ditambahkan pada lapisan aplikasi.

Saat input datang melalui JSON, pakai struct agar tipe dan nama field bisa diperiksa, lalu jalankan aturan validasi untuk nilai seperti nama kosong atau unit negatif. Simpan sumber konfigurasi database pada lingkungan yang sesuai. Migrasi menentukan bentuk tabel, model atau komponen data menangani penyimpanan, dan pengujian harus memastikan permintaan yang ditolak tidak mengubah data. [Validasi Laravel Go](https://laravel.com/go/docs/validation), [respons Laravel Go](https://laravel.com/go/docs/responses).

### Antrean, frontend, dan penyajian aplikasi

Antrean memberi tempat bagi tugas yang boleh selesai di luar permintaan pengguna, misalnya mengirim pemberitahuan setelah data tersimpan. Pekerja antrean mempunyai siklus kerja sendiri. Menjalankan server web saja tidak membuktikan bahwa job diproses. Scheduler mengatur kapan tugas dijadwalkan. Cache membantu ketika pengukuran menunjukkan bahwa data berulang dapat digunakan kembali dengan aturan kedaluwarsa yang jelas.

Starter Laravel Go menyediakan Inertia dan alat frontend. Inertia menghubungkan rute server dengan komponen halaman. Node.js dibutuhkan untuk alur aset frontend pada starter, sedangkan executable Go menjalankan backend. Sebuah API kecil dan sebuah aplikasi dengan halaman Inertia memiliki kebutuhan build serta pengujian yang berbeda. [Instalasi Laravel Go](https://laravel.com/go/docs/installation), [dokumentasi Inertia Laravel Go](https://laravel.com/go/docs/inertia).

### Cek pemahaman Laravel Go

1. Jelaskan mengapa `/status/{layanan}` muncul di `routes/api.go` tanpa awalan `/api` dan mengapa klien memakai awalan itu.
2. Tentukan kode respons untuk layanan sah, nama asing, dan badan yang gagal validasi. Tentukan lapisan mana yang mengambil keputusan pada setiap kasus.
3. Jelaskan di mana dependensi repository dibuat, serta bagaimana tenggat permintaan dapat ikut dibawa ke operasi I/O.

Jika ingin mencoba pada proyek beta yang dibuat dengan CLI resmi, cek Go 1.27 atau lebih baru, Node.js, Git, dan versi CLI. Sesudah membuat proyek dengan `laravel new latihan-laravel-go --go`, gunakan `laravel route:list` untuk memastikan alamat dan metode. `laravel dev` menjalankan lingkungan development. Ikuti petunjuk versi dari halaman instalasi. [Instalasi Laravel Go](https://laravel.com/go/docs/installation).

## Laravel Rust

### Mengapa memakai Laravel di aplikasi Rust?

Rust memungkinkan compiler memeriksa kepemilikan data dan kecocokan tipe. Pada server web, pemeriksaan itu membantu menyatakan bentuk input, cara berbagi keadaan, dan jenis hasil handler. Laravel Rust menambahkan konvensi aplikasi di atas Axum dan Tokio, termasuk layanan, validasi, model, dan alat pengujian. Axum menyiapkan bagian HTTP. Tokio menjadwalkan pekerjaan async yang menunggu I/O.

Handler async menghasilkan pekerjaan yang dapat dijalankan oleh runtime. Ketika handler memakai `.await` pada operasi yang belum siap, runtime dapat menjadwalkan tugas lain. Komputasi berat yang berjalan lama tetap membutuhkan penanganan khusus. Pahami [dasar Rust](../23-rust-engineering/01-cargo-dan-sintaks/TEORI.md), [ownership](../23-rust-engineering/02-ownership/TEORI.md), dan [async](../23-rust-engineering/05-async-dan-layanan/TEORI.md) untuk mengikuti alurnya. [Pengantar Laravel Rust](https://laravel.com/blog/introducing-laravel-for-rust).

### Rangka proyek dan cara membaca request

| Bagian | Tugasnya dan alasan kamu membukanya |
| --- | --- |
| `src/main.rs` dan `src/app.rs` | Titik masuk dan susunan aplikasi. `Application::configure()` mengumpulkan provider, rute, middleware, dan konfigurasi sebelum aplikasi dijalankan. |
| `src/routes/web.rs` | Rute halaman web dengan kelompok middleware untuk sesi, cookie, dan CSRF. |
| `src/routes/api.rs` | Rute API dengan awalan `/api` sesuai pendaftaran bawaan. |
| `src/http/handlers/` | Fungsi async yang menerima data dari request dan membentuk respons. |
| `Cargo.toml` dan `Cargo.lock` | Deskripsi dependensi dan resolusi versi/revisi. Cargo menjalankan build dan tes. |
| Provider dan layanan | Provider mendaftarkan komponen. Jika handler meminta `Inject<T>`, framework menyediakan layanan bertipe `T` yang sudah terdaftar. |

Aplikasi memuat konfigurasi, mendaftarkan komponen, dan memeriksa susunannya sebelum menerima permintaan. Saat request datang, kernel menjalankan middleware global dan memilih rute. Setelah middleware rute, framework menyiapkan argumen handler seperti parameter path atau layanan yang dibutuhkan. Respons kembali melalui middleware dan kemudian dikirim. [Siklus request](https://laravel.com/rust/docs/lifecycle), [container Laravel Rust](https://laravel.com/rust/docs/container), [routing](https://laravel.com/rust/docs/routing).

### Membaca satu handler Rust

Di dalam fungsi pendaftaran pada `src/routes/api.rs`, baris ini menghubungkan `GET /api/ping` dengan closure async yang memberi respons teks.

~~~rust
route.get("/ping", async || "sistem siap");
~~~

`async ||` membuat closure async tanpa parameter. Jika handler membutuhkan ID, pola seperti `Params(id): Params<u64>` meminta framework membaca parameter sebagai bilangan. Kesalahan membaca tipe dapat menghentikan permintaan sebelum handler dipanggil. Data yang berhasil dibaca masih perlu diperiksa menurut aturan bisnis. Misalnya, ID yang valid secara tipe bisa saja tidak ada dalam tabel.

Rust memakai `Result<T, E>` untuk keberhasilan atau kegagalan yang dapat ditangani. Pada penulisan data, bentuk input dapat dinyatakan melalui struct bertipe dan aturan seperti panjang nama. Pemisahan ini memberi tiga pertanyaan berbeda. Apakah JSON bisa dibaca? Apakah nilai memenuhi kontrak? Apakah penyimpanan berhasil? Gunakan tes untuk menjawab ketiganya. [Parameter rute](https://laravel.com/rust/docs/routing), [validasi Laravel Rust](https://laravel.com/rust/docs/validation).

### Model, pekerjaan latar, dan build

Model merepresentasikan data yang ditangani aplikasi. Migrasi membentuk tabel dan constraint. Validasi memberi umpan balik pada masukan, sementara constraint dan transaksi menjaga konsistensi saat ada beberapa penulisan. Pertimbangkan bagaimana kegagalan basis data diterjemahkan menjadi respons dan bagaimana detail teknis dicatat.

Laravel Rust menyediakan antrean dan pekerjaan terjadwal. Pada sistem produksi, proses HTTP, proses pekerja, serta konfigurasi database perlu diperiksa sebagai tanggung jawab masing-masing. Perubahan kode Rust membutuhkan build ulang. Pada starter Inertia, build aset frontend juga merupakan tahap tersendiri. [Komponen Laravel Rust dan ekosistemnya](https://laravel.com/blog/introducing-laravel-for-rust), [instalasi dan build Laravel Rust](https://laravel.com/rust/docs/installation).

### Cek pemahaman Laravel Rust

1. Tunjukkan perbedaan tugas Cargo, compiler, Axum, Tokio, dan Laravel Rust pada satu permintaan.
2. Jelaskan apa yang terjadi ketika URL berisi teks, sedangkan handler meminta `Params<u64>`. Lalu jelaskan kasus saat parameternya angka, tetapi data tidak ada.
3. Tentukan batas antara rute, validasi input, layanan aplikasi, dan query pada endpoint yang menyimpan data.

Jika ingin mencoba pada proyek beta yang dibuat dengan CLI resmi, panduan instalasi ini mencatat Rust 1.99 atau lebih baru, Node.js, dan Git. Buat proyek dengan `laravel new latihan-laravel-rust --rust`, cek rute dengan `laravel route:list`, dan jalankan `laravel dev` dari folder proyek. Gunakan petunjuk toolchain pada dokumentasi sesuai versi yang kamu pasang. [Instalasi Laravel Rust](https://laravel.com/rust/docs/installation).

## Bawa konsep ke praktikum

Untuk alur tulis dan baca dengan penyimpanan, mulai dari [Laravel PHP dan SQLite](07-laravel-php/TEORI.md). Untuk melihat dua cara menyiapkan kontrak baca di ekosistem komunitas, gunakan [Goravel](08-goravel/TEORI.md) dan [Rustavel](09-rustavel/TEORI.md). Contoh Laravel Go dan Laravel Rust pada bab ini mengikuti API beta yang didokumentasikan. Praktikum yang dilengkapi tes runtime di akademi ada pada bab Go dasar, Laravel PHP, Goravel, dan Rustavel.
