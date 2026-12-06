# 11.04 — Publikasikan kontrak modul lokal

**Prasyarat** · [11.03](../03-generic-dan-utility/TEORI.md) dan ESM Modul 05.

## Tutorial kecil — Gambarkan batas JavaScript lama

Buat `format-saya.mjs` berisi fungsi ekspor kecil yang menerima angka dan menghasilkan string. Jalankan contoh panggilan di Node untuk melihat kontrak asli. Buat `format-saya.d.mts` pada folder yang sama dan ketik deklarasi `export function formatQuantity(count: number): string;`. Berkas `.d.mts` mendeskripsikan modul ESM bagi compiler. Kode produk tetap berada di `.mjs`.

Dari `pakai-saya.mts`, impor `formatQuantity` dari `./format-saya.mjs`. Dengan `module: NodeNext` compiler mengikuti aturan modul Node. Buat argumen bertipe salah dan bandingkan diagnostic dengan kemampuan JavaScript menerima argumen apa pun. Deklarasi dapat keliru jika tidak sejalan dengan runtime, sehingga tes kontrak masih diperlukan.

## Tutorial kecil — Cek konfigurasi tanpa mengubah data

Definisikan `type DisplayOptions = { decimals: 0 | 1 | 2; language: string }`. Ketik object literal yang diakhiri `satisfies DisplayOptions`. Operasi ini memeriksa kecocokan bentuk tanpa mengganti tipe konkret ekspresi dengan tipe target secara paksa. Ubah `decimals` menjadi 3 pada salinan, baca diagnostic, dan pulihkan. `strict` mengaktifkan kelompok cek yang lebih ketat, `noEmit` memeriksa tanpa menulis JS, dan `erasableSyntaxOnly` menjaga contoh bisa dijalankan dengan penghapus tipe Node. Fitur dengan transformasi runtime tambahan memerlukan build yang sesuai.

Periksa contoh dengan `npm run typecheck --prefix 11-typescript/01-tipe-dan-validasi`, `node 11-typescript/04-modul-dan-deklarasi/contoh.mts`, dan `node --test 11-typescript/04-modul-dan-deklarasi/uji.test.mjs`. Harapannya `1.5 unit` dan `id`.

**Mandiri** · Bungkus fungsi JS yang memilih label kursi berdasarkan angka, tulis deklarasi yang cocok, lalu buat tes valid dan satu contoh diagnostik statis. Selesai jika kamu bisa menjelaskan mana yang dieksekusi dan bagaimana compiler menemukan kontrak modul. Pindahkan diagnostik ke catatanmu supaya pemeriksaan normal kembali lulus.

**Langkah berikutnya** · [Mini Project — Ringkas permintaan ruang](../05-mini-project.md).

**Rujukan** · [R28](../../.internal/research/REFERENSI.md#r28), [R76](../../.internal/research/REFERENSI.md#r76), [R78](../../.internal/research/REFERENSI.md#r78).
