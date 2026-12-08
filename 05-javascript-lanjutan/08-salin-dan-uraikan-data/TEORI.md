# 05.08 — Uraikan properti dan buat salinan dangkal

**Tujuan** · Baca destructuring, rest dan spread serta pilih batas mutasi yang diperlukan.

**Prasyarat** · [05.07 — Bandingkan loop dengan filter dan map](../07-pilih-dan-petakan/TEORI.md).

[Contoh](contoh.mjs) · [Latihan](latihan.mjs) · [Debugging](debug.mjs) · [Tes](uji.test.mjs)

## Pahami cara kerjanya

Destructuring mengambil bagian nilai ke pengenal. Dalam `const { name, stock } = item`, kurung kurawal di sisi pengikatan memilih properti berdasarkan nama. Pada `const { stock, ...details } = item`, rest menampung properti enumerable lain ke object baru. Pada `{ ...details, stock: stock - 1 }`, spread memasukkan isi properti ke object literal dan properti setelahnya menentukan nilai untuk nama yang sama. Spread juga digunakan untuk elemen array, misalnya `[first, ...rest]` pada pengikatan dan `[...rest, first]` pada literal array.

Salinan object melalui spread bersifat dangkal. Object bersarang tetap dapat ditunjuk dari dua tempat sehingga mutasi di dalamnya dapat terlihat di keduanya. Pilih salinan hanya pada lapisan yang memang diubah. Disiplin ini membantu tes dan mencegah bug state, tanpa menyalin daftar besar setiap kali hanya perlu membaca data.

## Tutorial kecil — Temukan referensi yang masih sama

Buat `salinan-saya.mjs` di `05-javascript-lanjutan/08-salin-dan-uraikan-data`. Simpan dan jalankan `node 05-javascript-lanjutan/08-salin-dan-uraikan-data/salinan-saya.mjs` dari akar akademi setiap kali menguji satu perubahan.

Mulai dengan object yang punya nama dan array tag. Ketik destructuring, lalu bangun salinan dengan nama baru. Cetak dua nama sebelum menambah pemeriksaan identitas.

```js
const box = { label: "awal", tags: ["umum"] };
const { label, ...rest } = box;
const changed = { ...rest, label: "baru" };
console.log(label, changed.label);
console.log(box.tags === changed.tags);
```

Keluaran `awal baru` dan `true`. Tiga titik di kiri mengumpulkan properti lain. Tiga titik di literal baru menyalinnya sejauh satu tingkat. Tambahkan satu tag melalui `changed.tags.push("prioritas")`. Prediksi perubahan panjang array asli. Kemudian gunakan array baru pada properti `tags` dan ulangi jejak. Uji bahwa `label` asli tetap sama dan jelaskan kapan penyalinan lapisan tambahan diperlukan.

## Baca kode, telusuri, dan prediksi

| Langkah | Data awal | Data baru |
| --- | --- | --- |
| Uraikan `stock` | 5 | stock = 5 |
| `...details` | name Buku, tag array | nama dan referensi tag disalin |
| Isi `stock: stock - 1` | stok asli tetap 5 | stok baru 4 |

Prediksi hasil jika properti stock ditulis sebelum spread dari item asli. Bagaimana bila tag dalam salinan ditambah? Tulis prediksimu sebelum membuka hasil. Jalankan dari terminal pada akar repositori.

```sh
node 05-javascript-lanjutan/08-salin-dan-uraikan-data/contoh.mjs
```

<details>
<summary>Periksa hasil contoh</summary>

```text
5
4 Buku
```

</details>

## Praktik terbimbing

Pada salinan contoh, ubah properti stock dengan membuat object baru. Bandingkan stok sebelum dan sesudah, lalu amati secara terpisah bahwa array tag tetap ditunjuk dari kedua object.

Jalankan `console.log(Object.keys(changed))`. `Object.keys` mengembalikan array nama properti string milik object yang terlihat ketika dienumerasi. `Object.entries(changed)` menghasilkan pasangan nama dan nilai sebagai array kecil di dalam array hasil. Bandingkan keduanya ketika properti `stock` bernilai 0.

## Latihan mandiri

Lengkapi `withStock(item, nextStock)`. Item adalah object biasa berisi `name`, `stock` dan properti tambahan opsional. Stok baru adalah integer aman nonnegatif. Kembalikan object baru dengan semua properti enumerable dan stok baru. Pertahankan object input. Kontrak hanya meminta salinan dangkal.

```sh
node --test 05-javascript-lanjutan/08-salin-dan-uraikan-data/uji.test.mjs
```

Starter yang belum dikerjakan menghasilkan kegagalan. Simpan jawaban, baca perbedaan hasil, lalu ulangi tes.

## Praktikum — Uji nilai, identitas, dan kedalaman salinan

Buat item dengan `stock: 1` dan `location: { shelf: 'B' }`. Prediksi nilai baru, nilai asli, `copy === item`, dan `copy.location === item.location` setelah membuat salinan dangkal dengan stok 0. Nilai stok dan identitas object luar berbeda, sedangkan referensi `location` sama. Pada salinan, letakkan `stock: 0` sebelum penyebaran properti lama. Prediksi penimpaan dari kiri ke kanan, lalu pulihkan.

Pada kasus mandiri, ganti `location.shelf` dengan tetap menjaga data asli. Salin jalur yang berubah dan uji juga properti yang tidak disentuh. Jelaskan kapan data seperti Date, Map, atau fungsi memerlukan kebijakan penyalinan sendiri.

## Debugging

Jalankan `node 05-javascript-lanjutan/08-salin-dan-uraikan-data/debug.mjs` dan catat hasil awal. Output stok tetap 5 karena penyebaran properti dilakukan setelah nilai baru. Perbaiki urutan dan buktikan input lama tidak ikut berubah.

## Evaluasi dan penerapan

Tunjukkan kasus stok nol dan satu properti tambahan. Sebutkan batas salinan ini pada data bersarang. Tambahkan contoh penggunaan rest untuk mengekstrak properti yang akan ditampilkan.

**Penerapan** · Gunakan salinan pada state UI dan kontrak layanan bila pihak lain masih memakai object awal.

Catat prediksi, hasil tes dan penjelasan di [jurnal](../../30-progres-belajar/JURNAL.md). Gunakan [petunjuk bertingkat](../../30-progres-belajar/TUTOR.md) bila perlu.

**Remedial** · Periksa satu nama properti yang ditulis dua kali. Tandai nilai yang dimasukkan masing-masing langkah dan tandai referensi array bersarang dengan panah.

**Langkah berikutnya** · [05.09 — Lacak properti instance dan metode class](../09-class-dan-prototipe/TEORI.md).

**Rujukan** · [R08](../../.internal/research/REFERENSI.md#r08), [R12](../../.internal/research/REFERENSI.md#r12), [R18](../../.internal/research/REFERENSI.md#r18), [R19](../../.internal/research/REFERENSI.md#r19).
