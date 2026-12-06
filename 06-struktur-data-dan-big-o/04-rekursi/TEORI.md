# 06.04 — Telusuri rekursi dan kasus dasar

**Tujuan** · Jelaskan bagaimana satu fungsi menyelesaikan masalah yang menyusut dan bagaimana hasil kembali ke pemanggil.

**Prasyarat** · [06.03 — Pertumbuhan waktu dan memori](../03-big-o/TEORI.md) dan [03.09 — Fungsi](../../03-javascript-dasar/09-fungsi/TEORI.md).

[Contoh](contoh.mjs) · [Latihan](latihan.mjs) · [Debugging](debug.mjs) · [Tes](uji.test.mjs)

## Pahami dan telusuri

Rekursi terjadi ketika fungsi memanggil dirinya sendiri, langsung atau melalui fungsi lain. Tentukan **kasus dasar**, yaitu input yang langsung dijawab. Lalu tentukan **langkah rekursif**, yaitu cara mengubah input agar mendekati kasus dasar. Pada contoh, jumlah bilangan 1 sampai `n` adalah nilai `n` ditambah hasil untuk `n - 1`. Kasus dasar `n === 0` mengembalikan 0.

Saat membaca `return count + sumThrough(count - 1)`, JavaScript mengevaluasi argumen `count - 1`, memanggil fungsi, dan menunggu hasil untuk menyelesaikan penjumlahan. Satu panggilan aktif menyimpan parameter dan posisi kembali pada call stack, tumpukan panggilan. Setelah panggilan paling dalam mengembalikan hasil, panggilan sebelumnya melanjutkan pekerjaannya. Pada fungsi ini, input `n` memerlukan `n + 1` panggilan, sehingga waktu dan tambahan ruang tumpukan tumbuh `Θ(n)`. Loop dapat mengerjakan jumlah yang sama dengan sejumlah tetap variabel tambahan.

| Panggilan | Nilai `count` | Saat masuk | Saat kembali |
| --- | --- | --- | --- |
| Pertama | 3 | Tunggu hasil untuk 2 | `3 + 3 = 6` |
| Kedua | 2 | Tunggu hasil untuk 1 | `2 + 1 = 3` |
| Ketiga | 1 | Tunggu hasil untuk 0 | `1 + 0 = 1` |
| Keempat | 0 | Kasus dasar | `0` |

Prediksi jumlah panggilan dan output untuk `sumThrough(4)` dan `sumThrough(0)`. Tulis arah turun dan arah kembali pada tabelmu.

```sh
node 06-struktur-data-dan-big-o/04-rekursi/contoh.mjs
```

Contoh mencetak `6`. Pada salinan contoh, pasang breakpoint di kasus dasar. Lihat parameter panggilan aktif di **Call Stack** sebelum melanjutkan eksekusi.

## Tutorial kecil — Bangun dari kasus dasar

Buat `percobaan-saya.mjs` di `06-struktur-data-dan-big-o/04-rekursi`. Jalankan `node 06-struktur-data-dan-big-o/04-rekursi/percobaan-saya.mjs` dari akar akademi setelah setiap penambahan.

Buat fungsi `countdownSum(n)` untuk bilangan bulat 0–20. Ketik kasus `n === 0` yang mengembalikan 0 dan uji dahulu. Tambahkan `return n + countdownSum(n - 1)`. Telusuri panggilan `3 → 2 → 1 → 0`, kemudian hasil kembali `0 → 1 → 3 → 6`. Uji 0, 1, dan 3.

Pada salinan yang membatasi jumlah panggilan menjadi lima, ubah langkah rekursif menjadi `n + 1`. Jelaskan mengapa kasus dasar sulit dicapai dari input positif. Untuk versi asli bandingkan dengan loop dan catat jumlah frame aktif yang diperlukan.

## Latihan mandiri

Sebuah alat melaporkan banyak langkah dari nilai awal sampai nol. Lengkapi `countDownSteps(start)` dengan rekursi. Input adalah bilangan bulat 0–50. Tiap langkah menurunkan angka satu kali sebesar 2. Berhenti ketika nilai mencapai nol atau kurang, dan kembalikan jumlah langkah. Dari 5 diperlukan tiga langkah, termasuk langkah terakhir dari 1 ke −1. Input 0 memberikan 0. Gunakan pemanggilan rekursif untuk melatih penelusuran tumpukan.

```sh
node --test 06-struktur-data-dan-big-o/04-rekursi/uji.test.mjs
```

## Debugging dan evaluasi

Jalankan `node 06-struktur-data-dan-big-o/04-rekursi/debug.mjs`. Program menampilkan `RangeError: Maximum call stack size exceeded`. Dalam salinan, tampilkan atau jejak tiga nilai pertama dengan debugger. Jelaskan mengapa input ganjil melompati nol. Perbaiki kasus dasar dan verifikasi input nol, satu, dan empat.

Selesai jika tes lulus, jejak menunjukkan hasil pada tiap pemanggilan, dan kamu dapat membedakan jumlah langkah dengan banyak panggilan. Untuk remedial, gambar kasus `start = 1` hingga nilai kembali ke pemanggil. Sebagai tantangan, buat versi loop terpisah dan bandingkan ruang tambahannya.

**Langkah berikutnya** · [06.05 — Telusuri pengurutan dengan penyisipan](../05-pengurutan/TEORI.md).

**Rujukan** · [R45](../../.internal/research/REFERENSI.md#r45), [R92](../../.internal/research/REFERENSI.md#r92).
