# 27.08 — Goravel untuk Go

**Cara belajar** · Baca teori untuk memahami posisi Goravel di Go serta cara rute memilih handler. Lanjutkan ke [praktikum](TUTORIAL.md) saat siap menerapkan konsepnya.

**Prasyarat** · [Go dasar](../06-golang-dasar/TEORI.md), [Laravel PHP](../07-laravel-php/TEORI.md), dan Go 1.25 atau lebih baru untuk versi praktikum. [Goravel](../../.internal/research/REFERENSI.md#r98) membawa struktur yang terinspirasi Laravel ke Go. Praktikum memakai Goravel 1.18.1 dengan driver Gin.

**Tujuan** · Mendaftarkan rute, membaca parameter, dan memastikan kontrak JSON lewat tes HTTP.

## Posisi Goravel dalam ekosistem Go

Go memberi bahasa, compiler, runtime, serta pustaka standar. `net/http` menyediakan model request, response, handler, dan server. Goravel adalah proyek komunitas yang membawa konvensi Laravel ke Go, seperti service provider, konfigurasi, routing, validasi, migrasi, dan ORM. Lab ini memakai driver Gin untuk routing dan pembentukan respons. Edisi resmi dari tim Laravel tersedia sebagai [Laravel Go](../LARAVEL-RESMI.md#laravel-go). [Situs Goravel](https://www.goravel.dev/), [routing Goravel](../../.internal/research/REFERENSI.md#r98).

Mengapa menambah framework? Pada sebuah layanan berisi beberapa endpoint, aturan validasi, logging, dan penyimpanan perlu diberlakukan secara konsisten. Framework memberi titik yang sama untuk memasang layanan dan mengatur konfigurasi. Proyek dengan sedikit rute juga dapat dirakit langsung memakai `net/http`. Saat memilih, periksa fitur yang dipakai, dependensi yang ikut dibangun, dan kemudahan menelusuri perilakunya.

## Persiapan aplikasi sebelum menerima HTTP

| Langkah di lab | Yang terjadi |
| --- | --- |
| `foundation.Setup()` | Siapkan pembangun aplikasi untuk mengumpulkan konfigurasi dan layanan. |
| `WithProviders(...)` | Beri daftar provider. Provider mendaftarkan layanan seperti HTTP, routing, log, dan validasi, serta mengatur hal yang diperlukan saat aplikasi disiapkan. |
| `WithConfig(...)` | Tetapkan driver HTTP bernama `gin` dan bagaimana router driver itu dibuat. |
| `WithRouting(...)` | Serahkan fungsi yang mendaftarkan rute setelah aplikasi memiliki komponen pendukungnya. |
| `Create()` dan `MakeRoute()` | Bentuk aplikasi, lalu ambil router yang dipakai server atau tes. |

Container menyimpan pendaftaran layanan dan menyediakannya ketika bagian lain meminta. Pemisahan provider dari handler membuat handler dapat fokus pada satu permintaan. Jika aplikasi gagal sebelum menerima request, telusuri konfigurasi dan urutan penyediaan layanan lebih dahulu. [Siklus request Goravel](https://docs.goravel.dev/architecture-concepts/request-lifecycle.html), [service provider](https://docs.goravel.dev/architecture-concepts/service-providers.html).

## Rute, parameter, handler, dan respons

Metode HTTP dan path menentukan apakah rute cocok. Di `GET /api/status/{layanan}`, `{layanan}` menampung satu nilai dari path. Jika alamatnya `/api/status/booking`, `ctx.Request().Route("layanan")` mengambil teks `booking`. Perhatikan bahwa tag parameter dipakai saat mendaftarkan pola, dan nilainya dipakai saat klien meminta alamat tertentu.

Handler menerima `ghttp.Context` dan mengembalikan `ghttp.Response`. Nama `ghttp` adalah alias untuk paket kontrak HTTP Goravel. Dari context ini, handler memperoleh request dan pembentuk response. `ctx.Response().Json` menerima kode status dan nilai Go. Map Go dengan kunci teks seperti `map[string]string{"status": "siap"}` diubah menjadi objek JSON dalam respons.

| Permintaan | Keputusan yang terjadi |
| --- | --- |
| `GET /api/status/booking` | Router memilih handler. Handler mengenali layanan dan mengirim JSON `200`. |
| `GET /api/status/lain` | Router masih memilih handler. Handler mengirim pesan JSON `404` untuk nama yang tidak dikenal. |
| `GET /status/booking` | Awalan `/api` hilang. Router menentukan respons untuk rute yang tidak cocok. |

Middleware dapat mengerjakan aturan bersama sebelum handler, misalnya logging, otorisasi, atau batas waktu. Validasi membuktikan bentuk input dapat diterima. Akses data merupakan tahap berikutnya ketika handler perlu membaca layanan dari penyimpanan. Ketiga tahap itu punya penyebab kegagalan berbeda, sehingga status HTTP perlu dibaca bersama badan respons dan log.

## Ekosistem Goravel di luar contoh status

- **Driver HTTP dan Go toolchain.** `go.mod` mencatat framework, driver, dan versi Go. Driver menangani integrasi HTTP. `go build` menghasilkan program yang dapat dijalankan sesuai lingkungan yang dipilih.
- **Console, konfigurasi, dan lingkungan.** Artisan di ekosistem Goravel menjalankan perintah aplikasi. Konfigurasi mengaktifkan layanan yang dipakai. Ikuti dokumentasi versi proyek saat menambah driver, pengaturan database, atau perintah.
- **Validasi, penyimpanan, dan pekerjaan latar.** Goravel mendokumentasikan validator, migrasi, ORM, cache, serta antrean. Untuk endpoint yang menulis data, frekuensi query, transaksi, dan batas masukan menjadi pertanyaan penting.
- **Tes handler dan tes server.** `httptest` memeriksa respons dari router di dalam proses tes. Server loopback juga menguji apakah aplikasi dapat membuka port dan menerima HTTP. Gunakan sumber masalah untuk memilih jenis tes. [Dokumentasi Goravel](https://docs.goravel.dev/).

## Bandingkan titik masuk

Buka [handler Go pustaka standar](../lab/go/handler.go) dan [program Goravel](main.go). Temukan cara masing-masing membaca parameter, serta cara mengatur badan dan header respons. Contoh pustaka standar memakai `PathValue`, `ResponseWriter`, dan encoder JSON. Contoh Goravel mengambil parameter melalui konteks driver dan meminta respons JSON melalui satu pemanggilan. Bandingkan juga format pesan ketika nama layanan asing. Perbedaan format itu harus diperhitungkan jika klien yang sama akan memakai kedua contoh.

## Praktik terbimbing

1. Prediksi status dan badan respons untuk `/api/status/booking` serta `/api/status/lain`.
2. Baca [tes](main_test.go). `httptest.NewRecorder()` menangkap respons. `ServeHTTP()` melewatkan permintaan langsung ke router.
3. Jalankan tes dari akar akademi. Go mengambil versi dependensi yang dicatat di `go.mod` dan memeriksa checksum berdasarkan `go.sum`.

~~~sh
go -C 27-spesialisasi-tambahan/08-goravel test ./...
~~~

Untuk mencoba via HTTP, jalankan server lokal dari satu terminal. Kunci dibuat khusus untuk proses praktikum ini.

~~~sh
APP_KEY="$(openssl rand -hex 16)" go -C 27-spesialisasi-tambahan/08-goravel run .
~~~

Di terminal kedua, jalankan `curl -i http://127.0.0.1:8082/api/status/booking`. Untuk `/api/status/lain`, periksa status `404` dan isi JSON `{"pesan":"Layanan tidak dikenal"}`. Hentikan server dengan **Ctrl+C**. Jika proses gagal masuk ke handler, periksa `go version`, `APP_KEY`, metode, prefix `/api`, dan port.

## Latihan mandiri dan bukti penguasaan

Tambahkan rute `GET /api/status/katalog` pada salinan. Pilih status yang berbeda dari `booking` dan dokumentasikan nilainya. Tulis tes untuk nama sah, nama yang tidak terdaftar, serta rute dengan prefix salah. Lacak di mana router memilih handler dan di mana handler menentukan apakah layanan dikenal.

Selesai jika kamu dapat menunjukkan status `200` dan `404`, menjelaskan isi respons, dan menunjuk satu tanggung jawab yang dikerjakan provider. Rujukan [Goravel dan rute](../../.internal/research/REFERENSI.md#r98).

**Langkah berikutnya** · [27.09 — Rustavel untuk Rust](../09-rustavel/TEORI.md).
