# 05.02 — Baca JSON sebagai data

**Tujuan** · Bedakan teks JSON, nilai JavaScript, dan aturan data aplikasi.

**Prasyarat** · [05.01 — Pisahkan tanggung jawab saat dibutuhkan](../01-batas-modul/TEORI.md), [03.11 — Kelompokkan properti dalam object](../../03-javascript-dasar/11-object/TEORI.md).

[Contoh](contoh.mjs) · [Starter](latihan.json) · [Tes](uji.test.mjs) · [Debugging](debug.mjs)

## Pahami cara kerjanya

Sebuah inventaris ingin bertukar data antarprogram. JSON adalah format teks untuk data, dengan object, array, string, number, boolean, dan null. Ia tidak menyimpan fungsi, `undefined`, atau komentar. Nama field dalam object JSON dan isi string wajib memakai kutip ganda. Object literal pada JavaScript lebih fleksibel dan bisa berisi ekspresi. Keduanya terlihat mirip karena JSON mengambil bentuk sintaks dari JavaScript.

Contoh membaca file sebagai teks UTF-8, lalu `JSON.parse` mengubah teks valid menjadi nilai JavaScript. `JSON.stringify` mengubah nilai yang dapat direpresentasikan kembali menjadi teks. Struktur sah belum tentu memenuhi kebutuhan aplikasi. `{"stock":"3"}` valid sebagai JSON, tetapi melanggar kontrak stok bertipe number. Bila format berisi ID besar, sepakati apakah ID dipertukarkan sebagai string. JSON sendiri tidak menyamakan batas presisi angka lintas runtime.

## Tutorial kecil — Ubah satu teks menjadi nilai

Petugas ingin mengetahui stok dari satu catatan. Buat `parse-saya.js` di `05-javascript-lanjutan/02-json`. Ketik satu baris, simpan, lalu jalankan dari akar dengan `node 05-javascript-lanjutan/02-json/parse-saya.js`.

```js
const text = '{"product":"Notebook","stock":6}';
```

Kutip tunggal adalah pembatas string JavaScript. Kutip ganda di dalamnya adalah bagian dari teks yang akan dibaca dengan aturan JSON. Tambahkan baris berikut dan periksa hasil tiap baris ketika ditambahkan.

```js
const product = JSON.parse(text);
console.log(product.stock);
console.log(JSON.stringify(product.product));
```

`JSON.parse` membentuk object dari teks. `product.stock` mengambil angka 6. `JSON.stringify` menyusun bentuk teks JSON sehingga hasil berikutnya adalah `"Notebook"` bersama dua tanda kutipnya. Ubah stok dalam teks dari `6` menjadi `"6"`. Prediksi hasil `typeof product.stock` untuk keduanya. Tampilan angka saja dapat menyembunyikan selisih jenis.

## Tutorial kecil — Pindahkan teks ke berkas

Buat `data-saya.json` dan `baca-saya.mjs` di folder sesi. Ketik `{"product":"Notebook","stock":6}` pada berkas data, tanpa pembatas kutip tunggal. Kemudian tulis kode pembaca berikut.

```js
import { readFileSync } from 'node:fs';

const location = new URL('./data-saya.json', import.meta.url);
const text = readFileSync(location, 'utf8');
const product = JSON.parse(text);
console.log(product.stock);
```

`node:fs` adalah modul bawaan untuk mengakses berkas. `new URL` membentuk alamat lokasi dari dua bagian. `import.meta.url` menyediakan alamat modul yang sedang dijalankan. Karena itu `./data-saya.json` dicari relatif terhadap berkas pembaca. `readFileSync` membaca sampai selesai sebelum baris berikutnya. Opsi `utf8` memberi teks yang dapat diparse.

Jalankan `node 05-javascript-lanjutan/02-json/baca-saya.mjs` dari akar. Hasilnya `6`. Jalankan `node baca-saya.mjs` dari folder sesi dan bandingkan. Coba koma setelah field terakhir pada berkas data percobaanmu. Prediksi gejala, amati `SyntaxError`, perbaiki, lalu coba alamat salah untuk membandingkan dengan `ENOENT`.

## Baca simbol dan lacak evaluasi

| Bagian | Peran |
| --- | --- |
| `{}` / `[]` | Mengelompokkan field object atau elemen array |
| `"stock": 6` | Titik dua memisahkan nama field dan nilai |
| `,` | Memisahkan anggota, tanpa koma setelah anggota terakhir |
| `new URL("./contoh.json", import.meta.url)` | Membentuk alamat file relatif terhadap modul; baris ini disediakan untuk pembacaan file |

