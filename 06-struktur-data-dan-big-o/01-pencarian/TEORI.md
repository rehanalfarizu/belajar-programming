# 06.01 — Bandingkan cara mencari data

**Tujuan** · Lacak pencarian linear dan biner serta jelaskan kontrak input dan keadaan saat gagal menemukan target.

**Prasyarat** · [Evaluasi JavaScript lanjutan](../../05-javascript-lanjutan/EVALUASI.md) dan [04.03 — Uji asumsi dengan contoh penyangkal](../../04-logika-dan-problem-solving/03-uji-asumsi-dan-invarian/TEORI.md).

[Contoh](contoh.mjs) · [Kode awal](latihan.mjs) · [Tes](uji.test.mjs) · [Berkas debugging](debug.mjs)

## Pahami cara kerjanya

Pencarian linear melihat elemen satu per satu dari awal. Pencarian biner memilih elemen tengah lalu membuang separuh rentang. Cara biner membutuhkan urutan yang sudah diketahui. Dalam contoh, nilai naik dan unik, jadi bila tengah lebih kecil daripada target, semua nilai di sebelah kirinya juga terlalu kecil. Indeks kiri dan kanan membentuk interval inklusif, yaitu kedua batas masih diperiksa.

Bayangkan mencari nama di daftar yang disusun menurut abjad. Kamu boleh melewati separuh daftar setelah membandingkan nama di tengah. Mengurutkan daftar untuk satu kali pencarian memerlukan pekerjaan tambahan, dan bisa mengubah makna indeks. Pada data yang belum diurutkan, pencarian linear cocok. Program contoh mengembalikan objek berisi indeks dan jumlah elemen yang diperiksa. `Math.floor` membulatkan ke bawah, agar indeks tengah selalu bulat. Blok `if (import.meta.main)` menjalankan demo saat file dipanggil langsung. Sesi pengukuran berikutnya mengimpor fungsi tanpa menjalankan demo.

## Tutorial kecil — Jaga sisa rentang pencarian

Buat `percobaan-saya.mjs` di `06-struktur-data-dan-big-o/01-pencarian`. Jalankan `node 06-struktur-data-dan-big-o/01-pencarian/percobaan-saya.mjs` dari akar akademi setiap kali memeriksa satu perubahan.

Mulai dengan daftar terurut `[2, 5, 9, 12]`. Ketik fungsi linear dengan satu loop. Saat `items[index] === target`, kembalikan indeks. Tambahkan hasil `-1` setelah loop. Uji target 9 dan 8 sebelum mengganti strateginya.

Buat versi kedua dengan `left = 0` dan `right = items.length - 1`. Ambil titik tengah `Math.floor((left + right) / 2)`. Untuk target 9, catat indeks 1 lalu 2. Untuk target 8, catat perubahan batas hingga `left > right`. Tambahkan hanya satu aturan pengecilan rentang setiap kali. Uji `[]`, `[9]`, dan `[9, 2, 5]`. Yang terakhir melanggar prasyarat urutan biner. Tunjukkan perbedaan “tidak ditemukan” dan “input melanggar kontrak”.

## Baca kode dan prediksi

| Iterasi biner | `left` | `right` | `mid` | Nilai | Keputusan untuk 16 |
| --- | --- | --- | --- | --- | --- |
| 1 | 0 | 6 | 3 | 8 | Geser kiri ke 4 |
| 2 | 4 | 6 | 5 | 16 | Ketemu, kembalikan indeks 5 |

Untuk target `3` yang absen, isilah jejak sampai rentang kosong. Bandingkan dengan linear. Catat prediksimu sebelum menjalankan contoh dari terminal pada akar repositori.

```sh
node 06-struktur-data-dan-big-o/01-pencarian/contoh.mjs
```

Bandingkan dengan hasil contoh setelah mencatat prediksi.

<details>
<summary>Lihat output contoh</summary>

```text
5 6
5 2
```

</details>

## Praktik terbimbing

Ubah target contoh menjadi nilai terkecil, terbesar, dan absen. Bandingkan jumlah elemen yang diperiksa. Pulihkan target awal dan jelaskan kasus terbaik kedua cara.

## Latihan mandiri

Buat `findSortedIndex(items, target)` dengan pencarian biner untuk array number unik terurut menaik. Kembalikan indeks target atau `-1` jika tidak ada. Dukung array kosong. Batas kiri dan kanan harus bergerak setelah gagal cocok. Jangan urutkan atau ubah input. Jalankan `node 06-struktur-data-dan-big-o/01-pencarian/latihan.mjs`, lalu tes di bawah.

```sh
node --test 06-struktur-data-dan-big-o/01-pencarian/uji.test.mjs
```

Tes memeriksa hasil latihan. Pada starter, kegagalan adalah tanda pekerjaan belum selesai. Simpan perubahan sebelum menjalankan tes lagi.

## Debugging

Jalankan `node 06-struktur-data-dan-big-o/01-pencarian/debug.mjs` untuk mengamati gejala awal. Program hanya menguji satu elemen dan keliru saat target ada di sisi kanan. Verifikasi interval sebelum dan sesudah perbandingan. Perbaiki batas dan uji target terakhir serta target yang hilang.

## Periksa pemahaman

**Tantangan** · Untuk array dengan nilai duplikat, tambahkan kontrak mengembalikan posisi paling kiri. Kapan kamu harus tetap mencari sesudah menemukan kecocokan?

**Refleksi** · Bagaimana perubahan keputusan jika data berubah setiap menit dan pencarian hanya terjadi sesekali?

**Selesai jika** · Prediksimu punya alasan, latihan memenuhi kriteria dan lulus tes, serta kamu bisa menjelaskan gejala dan sebab bug. Catat bukti di [jurnal](../../30-progres-belajar/JURNAL.md).

**Remedial** · Gambar kotak untuk setiap indeks. Coret bagian yang sudah tidak mungkin menyimpan target, lalu tentukan batas baru. Gunakan [petunjuk bertahap](../../30-progres-belajar/TUTOR.md) jika masih buntu.

**Langkah berikutnya** · [06.02 — Pilih struktur data menurut operasinya](../02-map-dan-set/TEORI.md).

**Rujukan** · [R10](../../.internal/research/REFERENSI.md#r10), [R17](../../.internal/research/REFERENSI.md#r17).
