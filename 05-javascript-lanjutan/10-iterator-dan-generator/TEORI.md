# 05.10 — Minta hasil bertahap dari generator

**Tujuan** · Bedakan item yang diproduksi dan tanda bahwa iterator sudah selesai.

**Prasyarat** · [05.09 — Lacak properti instance dan metode class](../09-class-dan-prototipe/TEORI.md) dan [05.07 — Bandingkan loop dengan filter dan map](../07-pilih-dan-petakan/TEORI.md).

[Contoh](contoh.mjs) · [Latihan](latihan.mjs) · [Debugging](debug.mjs) · [Tes](uji.test.mjs)

## Pahami cara kerjanya

Iterator memberi hasil melalui `next()`. Setiap hasil memiliki `value` dan `done`. Bila done false, value adalah elemen yang diproduksi. Pada saat done true, rangkaian elemen sudah berakhir. Iterable menyediakan iterator yang dapat dikonsumsi oleh `for...of`. Array sudah bersifat iterable. Generator adalah bentuk praktis untuk mendefinisikan iterator sendiri.

`function*` membuat fungsi generator. Memanggilnya menghasilkan object generator. Badan fungsi baru mulai dieksekusi ketika hasil pertama diminta. `yield` mengeluarkan satu nilai dan menangguhkan fungsi sampai ada permintaan berikutnya. Ini dapat menghindari membuat seluruh array hasil sebelum diperlukan. Jika program menggunakan spread untuk mengambil semuanya, output akhirnya tetap ditampung menjadi array.

## Tutorial kecil — Minta satu nilai per panggilan

Buat `urut-saya.mjs` di `05-javascript-lanjutan/10-iterator-dan-generator`. Simpan dan jalankan `node 05-javascript-lanjutan/10-iterator-dan-generator/urut-saya.mjs` dari akar akademi setiap kali menguji satu perubahan.

Buat generator untuk menghasilkan dua kode. Jalankan versi yang hanya membuat generator. Tambahkan satu panggilan `next` setiap kali untuk mengikuti kapan badan berjalan.

```js
function* codes() {
  yield "A";
  yield "B";
}

const iterator = codes();
console.log(iterator.next().value);
console.log(iterator.next().value);
console.log(iterator.next().done);
```

Keluaran `A`, `B`, dan `true`. Bintang menandai fungsi generator. `yield` memberi satu hasil sambil menyimpan posisi. Tambahkan cetakan teks di antara kedua `yield` dan prediksi kapan teks itu muncul. Ulangi dengan generator kosong. Bandingkan dengan `[...codes()]` dan jelaskan kenapa spread menghabiskan seluruh iterator pada operasi itu.

## Baca kode, telusuri, dan prediksi

| Permintaan `next` | Posisi pengulangan | `value` | `done` |
| --- | --- | --- | --- |
| Pertama | item 1 | 2 | false |
| Kedua | item 2 | 4 | false |
| Ketiga | loop berakhir | undefined | true |

Prediksi hasil permintaan berikut setelah iterator selesai. Apa yang terjadi jika input array kosong? Tulis prediksimu sebelum membuka hasil. Jalankan dari terminal pada akar repositori.

```sh
node 05-javascript-lanjutan/10-iterator-dan-generator/contoh.mjs
```

<details>
<summary>Periksa hasil contoh</summary>

```text
2
4
true
```

</details>

## Praktik terbimbing

Tambahkan satu nilai pada input di salinan contoh lalu panggil next hanya dua kali. Cocokkan kapan item ketiga dievaluasi.

## Latihan mandiri

Lengkapi `positiveValues(values)` sebagai generator. Input array padat number finite. Hasilkan hanya nilai lebih besar dari nol sesuai urutan input. Pertahankan duplikat. Berhenti saat input habis dan jangan mengubah array.

```sh
node --test 05-javascript-lanjutan/10-iterator-dan-generator/uji.test.mjs
```

Starter yang belum dikerjakan menghasilkan kegagalan. Simpan jawaban, baca perbedaan hasil, lalu ulangi tes.

## Praktikum — Baca satu hasil, berhenti, lalu mulai lagi

Gunakan `[-1, 2, 2, 0, 5]`. Prediksi `value` dan `done` untuk empat panggilan `next()`. Tiga hasil pertama adalah 2, 2, dan 5. Panggilan keempat menandai selesai. Iterator yang baru dimulai kembali dari 2, sedangkan iterator lama tetap selesai.

Pada variasi mandiri, buat pengguna generator yang hanya meminta dua hasil. Ukur berapa input yang diperiksa. Bandingkan dengan versi yang membentuk seluruh array dahulu. Jelaskan biaya ruang keduanya untuk dataset yang sama dan kapan array berguna untuk pengulangan.

## Debugging

Jalankan `node 05-javascript-lanjutan/10-iterator-dan-generator/debug.mjs` dan catat hasil awal. Bug memakai return di tengah loop. Bacalah beda status done pada permintaan pertama. Perbaiki agar setiap elemen positif dapat diminta lagi.

## Evaluasi dan penerapan

Perlihatkan satu pemanggilan next lengkap dan satu daftar kosong. Bandingkan dengan array filter untuk satu kali baca dan bila hanya perlu tiga item pertama.

**Penerapan** · Pemrosesan batch dapat menggunakan iterator ketika sumber menyajikan data bertahap. Ukur memori saat memproses data besar.

Catat prediksi, hasil tes dan penjelasan di [jurnal](../../30-progres-belajar/JURNAL.md). Gunakan [petunjuk bertingkat](../../30-progres-belajar/TUTOR.md) bila perlu.

**Remedial** · Lacak generator satu elemen. Isi pasangan `value` dan `done` untuk dua pemanggilan berturutan.

**Langkah berikutnya** · [05.11 — Hitung waktu dengan satuan dan zona yang jelas](../11-tanggal-dan-presisi/TEORI.md).

**Rujukan** · [R17](../../.internal/research/REFERENSI.md#r17), [R87](../../.internal/research/REFERENSI.md#r87), [R19](../../.internal/research/REFERENSI.md#r19).