| Langkah | Bentuk nilai |
| --- | --- |
| baca UTF-8 | Teks dari contoh.json |
| parse | Object dengan dua field |
| akses stock | Number 6 |
| stringify field product | Teks JSON `"Buku"` termasuk kutip |

Prediksi apa yang terlihat untuk string yang dicetak langsung dan hasil stringify dari string itu. Catat jawaban sebelum menjalankan contoh dari akar repositori.

```sh
node 05-javascript-lanjutan/02-json/contoh.mjs
```

<details>
<summary>Periksa output setelah membuat prediksi</summary>

```text
6
"Buku"
```

</details>

## Praktik terbimbing

Buka [data contoh](contoh.json) sebagai pembanding. Ubah stok pada `data-saya.json` ke nol, catat jenis dan output, lalu pulihkan. Bandingkan menggunakan string `"0"`.

## Latihan mandiri

Tulis [berkas JSON latihan](latihan.json) untuk stok Pensil. Simpan `product` yang bernilai string `"Pensil"`, `stock` yang bernilai angka `0`, dan `active` yang bernilai boolean `false`. Gunakan ketiga field tersebut saja. Prediksi jenis tiap nilai. Uji data dengan stok angka nol dan kemudian dengan teks `"0"`. Format JSON menerima keduanya. Tes stok memeriksa nilai sesuai kontrak. Pulihkan nilai angka sebelum mencatat hasil akhir.

```sh
node --test 05-javascript-lanjutan/02-json/uji.test.mjs
```

Simpan perubahan sebelum menguji lagi. Tes pada starter kosong diharapkan gagal.

## Debugging

Jalankan `node 05-javascript-lanjutan/02-json/debug.mjs`. Berkas debug membaca [JSON rusak](rusak.json). Baca posisi SyntaxError, tunjukkan pemisah yang tidak memenuhi tata bahasa. Buat salinan rusak di `data-saya.json`, jalankan pembaca milikmu, lalu perbaiki salinan sampai muncul 6. Jika gejalanya ENOENT, bedakan kegagalan mencari berkas dari kegagalan parser.

## Uji batas tata bahasa dan kontrak

Tulis lima input berikut sebagai teks di salinan latihan. Prediksi hasil parsing dan keputusan aturan inventaris secara terpisah.

| Isi berkas | Parser JSON | Aturan inventaris |
| --- | --- | --- |
| `{"stock":0}` | Membentuk object | Nilai stok valid untuk pembaca stok |
| `{"stock":"0"}` | Membentuk object dengan string | Tipe stok salah |
| `{"stock":0,}` | Gagal karena koma di akhir | Aturan belum dijalankan |
| `[]` | Membentuk array kosong | Bentuk record tidak terpenuhi |
| `null` | Menghasilkan nilai null | Bentuk record tidak terpenuhi |

Gunakan kasus berisi bilangan yang melampaui batas aman untuk memeriksa perbedaan format angka dan kemampuan representasi JavaScript. Simpan data yang harus mempertahankan digit persis sebagai string bila kontrak produsen dan konsumen menyepakatinya. Jangan menukar tipe secara diam-diam. Jelaskan penyesuaian validasi sepihak yang bisa merusak pemanggil lama.

## Bukti penguasaan

Buat revisi JSON kosong, salah tipe, dan tidak sah pada file percobaan. Jelaskan mana yang bisa diparse dan mana yang bisa dipakai inventaris. Catat output, penjelasan, tingkat bantuan, dan tes di [jurnal](../../30-progres-belajar/JURNAL.md).

**Penerapan** · API dan file konfigurasi perlu memeriksa bentuk nilai setelah parsing. Gunakan data latihan fiktif.

**Remedial** · Ulangi tabel telusur pada satu input dan ubah hanya satu bagian kode. Jika masih buntu, minta [petunjuk konseptual](../../30-progres-belajar/TUTOR.md).

**Langkah berikutnya** · [05.03 — Bedakan error parsing dan validasi](../03-penanganan-error/TEORI.md).

**Rujukan** · [R07](../../.internal/research/REFERENSI.md#r07), [R47](../../.internal/research/REFERENSI.md#r47), [R19](../../.internal/research/REFERENSI.md#r19).
