# 05.01 — Pisahkan tanggung jawab saat dibutuhkan

**Tujuan** · Gunakan import dan export, uji aturan domain secara terpisah, dan jelaskan biaya pemisahan.

**Prasyarat** · [Evaluasi problem solving](../../04-logika-dan-problem-solving/05-final-project.md).

**Buka pertama** · [01 — Bentuk batas aturan dan tampilan](01-bangun-modul.md). Lanjutkan dengan [02 — Format modul](02-format-modul.md), [03 — Paket lokal](03-paket-lokal.md), dan [04 — Tes modul](04-tes-modul.md). Setelah mencoba, gunakan contoh, diagnosis dan latihan sesi ini untuk mengecek pemahaman.

[Contoh](contoh.mjs) · [Aturan](stok.mjs) · [Kode awal](latihan.mjs) · [Tes](uji.test.mjs) · [Berkas debugging](debug.mjs). Edit latihan dan salinan percobaan.

## Pahami cara kerjanya

Pada ESM, satu berkas dapat menyatakan bagian yang bisa diakses berkas lain dengan `export`. `import` memakai nilai yang diekspor. Pada contoh, modul domain menghitung apakah stok berada di bawah batas. Modul contoh memutuskan apa yang dicetak. Mereka punya tanggung jawab berbeda.

Pada `import { isLowStock } from './stok.mjs';`, kurung kurawal memilih ekspor bernama. Bentuknya berada pada statement import. Tanda `./` menunjuk folder yang sama dengan modul yang mengimpor. Pada kode ESM di Node, nama file relatif ditulis bersama ekstensi yang sesuai. Cohesion atau kohesi tinggi berarti isi satu modul berkaitan erat. Coupling atau keterikatan menunjukkan seberapa bergantung dua bagian. Ketergantungan mengarah dari pemanggil ke aturan, sehingga aturan tidak perlu tahu cara dipanggil.

Mulai dari satu berkas selama alur masih pendek. Pemisahan ini layak saat aturan akan diuji atau dipakai dari dua alur. Biayanya adalah file tambahan dan kontrak antarmodul. KISS berarti pilih bentuk sederhana yang memenuhi kebutuhan. YAGNI berarti tambah kemampuan saat kebutuhannya ada. DRY membantu menghindari duplikasi aturan bisnis. SOLID adalah sekumpulan prinsip desain yang dipelajari lebih dalam saat perubahan bergantung pada batas modul. Pisahkan karena perubahan nyata atau pengujian yang dibutuhkan, lalu dokumentasikan trade-off yang penting.

## Tutorial kecil — Bedakan evaluasi modul dari pemanggilan fungsi

Pada folder sesi, buat `aturan-modul-saya.mjs` dengan satu log di tingkat teratas dan satu fungsi yang diekspor. Di `pakai-modul-saya.mjs`, impor fungsi itu dengan `import { status } from './aturan-modul-saya.mjs'`, cetak `Pemanggil mulai`, lalu panggil fungsi dua kali. Tulis keluaran yang diprediksi sebelum mencoba. Pada percobaan statis tanpa siklus, dependensi dievaluasi sebelum badan modul pengimpor. Log tingkat teratas muncul sebelum `Pemanggil mulai`. Log dari badan fungsi hanya muncul ketika fungsi dipanggil.

Simpan keduanya dan jalankan `node 05-javascript-lanjutan/01-batas-modul/pakai-modul-saya.mjs`. Hilangkan dua pemanggilan pada salinan dan ulangi. Jika log dependensi tetap muncul, itu efek saat import. Pindahkan efek pembacaan, pencetakan, atau penulisan ke fungsi yang sengaja dipanggil, agar tes dapat mengimpor aturan tanpa mengubah lingkungan. Pada latihan mandiri, buat dua pemanggil yang membutuhkan aturan sama dengan tampilan berbeda.

## Baca kode dan prediksi

