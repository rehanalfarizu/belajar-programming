# 24.02 — Thread, channel dan sinkronisasi

**Prasyarat** · [24.01](../01-memori-dan-layout/TEORI.md), [async Rust](../../23-rust-engineering/05-async-dan-layanan/TEORI.md).

Concurrency memungkinkan banyak pekerjaan berjalan maju dalam periode yang sama. Paralelisme memakai lebih dari satu eksekusi serentak. Thread OS menanggung pembuatan, penjadwalan dan pertukaran konteks. `Send` berkaitan dengan perpindahan nilai antar-thread dan `Sync` dengan aman berbagi referensi. Mutasi shared state memerlukan sinkronisasi. `Mutex` memberi akses eksklusif. Urutan penguncian yang bertentangan dapat menyebabkan deadlock. Channel memberi jalur pesan dan dapat membatasi panjang antrean.

## Bangun pesan satu arah

~~~rust
use std::{sync::mpsc::sync_channel, thread};
fn main() {
    let (tx, rx) = sync_channel(1);
    let worker = thread::spawn(move || tx.send(7).unwrap());
    println!("{}", rx.recv().unwrap());
    worker.join().unwrap();
}
~~~

Prediksi bila penerima ditutup sebelum kirim dan jelaskan kenapa `join` harus terjadi setelah penerima mulai menguras channel ketika lebih banyak pesan dari kapasitas. Pindahkan pengirim ke closure dengan `move`. Bandingkan `Arc<Mutex<_>>` untuk state bersama dengan channel untuk ownership pesan.

## Praktik terbimbing

Baca [sum_parallel](../lab/src/work.rs). `scope` menjamin thread pinjaman selesai sebelum keluar. Lacak 7 item pada 3 worker, termasuk chunk akhir. Uji ukuran 0, pekerja 0 dan jumlah pekerja melebihi item. `join` mendapatkan hasil dan melaporkan kegagalan worker.

## Latihan mandiri dan debugging

Tulis penjumlahan serial dan versi channel berbatas. Ukur pada 16, 10.000 dan 100.000 item dalam mode release, cek hasil sama sebelum membandingkan waktu. Jika hasil berubah antar-run, cek urutan pesan dan pastikan semua pengirim ditutup. Jangan memakai sleep sebagai bukti state siap.

## Bukti penguasaan

Jalankan `cargo test --manifest-path 24-systems-programming/lab/Cargo.toml`. Serahkan tiga pengukuran, diagram worker dan satu diagnosis deadlock berdasarkan urutan operasi dari kode latihan. Rujukan [Rust Book](../../.internal/research/REFERENSI.md#r37) dan [pustaka standar](../../.internal/research/REFERENSI.md#r57).

**Langkah berikutnya** · [24.03 — Framing dan socket lokal](../03-framing-dan-socket/TEORI.md).
