# 23.04 — Trait, generics dan koleksi

**Prasyarat** · [23.03](../03-model-dan-parser/TEORI.md) dan [struktur data](../../06-struktur-data-dan-big-o/00-panduan.md).

Trait memberi kontrak perilaku. Generic memakai suatu tipe yang memenuhi batas. `T: Ord` membolehkan perbandingan total. `derive` meminta implementasi dari macro, antara lain `Debug` atau `PartialEq`. `impl Trait` cocok ketika fungsi menghasilkan satu tipe konkret yang mematuhi trait. `dyn Trait` digunakan melalui reference atau pointer dan memilih implementasi pada runtime. Modul mengatur namespace dan akses, crate menjadi satu unit kompilasi. `pub` membuka item sesuai batas visibilitas.

## Bangun fungsi generik

~~~rust
fn largest<T: Ord>(values: &[T]) -> Option<&T> {
    values.iter().max()
}
fn main() {
    println!("{:?}", largest(&[8, 2, 5]));
    println!("{:?}", largest(&["A", "C", "B"]));
}
~~~

`iter()` meminjam elemen. `into_iter()` dapat mengonsumsi kontainer owned. `max()` mengembalikan `None` pada input kosong. Closure `|item| item.units` bisa dipakai untuk memilih kunci pengurutan. `Vec` mengumpulkan baris berurutan, `HashMap` cocok untuk lookup berbasis hash, dan `BTreeMap` pada CLI mempertahankan urutan kunci.

## Praktik terbimbing

Tambahkan `mod laporan;` pada salinan crate dan pindahkan format satu baris. Buat fungsi generik `format_units<T: std::fmt::Display>` dan panggil dengan `u32` dan `&str`. Jalankan format dan Clippy. Coba `largest(&[1.0, f64::NAN])` dan jelaskan mengapa bound menolak `f64` di sini.

## Latihan mandiri dan debugging

Buat versi lookup SKU dengan `HashMap` dan bandingkan hasil sebagai pasangan terurut untuk ukuran yang berbeda. Catat biaya menyiapkan koleksi dan mutasi. Gunakan [benchmark 06](../../06-struktur-data-dan-big-o/03-big-o/TEORI.md) sebagai rancangan pembanding. Jika iterator memindahkan data, baca signature dan pilih `.iter()` atau `.into_iter()` sesuai pemilik.

## Bukti penguasaan

Jalankan `cargo fmt --manifest-path 23-rust-engineering/lab/Cargo.toml -- --check`, `cargo clippy --manifest-path 23-rust-engineering/lab/Cargo.toml --all-targets -- -D warnings`, dan `cargo test --manifest-path 23-rust-engineering/lab/Cargo.toml`. Serahkan satu implementasi generik, perbandingan dua koleksi, dan bukti satu diagnostic yang dipulihkan. Rujukan [The Rust Book](../../.internal/research/REFERENSI.md#r37) dan [pustaka standar](../../.internal/research/REFERENSI.md#r57).

**Langkah berikutnya** · [23.05 — Future, layanan HTTP dan serialisasi](../05-async-dan-layanan/TEORI.md).
