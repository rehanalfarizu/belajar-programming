# 11.01 — Bedakan tipe TypeScript dan validasi saat program berjalan

**Prasyarat** · [Tipe JavaScript](../../03-javascript-dasar/02-nilai-dan-tipe/TEORI.md), [fungsi](../../03-javascript-dasar/09-fungsi/TEORI.md), dan [JSON serta validasi](../../05-javascript-lanjutan/03-penanganan-error/TEORI.md). Tempatnya di jalur TypeScript sebelum komponen React yang menerima props.

TypeScript adalah bahasa yang memeriksa tipe kode JavaScript dan dapat menghasilkan JavaScript. Pemeriksaan sebelum kode dijalankan disebut type checking statis. Untuk data dari luar aplikasi, `unknown` menyatakan bahwa kita masih perlu memeriksa nilainya. `typeof` dan pemeriksaan lain mempersempit kemungkinan tipe, disebut narrowing. Setelah itu pemanggil dapat memakai data. Runtime tetap menjalankan semantik JavaScript. Dalam lab, Node dapat menghapus anotasi yang dapat dihapus pada file `.mts`. Penghapusan tipe itu berjalan terpisah dari pemeriksa `tsc`.

Baca [contoh](contoh.mts). `type StockCheck = ...` memberi nama pada tipe. Simbol `|` memisahkan dua kemungkinan bentuk. Objek dengan `valid: true` punya field `stock`. Objek dengan `valid: false` tidak memilikinya. Setelah `if (result.valid)`, compiler mengetahui bahwa `result.stock` dapat dibaca. Nilai `result` sendiri diperoleh lewat percabangan JavaScript yang benar-benar memeriksa input.

| Data awal | Hasil JSON.parse | Pemeriksaan | Keluaran |
| --- | --- | --- | --- |
| `'5'` | number 5 | Tipe number dan dalam rentang | `Stok: 5` |
| `'"5"'` | string "5" | Tipe salah | `Stok tidak sah` |

Prediksi hasil untuk teks `'0'` dan `'null'`. Uji variasi di file percobaan. Jelaskan mengapa pemeriksaan `typeof` saja belum cukup untuk menolak bilangan negatif atau pecahan.

## Setup, menjalankan, dan menguji

Lab memakai TypeScript 7.0.2 dan Node.js 24.11.1 saat verifikasi. `.mts` membuat file dianggap modul ESM. `strict` mengaktifkan kelompok pemeriksaan tipe yang ketat. `noEmit` membuat compiler hanya memeriksa. `erasableSyntaxOnly` membatasi sintaks pada fitur tipe yang dapat dihapus, sesuai cara contoh dijalankan di Node.

```sh
npm ci --prefix 11-typescript/01-tipe-dan-validasi
npm run typecheck --prefix 11-typescript/01-tipe-dan-validasi
node 11-typescript/01-tipe-dan-validasi/contoh.mts
```

Jika `tsc` tidak ditemukan, jalankan `npm ci` pada folder lab dan periksa kembali perintah. Paket compiler adalah dependensi pengembangan lab.

## Tutorial kecil — Buat pemeriksaan tipe dari berkas kosong

Buat `label-saya.mts` dalam folder sesi. Tulis tiga baris berikut setelah menjalankan setup.

```ts
const initial: number = 2;
const adjustment: number = 3;
console.log(initial + adjustment);
```

Pada `initial: number`, titik dua menandai anotasi tipe. `2` adalah nilai JavaScript yang tetap ada saat program dijalankan. Dari akar akademi, uji kedua perintah berikut.

```sh
npm exec --offline --prefix 11-typescript/01-tipe-dan-validasi -- tsc --ignoreConfig --strict --noEmit --target es2022 --module nodenext 11-typescript/01-tipe-dan-validasi/label-saya.mts
node 11-typescript/01-tipe-dan-validasi/label-saya.mts
```

Prediksi hasil bila `adjustment` berisi `"3"` dengan anotasi tetap `number`. Compiler harus menolak assignability string ke number, sedangkan Node yang menghapus tipe bisa mencetak `23`. Pulihkan angka lalu jalankan ulang. Jika menerima masukan nyata berupa teks, nyatakan apakah kontrak membolehkan konversi. Uji string kosong, 0, teks bukan angka, dan angka sah sebelum menggunakannya untuk kalkulasi.

## Latihan mandiri

Isi [starter](latihan.mts) dengan fungsi `parseQuantity(value: unknown): number | null`. Kembalikan angka asli jika bilangan bulat aman nonnegatif, atau null untuk nilai di luar kontrak. Tunjukkan tipe hasil melalui guard. Gunakan pengecekan yang berjalan saat runtime. Tes memeriksa angka nol, nilai batas, dan string yang tampak numerik.

```sh
npm test --prefix 11-typescript/01-tipe-dan-validasi
```

## Debugging

Jalankan `npm run typecheck:debug --prefix 11-typescript/01-tipe-dan-validasi` untuk [file debug](debug.mts). Temukan assignment dari `unknown` ke `number`. Lalu jalankan file itu dengan Node. Jelaskan mengapa Node masih menghasilkan `31`. Pada salinan debug, tambahkan pemeriksaan tipe sebelum melakukan penjumlahan dan pertahankan perilaku untuk string yang tidak memenuhi kontrak. Jalankan kembali kedua perintah.

**Bukti penguasaan** · Tunjukkan satu diagnostic statis dan satu hasil runtime. Jelaskan kelebihan return bertipe union dan kapan guard pendek sudah cukup. Buat variasi untuk validasi harga dengan aturan lain. Catat di [jurnal](../../30-progres-belajar/JURNAL.md).

**Penerapan** · Kontrak API inventaris perlu validasi saat data masuk. Setelah validasi, tipe membantu memastikan bagian lain menggunakan data secara konsisten.

**Rujukan** · [R28](../../.internal/research/REFERENSI.md#r28), [R74](../../.internal/research/REFERENSI.md#r74), [R76](../../.internal/research/REFERENSI.md#r76), [R77](../../.internal/research/REFERENSI.md#r77), [R78](../../.internal/research/REFERENSI.md#r78).

**Langkah berikutnya** · [11.02 — Bentuk kontrak object](../02-kontrak-struktural/TEORI.md).
