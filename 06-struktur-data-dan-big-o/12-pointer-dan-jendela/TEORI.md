# 06.12 — Batasi pekerjaan dengan two pointers dan sliding window

**Tujuan** · Jelaskan mengapa dua indeks dapat bergerak tanpa kembali dan cara memperbarui hasil pada rentang yang bergeser.

**Prasyarat** · [06.11 — Graph](../11-graph/TEORI.md), [06.03 — Pertumbuhan biaya](../03-big-o/TEORI.md) dan [06.05 — Pengurutan](../05-pengurutan/TEORI.md).

[Contoh](contoh.mjs) · [Latihan](latihan.mjs) · [Debugging](debug.mjs) · [Tes](uji.test.mjs)

## Pahami dan telusuri

Pada two pointers, dua posisi membantu mempersempit data yang diperiksa. Untuk mencari pasangan dengan jumlah tertentu pada daftar yang sudah urut, mulai dari indeks kiri dan kanan. Jika jumlah terlalu kecil, nilai kiri tidak bisa membentuk jumlah target dengan indeks yang tersisa. Geser kiri satu langkah. Jika terlalu besar, geser kanan. Kondisi `left < right` memastikan dua posisi berbeda. Tiap langkah menyempitkan rentang sehingga biaya pencarian tumbuh `O(n)`. Untuk data acak, argumen tentang posisi tidak berlaku hingga data disusun.

Sliding window mempertahankan sebuah rentang bersebelahan dan hasil antara untuk rentang itu. Pada jendela ukuran dua, jumlah baru adalah jumlah lama dikurangi nilai yang keluar dan ditambah nilai yang masuk. Tanda `-= ` memperbarui variabel dengan hasil pengurangan. Jika dibutuhkan jumlah terbesar, simpan maksimum terpisah dari jumlah jendela saat ini. Jendela berukuran `k` membutuhkan pekerjaan awal `Θ(k)`, kemudian `Θ(1)` untuk tiap pergeseran. Total waktu linear selama `1 <= k <= n`.

| Pola | Data dan target | Nilai saat ini | Langkah |
| --- | --- | --- | --- |
| Two pointers | `[1,2,4,7]`, jumlah 6 | `1 + 7 = 8` | Geser kanan |
| Two pointers | Indeks 0 dan 2 | `1 + 4 = 5` | Geser kiri |
| Two pointers | Indeks 1 dan 2 | `2 + 4 = 6` | Ketemu |
| Jendela | `[1,2,4,7]`, ukuran 2 | `1 + 2 = 3` | Catat jumlah awal |
| Jendela | Keluar 1, masuk 4 | `3 - 1 + 4 = 6` | Perbarui |
| Jendela | Keluar 2, masuk 7 | `6 - 2 + 7 = 11` | Perbarui |

Prediksi hasil target 14 pada contoh pertama bila hanya ada satu nilai 7. Prediksi jumlah jendela ukuran dua pada data `[4, -5, -1]`.

```sh
node 06-struktur-data-dan-big-o/12-pointer-dan-jendela/contoh.mjs
```

Contoh mencetak `Pasangan: 1 2` diikuti `Jumlah jendela: 3`, `6`, dan `11` dengan label yang sama. Pada salinan, coba daftar kosong untuk pasangan dan hitung hasil jika seluruh array menjadi satu jendela.

## Tutorial kecil — Perbarui bukti saat indeks bergerak

Buat `percobaan-saya.mjs` di `06-struktur-data-dan-big-o/12-pointer-dan-jendela`. Jalankan `node 06-struktur-data-dan-big-o/12-pointer-dan-jendela/percobaan-saya.mjs` dari akar akademi setelah setiap penambahan.

Pada `[1,2,4,7]` dengan target 6, jumlah ujung pertama 8. Karena array terurut, geser kanan. Jumlah 5 kemudian menggerakkan kiri. Ketik satu aturan setiap kali dan uji target yang tidak memiliki pasangan.

Untuk jendela dua elemen, mulai dari `1+2`. Tambahkan nilai yang masuk dan kurangi nilai yang keluar. Jejak jumlahnya `3`, `6`, `11`. Pada salinan, hilangkan pengurangan dan tandai titik menyimpang. Coba jendela sepanjang daftar dan daftar yang lebih pendek dari jendela.

## Eksperimen — Cari alasan langkah yang aman

Pada daftar urut `[1, 2, 4, 7]`, target 6. Tulis pasangan pertama serta alasan indeks kanan boleh digeser. Lalu coba dataset tidak urut `[4, 1, 7, 2]` dan cek asumsi yang rusak. Jika harus mengembalikan indeks awal, simpan posisi asli saat mengurutkan salinan. Ukur biaya pengurutan serta pencarian bersama.

Untuk jendela ukuran tetap, uji input dengan seluruh nilai negatif. Maksimum harus berasal dari jendela nyata, sehingga inisialisasi 0 bisa menghasilkan jawaban yang tidak pernah muncul. Bandingkan dengan menjumlah ulang tiap jendela dan catat jumlah operasi saat ukuran jendela bertambah.

## Latihan mandiri

Lengkapi `maxWindowTotal(values, size)`. Values adalah array padat, hingga 100 integer dengan nilai absolut maksimal satu juta. Size integer dari 0–100. Kembalikan jumlah terbesar dari jendela berukuran size yang bersebelahan. Kembalikan `null` bila size nol atau lebih panjang daripada values. Gunakan jumlah yang diperbarui saat jendela bergeser. Pertahankan input dan dukung semua nilai negatif.

```sh
node --test 06-struktur-data-dan-big-o/12-pointer-dan-jendela/uji.test.mjs
```

## Debugging dan evaluasi

Jalankan `node 06-struktur-data-dan-big-o/12-pointer-dan-jendela/debug.mjs`. Untuk jendela `[2,4]`, kode melaporkan 7. Jejak nilai yang keluar dan yang masuk. Uji ulang dengan ukuran satu dan variasi negatif. Selesai jika tes lulus dan kamu bisa membuktikan invarian, yaitu total berjalan selalu mewakili jendela yang aktif. Untuk remedial, garis bawahi jendela yang sama pada dua baris array dan lingkari satu nilai yang masuk serta keluar.

**Langkah berikutnya** · [06.13 — Buktikan pilihan greedy](../13-greedy/TEORI.md).

**Rujukan** · [R10](../../.internal/research/REFERENSI.md#r10), [R92](../../.internal/research/REFERENSI.md#r92).
