# 23.02 — Ownership, borrow dan lifetime

**Prasyarat** · [23.01](../01-cargo-dan-sintaks/TEORI.md).

Nilai memiliki owner. Assign atau parameter by-value dapat memindahkan ownership. `Copy` memiliki semantik penyalinan untuk tipe tertentu. `String` mengelola buffer dan bisa berpindah tanpa menggandakan isinya. `&str` meminjam slice UTF-8. Untuk nilai yang sama, gunakan sejumlah shared borrow atau satu exclusive borrow yang aktif. Lifetime menghubungkan validitas referensi dengan data yang dipinjam.

## Bangun dan lacak

~~~rust
fn label(input: &str) -> &str {
    input.trim()
}
fn main() {
    let data = String::from(" ruang ");
    let ringkas = label(&data);
    println!("{ringkas}");
    let pindah = data;
    println!("{pindah}");
}
~~~

Jejak owner sebelum dan sesudah `let pindah = data`. Bila `println!("{ringkas}")` dipindahkan setelah move, compiler menolak karena borrow masih dipakai. Pada `fn label<'a>(input: &'a str) -> &'a str`, anotasi memberi batas bahwa output hidup selama input relevan. Ia tidak memperpanjang umur sumber.

## Praktik terbimbing

Buka [pustaka](../lab/src/lib.rs). `Stock<'a>` menyimpan SKU pinjaman dan angka yang dimiliki. `parse_line` membantu menghindari alokasi SKU pada tiap baris. Salin fungsi ke crate latihan dan coba mengambil hasil dari `String` di blok pendek. Baca lokasi diagnostic, lalu perbaiki dengan memperpanjang umur owner atau memilih output owned bila perlu disimpan sendiri.

## Telusuri dua input yang dipinjam

Ketik `fn choose<'a>(left: &'a str, right: &'a str) -> &'a str { if left.len() >= right.len() { left } else { right } }`. Jika salah satu argumen dipinjam dari blok yang lebih pendek, output harus dapat digunakan selama keduanya masih valid. Bandingkan fungsi ini dengan fungsi yang selalu mengembalikan `left`. Fungsi kedua bisa mengaitkan lifetime output ke `left` saja, karena `right` tidak pernah kembali. Prediksi diagnostic ketika nilai pinjaman dari blok pendek dipakai setelah blok berakhir.

## Latihan mandiri dan debugging

Buat `append_code(&mut String)` yang menambah sufiks. Panggil setelah pemakaian terakhir `&str` sebelumnya. Prediksi urutan yang diterima compiler. Jelaskan mengapa `.clone()` mungkin tepat bila dua komponen membutuhkan lifetime terpisah dan berapa biaya penyalinan.

## Bukti penguasaan

Jalankan `cargo test --manifest-path 23-rust-engineering/lab/Cargo.toml`. Tunjukkan satu konflik borrow dan dua perbaikan dengan biaya berbeda. Rujukan [Rust Book](../../.internal/research/REFERENSI.md#r37) dan [pustaka standar](../../.internal/research/REFERENSI.md#r57).

**Langkah berikutnya** · [23.03 — Pemodelan, error dan parser](../03-model-dan-parser/TEORI.md).
