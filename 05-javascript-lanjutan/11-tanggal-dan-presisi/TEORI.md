# 05.11 — Hitung waktu dengan satuan dan zona yang jelas

**Tujuan** · Bedakan timestamp milidetik, tanggal lokal, dan durasi tetap dalam UTC.

**Prasyarat** · [05.10 — Minta hasil bertahap dari generator](../10-iterator-dan-generator/TEORI.md). Contoh memakai `new` dari [05.09](../09-class-dan-prototipe/TEORI.md).

[Contoh](contoh.mjs) · [Latihan](latihan.mjs) · [Debugging](debug.mjs) · [Tes](uji.test.mjs)

## Pahami cara kerjanya

JavaScript Date merepresentasikan sebuah titik waktu sebagai milidetik relatif terhadap epoch. Bentuk `2026-12-03T00:00:00.000Z` memuat waktu dan tanda Z untuk UTC. `Date.parse` mengubah string tanggal yang didukung menjadi angka. `toISOString()` memberikan representasi UTC. Tanggal kalender lokal dan durasi tetap berbeda: lewat satu hari kalender pada zona tertentu dapat dipengaruhi perubahan offset. Dalam latihan gunakan satu hari tetap 24 × 60 × 60 × 1000 milidetik dan input UTC.

JavaScript number memakai bilangan titik mengambang dengan batas presisi. Gunakan satuan bulat untuk stok, rupiah, dan durasi bila kontrak mengizinkan. Perhatikan batas bilangan bulat aman ketika nilai bisa sangat besar. Untuk contoh tanggal dan batas hari di sini, operasi milidetik tetap berada dalam rentang yang sesuai.

## Tutorial kecil — Uji perpindahan tanggal dalam UTC

Buat `durasi-saya.mjs` di `05-javascript-lanjutan/11-tanggal-dan-presisi`. Simpan dan jalankan `node 05-javascript-lanjutan/11-tanggal-dan-presisi/durasi-saya.mjs` dari akar akademi setiap kali menguji satu perubahan.

Tetapkan satu awal dekat pergantian tahun. Tulis parsing dan cetak jenis timestamp dahulu. Tambah satu hari tetap, lalu format hasilnya.

```js
const start = Date.parse("2026-12-31T12:00:00.000Z");
console.log(typeof start);
const day = 24 * 60 * 60 * 1000;
console.log(new Date(start + day).toISOString());
```

Keluaran `number` lalu `2027-01-01T12:00:00.000Z`. Faktor 1000 mengubah detik ke milidetik. Hilangkan satu nol pada faktor itu dalam salinan dan catat hasil waktu. Verifikasi dengan tanggal awal tanpa penambahan dan dengan 2 hari. Uji juga `2000-02-28` menggunakan format lengkap UTC untuk membedakan tahun kabisat. Jelaskan mengapa aturan “24 jam” berbeda dari “besok pada jam lokal” jika zona berubah offset.

## Baca kode, telusuri, dan prediksi

| Langkah | Nilai |
| --- | --- |
| Parse teks input | Milidetik UTC |
| Hitung 1 hari tetap | 86.400.000 milidetik |
| Tambahkan ke timestamp | Awal hari berikutnya di UTC |
| Format dengan ISO | Teks waktu dengan akhiran Z |

Prediksi hasil bila jumlah hari nol dan bila tanggal awal 31 Desember. Tulis prediksimu sebelum membuka hasil. Jalankan dari terminal pada akar repositori.

```sh
node 05-javascript-lanjutan/11-tanggal-dan-presisi/contoh.mjs
```

<details>
<summary>Periksa hasil contoh</summary>

```text
2026-12-04T00:00:00.000Z
```

</details>

## Praktik terbimbing

Coba tanggal 28 Februari pada tahun kabisat dan nonkabisat. Jelaskan hasil melalui tanggal ISO yang dipakai, bukan tampilan jam lokal.

## Latihan mandiri

Tulis `addUtcDays(start, days)`. Input start berupa string ISO UTC yang sah dari tahun 2000–2099, dan days integer 0–365. Tambahkan hari tetap dan kembalikan hasil ISO. Jangan memakai zona lokal.

```sh
node --test 05-javascript-lanjutan/11-tanggal-dan-presisi/uji.test.mjs
```

Starter yang belum dikerjakan menghasilkan kegagalan. Simpan jawaban, baca perbedaan hasil, lalu ulangi tes.

## Praktikum — Nyatakan kebijakan waktu sebelum menghitung

Mulai dari `2024-02-28T23:30:00.000Z` dan tambah satu hari UTC. Harapannya `2024-02-29T23:30:00.000Z`. Uji pergantian tahun dan nol hari. Pada salinan, tampilkan satu timestamp UTC di dua zona. Satu saat dapat mempunyai tanggal tampilan berbeda.

Latihan menghitung durasi tetap. Agenda “jam yang sama besok di kota pengguna” memerlukan kalender dan zona bernama. Perpindahan offset dapat mengubah durasinya. Pada tugas mandiri, tulis dua kontrak tersebut beserta data pembeda. Ulangi tes UTC dengan `TZ=UTC` dan `TZ=Asia/Jakarta` untuk memeriksa ketergantungan pada zona proses.

## Debugging

Jalankan `node 05-javascript-lanjutan/11-tanggal-dan-presisi/debug.mjs` dan catat hasil awal. Bug menambah 24 alih-alih satuan milidetik satu hari. Buktikan perubahan di tiga digit terakhir dan perbaiki faktor satuan.

## Evaluasi dan penerapan

Buat tes untuk batas tahun, nol hari dan pergantian bulan. Jelaskan perubahan kontrak yang diperlukan bila jadwal adalah pukul 9 waktu Jakarta setiap hari.

**Penerapan** · Retensi data dan catatan deployment sering memakai timestamp UTC, sedangkan jadwal manusia butuh kesepakatan zona waktu.

Catat prediksi, hasil tes dan penjelasan di [jurnal](../../30-progres-belajar/JURNAL.md). Gunakan [petunjuk bertingkat](../../30-progres-belajar/TUTOR.md) bila perlu.

**Remedial** · Tulis satuan setiap faktor dalam perhitungan satu hari dan cocokkan dengan satuan hasil `Date.parse`.

**Langkah berikutnya** · [05.12 — Periksa respons Fetch sebelum menggunakan data](../12-fetch-dan-validasi/TEORI.md).

**Rujukan** · [R11](../../.internal/research/REFERENSI.md#r11), [R88](../../.internal/research/REFERENSI.md#r88), [R19](../../.internal/research/REFERENSI.md#r19).
