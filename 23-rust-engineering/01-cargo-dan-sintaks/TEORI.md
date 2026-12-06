# 23.01 — Cargo dan sintaks Rust

**Prasyarat** · [Modul 22](../../22-devops-dan-cloud/07-final-project.md), [fungsi](../../03-javascript-dasar/09-fungsi/TEORI.md) dan [TypeScript](../../11-typescript/00-panduan.md).

## Mengapa memakai Rust?

Rust adalah bahasa terkompilasi yang digunakan untuk program terminal, layanan jaringan, dan perangkat lunak sistem. Program seperti pembaca stok menggabungkan beberapa pekerjaan, yaitu membaca file, mengenali format, memeriksa nilai, lalu menampilkan hasil. Rust mendorong kode untuk menyatakan bentuk data serta kemungkinan gagal pada tiap tahap. Compiler memeriksa tipe, aturan kepemilikan, dan peminjaman sebelum program dijalankan. Program masih perlu diuji untuk memastikan aturan bisnisnya benar. [The Rust Book](../../.internal/research/REFERENSI.md#r37).

Kesalahan ketika membuka file adalah kejadian normal yang harus bisa dilaporkan. Kesalahan meminjam data yang sudah berakhir masa berlakunya dapat ditolak sebelum program dibangun. Memahami perbedaan keduanya membantu memilih tindakan. Pada error kompilasi, periksa kode dan tipe. Pada error membaca file, periksa argumen, lokasi, dan isi file.

## Ekosistem Rust dari sumber sampai executable

| Komponen | Tugasnya |
| --- | --- |
| `rustup` | Mengelola toolchain seperti versi stabil beserta komponen yang diperlukan proyek. |
| `rustc` | Compiler yang memeriksa dan menerjemahkan kode Rust. |
| Cargo | Membaca manifest, menyelesaikan dependensi, mengatur kompilasi, menjalankan program, dan menjalankan tes. |
| `std` | Pustaka standar seperti `std::fs`, `std::io`, dan `std::collections`. Isi pustaka diimpor sesuai tanggung jawabnya. |
| Registry crate dan dokumentasi | Registry seperti crates.io memuat paket publik. Dokumentasi crate menjelaskan API dan fitur yang dapat diaktifkan. |

Crate adalah satuan kompilasi. Paket yang memiliki `src/main.rs` menyediakan crate executable dengan `fn main()` sebagai titik masuk. Paket yang memiliki `src/lib.rs` juga dapat menyediakan crate pustaka untuk diimpor. Modul mengelompokkan nama dalam crate, dan `use` membawa nama yang diperlukan ke cakupan saat ini. `pub` membuka akses sesuai batas modul. [Paket dan crate](https://doc.rust-lang.org/book/ch07-01-packages-and-crates.html).

`Cargo.toml` adalah manifest paket. Pada lab stok, nama paket adalah `akademi-stok`, edisinya 2024, dan versi minimum Rust adalah 1.85. **Edisi** menyatakan aturan kompatibilitas bahasa yang dipilih proyek. **Versi minimum** menyatakan toolchain tertua yang ditargetkan. `Cargo.lock` mencatat resolusi dependensi. [Manifest Cargo](https://doc.rust-lang.org/cargo/reference/manifest.html).

| Perintah | Kapan dipakai |
| --- | --- |
| `cargo check` | Mencari kesalahan sintaks, tipe, dan kepemilikan tanpa menghasilkan executable akhir. |
| `cargo build` | Membangun artefak. Mode pengembangan cocok saat menulis kode dan membaca diagnosis. |
| `cargo run` | Membangun lalu menjalankan crate executable. Token setelah `--` menjadi argumen program ketika ditulis setelah opsi Cargo. |
| `cargo test` | Membangun dan menjalankan tes. Perbedaan data dan kondisi kegagalan dapat diuji tanpa menjalankan program CLI secara manual. |

## Membaca nilai, tipe, dan ekspresi

`let stok = 3;` membuat binding, yaitu nama yang menunjuk ke nilai. Gunakan `let mut total = 0;` jika nilainya perlu berubah. Compiler sering dapat menyimpulkan tipe dari pemakaian. Pada batas fungsi, tulis tipe agar pemanggil mengetahui apa yang harus dikirim dan apa yang dihasilkan. Misalnya `fn hits(stok: u32) -> u32` menerima bilangan bulat tak bertanda 32-bit dan mengembalikan jenis yang sama.

| Tipe | Bentuk data yang dipakai |
| --- | --- |
| `i32` dan `u32` | Bilangan bulat dengan tanda serta tanpa tanda. Jumlah yang tidak boleh negatif cocok dimodelkan dengan tipe tak bertanda jika sesuai batasnya. |
| `usize` | Tipe bilangan untuk indeks serta panjang koleksi. Lebarnya mengikuti arsitektur target. |
| `f64` | Bilangan pecahan titik mengambang. Pertimbangkan pembulatan jika nilai harus tepat. |
| `bool` dan `char` | Keputusan benar atau salah, serta satu nilai skalar Unicode. |
| `String` dan `&str` | Teks yang memiliki data dan tampilan pinjaman atas teks. Cocok untuk membedakan penyimpanan data dari penggunaan sementara. |

`0..stok` membuat rentang yang berhenti sebelum nilai `stok`. `for` mengulang setiap nilai. Operator `%` memberi sisa pembagian, sehingga `langkah % 2 == 0` memilih bilangan genap. `+=` menambahkan angka pada nilai yang sudah ada. `if` bisa menentukan tindakan dan juga dapat menghasilkan nilai jika cabangnya menghasilkan tipe yang cocok.

Fungsi dapat mengembalikan ekspresi terakhir tanpa menulis `return`. Jika ekspresi diberi titik koma, nilainya tidak dipakai sebagai hasil blok. Untuk fungsi dengan `-> u32`, perbedaan kecil itu dapat mengubah hasil dari angka menjadi `()`. Cara ini penting saat membaca handler yang menghasilkan response dari cabang `match`. [Ekspresi dan pernyataan Rust](https://doc.rust-lang.org/book/ch03-03-how-functions-work.html).

## Kepemilikan, data yang absen, dan error

Dalam program stok, `fs::read_to_string` menghasilkan `String` yang memiliki data file. Pemanggilan `summarize(&text)` meminjam teks itu untuk dibaca. Selama fungsi hanya membutuhkan isi untuk menghitung ringkasan, peminjaman membuat kode tetap jelas dan menghindari pemindahan atau penyalinan teks. Bab berikutnya memperdalam aturan ini. [Ownership, borrow, dan lifetime](../02-ownership/TEORI.md).

`Option<T>` sesuai untuk hasil yang dapat ada atau absen. `Result<T, E>` menyimpan hasil sukses atau penyebab gagal. Operator `?` meneruskan kegagalan dari pembacaan file atau ringkasan ke pemanggil yang dapat menanganinya. Pada CLI ini, `main` melaporkan error ke stderr dan memilih kode keluar gagal. Pada API web, kode serupa dapat menerjemahkan kegagalan menjadi status HTTP. [Penanganan error Rust](https://doc.rust-lang.org/book/ch09-00-error-handling.html).

## Dari CLI ke layanan Rust

CLI menyelesaikan satu pekerjaan dari argumen terminal. Server menangani banyak permintaan dan biasanya tetap berjalan. Konsep data, fungsi, error, dan tes tetap dipakai. Pelajari [runtime async dan layanan Rust](../05-async-dan-layanan/TEORI.md) untuk mengikuti I/O jaringan, lalu lihat bagaimana [Laravel Rust](../../27-spesialisasi-tambahan/LARAVEL-RESMI.md#laravel-rust) dan [Rustavel](../../27-spesialisasi-tambahan/09-rustavel/TEORI.md) menyusun routing dan pemrosesan request.

## Bangun program kecil

Buat crate latihan menggunakan `cargo new ukur-stok` di direktori percobaan. Ketik program berikut pada `src/main.rs`. Prediksi nilai bila inputnya 0 dan 3.

~~~rust
fn hits(stok: u32) -> u32 {
    let mut total = 0;
    for langkah in 0..stok {
        if langkah % 2 == 0 {
            total += 1;
        }
    }
    total
}
fn main() {
    println!("{}", hits(3));
}
~~~

`0..3` memberi 0, 1, 2. Blok fungsi mengembalikan expression `total`. Menambah semicolon menjadikannya statement dan compiler mendeteksi return `()` yang salah. `if` dapat menghasilkan nilai jika kedua cabang kompatibel. Bedakan `for` pada iterator dan `while` pada kondisi.

## Praktik terbimbing

Di akar repositori, jalankan `cargo run --manifest-path 23-rust-engineering/lab/Cargo.toml -- 23-rust-engineering/lab/contoh.csv`. Jejak program dari [main](../lab/src/main.rs) ke pustaka. Coba tanpa argumen. Cocokkan stdout, stderr dan status berbeda.

## Latihan mandiri dan debugging

Tambahkan `--help` pada salinan, lalu ubah `hits` agar hanya menghitung angka ganjil. Bandingkan satu input yang membuat hasil sama dan satu hasil berbeda. Hapus `mut`, tambah `;` pada expression akhir, lalu baca diagnostic yang berbeda. Catat lokasi dan satu perubahan paling kecil yang memulihkan build.

## Bukti penguasaan

Jalankan `cargo check --manifest-path 23-rust-engineering/lab/Cargo.toml` dan `cargo test --manifest-path 23-rust-engineering/lab/Cargo.toml`. Tunjukkan satu jejak, satu diagnostic dan pemulihan. Rujukan [The Rust Book](../../.internal/research/REFERENSI.md#r37) dan [Rust By Example](../../.internal/research/REFERENSI.md#r56).

**Langkah berikutnya** · [23.02 — Ownership, borrow dan lifetime](../02-ownership/TEORI.md).
