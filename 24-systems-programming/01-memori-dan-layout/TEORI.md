# 24.01 — Memori, layout dan pointer

**Prasyarat** · [ownership](../../23-rust-engineering/02-ownership/TEORI.md) dan [proses](../../21-infrastruktur-dan-networking/02-proses-dan-izin/TEORI.md).

Stack menyimpan frame panggilan dan data yang dipilih compiler. Heap dapat menampung alokasi yang dirujuk melalui pointer. Alignment membatasi alamat yang sah untuk suatu tipe. Compiler dapat menyisipkan padding agar field berada pada alamat yang sesuai. `repr(C)` menetapkan aturan layout yang sesuai ABI C, dengan ukuran/alignment platform terkait. Pada wire gunakan format eksplisit, termasuk endianness.

## Bangun pengukuran memori

~~~rust
use std::mem::{align_of, size_of};
fn main() {
    println!("{} {}", size_of::<u16>(), align_of::<u16>());
    let code = 0x0102_u16;
    println!("{:?}", code.to_be_bytes());
}
~~~

Prediksi dua byte urut besar dan bandingkan `to_ne_bytes()`. `Box<T>` memiliki alokasi; `Rc<T>` memakai reference counting thread tunggal. `Arc<T>` memakai hitungan referensi atomik untuk berbagi ownership lintas thread ketika batas tipe terpenuhi. `RefCell<T>` memeriksa aturan pinjam saat runtime. Siklus `Rc` dapat membuat nilai hidup terus; `Weak` bisa mewakili tautan balik yang tidak memiliki.

## Praktik terbimbing

Baca [Reading dan native_bytes](../lab/src/lib.rs), hitung `offset_of!`, ukuran, dan alignment. Fungsi aman ini memperlihatkan `unsafe` internal dengan invariant alokasi, validitas, alignment dan lifetime. `unsafe` tetap menuntut kontrak. Pada latihan byte, gunakan `to_be_bytes` untuk pertukaran dan hindari serialisasi padding struct. Lacak manfaat zero-copy dan biaya lifetime yang lebih terbatas.

## Latihan mandiri dan debugging

Bandingkan struct dengan urutan field berbeda dan `repr(C)`. Tambahkan test yang mengunci byte protocol tanpa mengunci pola padding. Buat contoh `RefCell` pada salinan yang menolak dua mutable borrow serentak dan perbaiki cakupannya. Laporkan ukuran untuk platform yang benar-benar kamu ukur.

## Bukti penguasaan

Jalankan `cargo test --manifest-path 24-systems-programming/lab/Cargo.toml`. Jelaskan isi dua byte, ketika allocation bertahan, dan satu alasan fungsi safe boleh menggunakan `unsafe` internal. Rujukan [Rust Book](../../.internal/research/REFERENSI.md#r37) dan [pustaka standar](../../.internal/research/REFERENSI.md#r57).

**Langkah berikutnya** · [24.02 — Thread, channel dan sinkronisasi](../02-thread-dan-channel/TEORI.md).