| Langkah | Lokasi | Nilai | Efek |
| --- | --- | --- | --- |
| 1 | Modul aturan | Fungsi tersedia melalui export | Siap dipakai |
| 2 | Contoh | Stok 3 dan batas 4 | Panggilan ke aturan |
| 3 | Modul aturan | `3 < 4` | Mengembalikan true |
| 4 | Contoh | true | Cetak true |

Cari nama file yang disebut `import`. Prediksi hasil untuk stok empat dan lima dengan batas empat. Catat prediksimu sebelum menjalankan contoh dari terminal pada akar repositori.

```sh
node 05-javascript-lanjutan/01-batas-modul/contoh.mjs
```

Bandingkan dengan hasil contoh setelah mencatat prediksi.

<details>
<summary>Lihat output contoh</summary>

```text
true
false
```

</details>

## Praktik terbimbing

Buka [aturan contoh](stok.mjs). Tandai batas ketika aturan menerima data dan mengembalikan keputusan. Ubah sementara teks tampilan di berkas percobaanmu. Verifikasi modul aturan tidak perlu ikut diedit untuk perubahan tampilan. Pulihkan data awal.

## Latihan mandiri

Implementasikan `needsRestock(stock, minimum)`. Fungsi mengembalikan boolean, true jika stok di bawah batas. Kedua nilai integer nonnegatif, dan stok tepat batas dianggap cukup. Jangan mencetak di fungsi. Bayangkan fungsi ini dipakai oleh CLI dan tampilan web sehingga tidak bergantung pada dua pemanggil itu. Jalankan tes di bawah untuk memanggil fungsi. Kamu dapat menjalankan berkas latihan langsung untuk memeriksa sintaks deklarasinya. Deklarasi sendiri belum memberikan keluaran.

```sh
node --test 05-javascript-lanjutan/01-batas-modul/uji.test.mjs
```

Tes memeriksa hasil latihan. Pada starter, kegagalan adalah tanda pekerjaan belum selesai. Simpan perubahan sebelum menjalankan tes lagi.

## Debugging

Jalankan `node 05-javascript-lanjutan/01-batas-modul/debug.mjs` untuk mengamati gejala awal. Berkas debugging mengimpor nama yang tidak diekspor. Temukan nama asal yang benar dan cocokkan di kedua file. Sesudah bisa berjalan, verifikasi batas stok. Bila muncul `ERR_MODULE_NOT_FOUND`, periksa `./` dan ekstensi.

## Periksa pemahaman

**Tantangan** · Jelaskan kapan menambah modul penyimpanan layak dan kapan satu berkas untuk seluruh program masih dapat dipelihara.

**Refleksi** · Apa biaya jika setiap fungsi satu baris selalu dipindah ke berkasnya sendiri?

**Selesai jika** · Prediksimu punya alasan, latihan memenuhi kriteria dan lulus tes, serta kamu bisa menjelaskan gejala dan sebab bug. Catat bukti di [jurnal](../../30-progres-belajar/JURNAL.md).

**Remedial** · Gambar panah file contoh → file aturan. Catat nama yang tersedia di sisi luar dan nilai yang lewat. Gunakan [petunjuk bertahap](../../30-progres-belajar/TUTOR.md) jika masih buntu.

**Langkah berikutnya** · [05.02 — Baca JSON sebagai data](../02-json/TEORI.md).

Gunakan konsep ini kembali pada [Proyek F](../../16-software-engineering/proyek-refactoring/README.md) saat masuk rekayasa perangkat lunak.

**Rujukan** · [R07](../../.internal/research/REFERENSI.md#r07), [R19](../../.internal/research/REFERENSI.md#r19).

**Rujukan tambahan** · [Format paket Node.js 24.11.1](https://nodejs.org/download/release/v24.11.1/docs/api/packages.html), [manifest npm v11](https://docs.npmjs.com/cli/v11/configuring-npm/package-json/), [runner tes Node.js 24.11.1](https://nodejs.org/download/release/v24.11.1/docs/api/test.html).
