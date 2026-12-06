# 27.09 — Rustavel untuk Rust

**Cara belajar** · Baca teori untuk memahami cara Rustavel bekerja bersama Axum, Tokio, dan Cargo. Lanjutkan ke [praktikum](TUTORIAL.md) saat siap menerapkan konsepnya.

**Prasyarat** · [Ownership Rust](../../23-rust-engineering/02-ownership/TEORI.md), [async dan layanan Rust](../../23-rust-engineering/05-async-dan-layanan/TEORI.md), dan [Goravel](../08-goravel/TEORI.md). Praktikum memakai Rust dan Cargo 1.94 atau lebih baru. [Rustavel](../../.internal/research/REFERENSI.md#r99) adalah toolkit Rust eksperimental yang mengambil inspirasi dari pengalaman pengembangan Laravel.

**Tujuan** · Mendaftarkan rute dengan DSL Rustavel, memahami peran Axum, dan membuktikan respons HTTP dari rute yang dirakit.

## Mengapa memahami Rust sebelum memakai Rustavel?

Rust memberi compiler, tipe, aturan kepemilikan, dan pustaka standar. Cargo mengelola proyek, dependensi, build, dan tes. Rustavel memakai ekosistem itu untuk menyediakan susunan backend yang terinspirasi pengalaman pengembangan Laravel. Pada cakupan praktikum, Rustavel mendaftarkan dan mengelompokkan rute. Axum menangani request dan pembentukan respons. Tim Laravel juga menyediakan edisi resmi [Laravel Rust](../LARAVEL-RESMI.md#laravel-rust) untuk dipelajari secara terpisah. [Rust Book](https://doc.rust-lang.org/book/), [repositori Rustavel](../../.internal/research/REFERENSI.md#r99).

Tipe membantu menjelaskan bentuk data sebelum program berjalan. Sebuah `String` memiliki isi teksnya, sedangkan `&str` memberi akses pinjaman ke teks. `match` memeriksa pola dan harus mencakup semua kemungkinan. Karena itu, kode status dapat ditulis dengan cabang eksplisit untuk layanan yang dikenali serta cabang untuk nilai lain. [Ownership dan borrowing](../../23-rust-engineering/02-ownership/TEORI.md).

| Unsur Rust | Kapan muncul saat membuat backend |
| --- | --- |
| `Option<T>` | Nilai bisa tersedia melalui `Some` atau absen melalui `None`, misalnya hasil pencarian opsional. |
| `Result<T, E>` | Operasi bisa berhasil melalui `Ok` atau gagal melalui `Err`, misalnya parsing dan pencarian database. |
| `?` | Teruskan kegagalan yang sesuai ke pemanggil. Gunakan pada fungsi yang mampu mengembalikan jenis hasil itu. |
| `async fn` dan `.await` | Bentuk dan tunggu pekerjaan asinkron. Saat operasi I/O belum siap, runtime dapat menjadwalkan tugas lain. |
| Trait | Nyatakan kemampuan melalui kontrak metode. Pada Axum, `IntoResponse` menjelaskan bagaimana sebuah nilai diubah menjadi respons HTTP. |

## Cargo, Axum, Tokio, Serde, dan SQLx

| Komponen | Alasan ada dan batas tanggung jawab |
| --- | --- |
| Cargo dan compiler Rust | `Cargo.toml` mendeskripsikan paket dan dependensi. `Cargo.lock` mencatat versi atau revisi yang dipilih. Compiler memeriksa kode dan membangun hasilnya. |
| Rustavel | Menyusun konvensi backend, misalnya pengelompokan rute dan nama rute. Lab mengambil `rustavel-core` dari revisi tertentu. |
| Axum | Menerima permintaan melalui router, mengambil parameter lewat extractor, dan mengubah hasil handler menjadi respons. |
| Tokio | Menjalankan tugas async. Tes menggunakan `#[tokio::test]` karena pemanggilan router melalui `oneshot` ditunggu secara async. |
| Serde dan serde_json | Serde mendefinisikan cara nilai diubah ke atau dari representasi data. `serde_json` menangani format JSON. |
| SQLx | Pilihan untuk menjalankan query dan migrasi dengan SQL. Bagian data perlu dirancang secara eksplisit. Praktikum rute ini memakai keputusan sederhana di memori. |

Satu proyek Rust dapat berisi beberapa crate. Crate adalah satuan kompilasi berupa pustaka atau program. Lab berisi pustaka `src/lib.rs` yang menyediakan fungsi pembangun router. `cargo test --locked` membangun pustaka dan menjalankan rute dalam tes. Untuk menyajikan rute di jaringan, executable tersendiri perlu menghubungkan router ke listener dan menjalankannya. [Cargo Book](https://doc.rust-lang.org/cargo/), [dokumentasi Axum](https://docs.rs/axum/0.8.9/axum/).

## Cara membaca jalur permintaan

`Route::new()` mengumpulkan aturan. Sebuah grup menambahkan awalan `/api`, dan `get("/status/{layanan}", status)` memberi pola metode dan path. `build()` menghasilkan router Axum yang dapat dipanggil. Dengan pola tersebut, `GET /api/status/booking` mengambil nilai `booking`.

Ekstraktor `Path<String>` mengambil parameter path sebagai teks. Pola `Path(layanan)` membuka nilai di dalamnya dan memberi nama variabel `layanan`. `layanan.as_str()` menyediakan teks pinjaman untuk perbandingan. Cabang sukses memakai `Json(...)`. Cabang nama asing memakai pasangan `(StatusCode::NOT_FOUND, Json(...))` agar kode khusus dan badan JSON dikirim bersama. `.into_response()` mengubah keduanya menjadi jenis `Response` yang sama.

Ada dua titik yang penting saat debugging. Alamat tanpa `/api` belum pernah mencapai handler. Alamat dengan nama asing mencapai handler lalu ditolak sesuai kontrak. Tes memeriksa kode status dan badan sehingga kedua jalur bisa dibedakan. Bentuk API baru harus memutuskan dengan sengaja apa yang dapat diketahui klien pada tiap kegagalan.

## Langkah dari rute kecil ke layanan

Pada layanan yang menyimpan data, pisahkan akses database dari aturan HTTP agar query dapat diuji. Gunakan konfigurasi koneksi yang sesuai dan migrasi yang dapat diulang. Pada layanan yang menangani beberapa permintaan, pertimbangkan keadaan bersama dan aturan konkurensi sebelum menambah mutasi. Rust memeriksa banyak aturan akses data pada waktu kompilasi, sementara keputusan bisnis seperti perhitungan stok dan keunikan tetap perlu diuji.

Status eksperimental Rustavel penting saat membaca dokumentasi. Gunakan revisi yang tercatat untuk mencocokkan bentuk fungsi, lalu periksa ulang ketika mengganti versi. Di Rustavel, contoh ini berfokus pada router dan penyimpanan SQLx sebagai pilihan konteks. Untuk mempelajari cara sebuah framework resmi mengatur provider, validasi bertipe, dan seluruh siklus request, lanjutkan ke [Laravel Rust](../LARAVEL-RESMI.md#laravel-rust).

## Kenali lapisan yang dipakai

DSL adalah cara penulisan yang dirancang untuk satu jenis pekerjaan. Gunakan [contoh Rustavel](src/lib.rs) untuk menemukan bagian DSL yang menyusun rute dan beralih ke fungsi yang dijalankan ketika rute cocok. Cocokkan versi dan sumber pustaka dengan [Cargo.toml](Cargo.toml) sebelum mencoba contoh dari tempat lain.

| Bagian | Apa yang kamu telusuri |
| --- | --- |
| `group.prefix("/api")` | Alamat utuh setelah prefix dan path digabungkan. |
| `Path(layanan)` | Nilai parameter HTTP yang diterima sebagai teks oleh handler. |
| `match` | Cabang untuk `booking` dan cabang untuk nama lain. |
| `oneshot(request)` | Satu permintaan yang dikirim langsung ke router saat tes. |

Cari `name("status.show")` pada rute. Nama itu memberi identitas pada rute, sedangkan pola `/status/{layanan}` menentukan alamat yang dapat dicocokkan. Ubah salah satunya dalam salinan dan prediksi pengaruhnya terhadap permintaan yang dikirim dengan alamat literal.

## Praktik terbimbing dan debugging

Sebelum menjalankan tes, prediksi hasil `/api/status/booking`, `/api/status/lain`, dan `/status/booking`. Jelaskan kasus mana yang mencapai handler dan kasus mana yang gagal pada pencocokan path. Jalankan dari akar akademi.

~~~sh
rustc --version
cargo test --locked --manifest-path 27-spesialisasi-tambahan/09-rustavel/Cargo.toml
~~~

Jika memakai `rustup`, kamu bisa menjalankan versi 1.94.0 secara eksplisit dengan `cargo +1.94.0 test --locked --manifest-path 27-spesialisasi-tambahan/09-rustavel/Cargo.toml` setelah toolchain itu terpasang. Instalasi pertama mengambil sumber Rustavel dan dependensi melalui jaringan. Jika Cargo melaporkan versi Rust terlalu rendah, periksa versi toolchain. Jika tes gagal, cocokkan prefix, parameter, status, dan bentuk respons sebelum mengubah kode.

## Latihan mandiri dan bukti penguasaan

Pada salinan, tambah satu layanan baru dengan keluaran JSON yang kamu tentukan. Uji path lengkap, nama tak dikenal, dan kasus ketika prefix hilang. Bandingkan kontrak JSON dengan Goravel untuk layanan sah dan nama asing. Cocokkan juga badan respons kosong ketika alamat tidak memuat prefix. Catat tipe parameter, keputusan pada handler, serta apa yang akan berubah bila data berasal dari SQLx.

Selesai jika kamu bisa menunjukkan `200` dan `404`, menjelaskan fungsi lapisan Rustavel serta Axum, dan menyebutkan revisi yang diperiksa. Rujukan [Rustavel](../../.internal/research/REFERENSI.md#r99) dan [pelajaran layanan Rust](../../23-rust-engineering/05-async-dan-layanan/TEORI.md).

**Langkah berikutnya** · [Mini Project — Kontrak sama, alat berbeda](../06-mini-project.md).
