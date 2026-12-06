# 23.03 — Pemodelan, error dan parser

**Prasyarat** · [23.02](../02-ownership/TEORI.md) dan [penanganan error JavaScript](../../05-javascript-lanjutan/03-penanganan-error/TEORI.md).

Struct menamai field, enum memodelkan sejumlah keadaan dan data yang menyertainya, dan `match` harus menangani semua cabang yang mungkin. `Option<T>` menyatakan ada atau absen. `Result<T, E>` membawa hasil atau kegagalan. Gunakan `?` untuk cepat mengembalikan error dari fungsi yang bertipe sesuai. Pertahankan kategori saat memetakan error dari parsing.

## Bangun validasi satu kolom

~~~rust
fn units(text: &str) -> Result<u32, &'static str> {
    text.trim().parse::<u32>().map_err(|_| "angka tidak valid")
}
fn main() {
    println!("{:?}", units(" 3 "));
    println!("{:?}", units("-1"));
}
~~~

Prediksi dua repr, lalu tambah input kosong. `::<u32>` memilih hasil konversi. `map_err` beroperasi pada cabang error. Pembacaan file menambah kemungkinan I/O dan UTF-8 rusak. Pada [parser lab](../lab/src/lib.rs), cek jumlah field, SKU ASCII, unit `u32`, dan penjumlahan overflow. Rekam tabel jejak untuk `R1,3`, `R1,1,0` dan baris absen.

## Praktik terbimbing

Jalankan CLI pada salinan fixture. Sisipkan baris kosong dan satu angka negatif. Cocokkan nomor baris. Pulihkan, lalu tambahkan dua nilai yang melampaui `u32::MAX` ketika dijumlahkan. `checked_add` membuat overflow menghasilkan `None` secara konsisten pada build debug dan release.

## Latihan mandiri dan debugging

Pilih fungsi untuk mengurutkan angka yang lolos atau melaporkan seluruh error. Pertahankan kontrak fatal parser dasar. Tambahkan pengujian field ganda dan input non-ASCII. Jika memotong teks, gunakan batas UTF-8 yang valid dan jelaskan perbedaan `len()` byte dengan `chars().count()`.

## Bukti penguasaan

Jalankan `cargo test --manifest-path 23-rust-engineering/lab/Cargo.toml`. Cocokkan tes library, integrasi CLI dan doctest. Serahkan klasifikasi dua error, reproduksi, dan contoh input yang sengaja tidak didukung. Rujukan [Rust Book](../../.internal/research/REFERENSI.md#r37) dan [Rust By Example](../../.internal/research/REFERENSI.md#r56).

**Langkah berikutnya** · [23.04 — Trait, generics dan koleksi](../04-trait-dan-koleksi/TEORI.md).
