# 06.14 — Gunakan dynamic programming saat submasalah berulang

**Tujuan** · Tetapkan arti tiap sel tabel, nilai awal, dan aturan perpindahan untuk membandingkan beberapa pilihan.

**Prasyarat** · [06.13 — Greedy](../13-greedy/TEORI.md) dan [06.04 — Rekursi](../04-rekursi/TEORI.md).

[Contoh](contoh.mjs) · [Latihan](latihan.mjs) · [Debugging](debug.mjs) · [Tes](uji.test.mjs)

## Pahami dan telusuri

Dynamic programming memakai kembali jawaban submasalah. Pada contoh, kita mencari jumlah keping minimum untuk nilai 6 dengan keping 1, 3, dan 4. Memilih keping terbesar dahulu menghasilkan 4, 1, 1. Dua keping 3 lebih baik. Untuk tiap jumlah `amount`, coba semua jenis keping yang muat. Jika keping terakhir bernilai `coin`, solusi sebelumnya sudah tersimpan di `best[amount - coin]`. Ambil hasil terkecil dari semua pilihan yang menghasilkan jumlah itu.

Isi tabel dari jumlah kecil ke besar supaya sel yang dibutuhkan sudah dihitung. Pendekatan ini disebut *tabulation*. Cara lain memakai pemanggilan rekursif dengan cache hasil, disebut *memoization*. `Infinity` menyatakan belum ada cara mencapai suatu jumlah. `Math.min(first, second)` memilih nilai lebih kecil. `.fill(Infinity)` mengisi setiap sel awal dengan angka khusus yang sama. Sel `best[0] = 0` memiliki arti bahwa jumlah nol dapat dicapai dengan nol keping.

| Jumlah | Pilihan keping terakhir | Nilai `best` |
| --- | --- | --- |
| 0 | — | 0 |
| 1 | 1 | 1 |
| 2 | 1 | 2 |
| 3 | 1 atau 3 | 1 |
| 4 | 1, 3, atau 4 | 1 |
| 5 | 1, 3, atau 4 | 2 |
| 6 | 1, 3, atau 4 | 2 |

Prediksi tabel bila pilihan keping hanya 3 dan 4. Tunjukkan sel yang tetap tidak dapat dicapai. Untuk target `T` dan `m` jenis keping, contoh memeriksa hingga `T * m` pilihan dan menyimpan `T + 1` sel.

```sh
node 06-struktur-data-dan-big-o/14-dynamic-programming/contoh.mjs
```

Contoh mencetak `2`. Pada salinan, bandingkan hasil saat target 0, 4, dan 6. Label setiap sel sebelum menjalankan.

## Tutorial kecil — Isi tabel dari jumlah yang lebih kecil

Buat `percobaan-saya.mjs` di `06-struktur-data-dan-big-o/14-dynamic-programming`. Jalankan `node 06-struktur-data-dan-big-o/14-dynamic-programming/percobaan-saya.mjs` dari akar akademi setelah setiap penambahan.

Dengan keping `[1,3,4]`, buat sel 0 sampai 6. Tetapkan awal `Infinity` dan `best[0] = 0`. Isi sel 1 dulu. Pada setiap sel berikutnya, periksa semua keping yang sesuai. Ambil biaya satu ditambah hasil terbaik yang menuju sisa.

Telusuri sel 4 dan 6. Untuk 6, dua keping 3 cukup, sedangkan pilihan terbesar dahulu memberi `4+1+1`. Uji target nol dan target ganjil dengan keping `[2,4]`. Jelaskan perbedaan `Infinity` untuk gagal dan `0` untuk jumlah yang sudah tercapai.

## Eksperimen — Rancang state yang cukup untuk menghitung

Tulis arti satu sel sebelum mengisi, misalnya `best[amount]` adalah jumlah keping minimal untuk membentuk jumlah itu. Dengan keping 3 dan 4, uji 0, 2, 6, dan 7. Mulai dari 0. Nilai 2 tidak dapat dibentuk, 6 dan 7 masing-masing memakai dua keping. Tentukan cara API membawa hasil tak terjangkau.

Jika ada `n` jumlah target dan `k` pilihan keping, menghitung satu sel memeriksa maksimal `k` pilihan. Tabel memerlukan ruang linear terhadap jumlah target. Buat Mini Project versi yang juga mengembalikan daftar keping. Simpan keputusan yang digunakan pada tiap sel, cek jumlah akhirnya, dan jelaskan biaya ruang tambahan serta cara memecahkan pilihan seri.

## Latihan mandiri

Lengkapi `countPaths(steps)`. Seorang operator bergerak dari posisi 0 ke posisi steps dengan lompatan panjang 1 atau 2. Input integer 0–40. Kembalikan banyak urutan lompatan yang mencapai posisi tersebut tepat. Untuk posisi 0, satu urutan kosong sah. Untuk posisi 3 terdapat tiga urutan, yaitu 1–1–1, 1–2, dan 2–1. Buat tabel dari posisi kecil ke besar. Pisahkan pilihan menurut panjang **lompatan terakhir**.

```sh
node --test 06-struktur-data-dan-big-o/14-dynamic-programming/uji.test.mjs
```

## Debugging dan evaluasi

Jalankan `node 06-struktur-data-dan-big-o/14-dynamic-programming/debug.mjs`. Jumlah 5 dilaporkan dapat dicapai tanpa keping. Cari nilai awal yang menyebabkan angka 0 dianggap sebagai solusi sah. Perbaiki salinan dan periksa pula jumlah 6. Selesai jika tes lulus, kamu bisa menyebut arti kasus dasar, dan tiap baris tabelmu bergantung pada baris yang sudah diketahui. Untuk remedial, daftar urutan untuk 0 hingga 3 dan kelompokkan menurut lompatan terakhir.

**Langkah berikutnya** · [Final Project — Atur pengiriman](../15-final-project.md).

**Rujukan** · [R10](../../.internal/research/REFERENSI.md#r10), [R92](../../.internal/research/REFERENSI.md#r92).
