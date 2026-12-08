# 06.13 — Buktikan pilihan greedy

**Tujuan** · Pilih keputusan lokal yang dapat dibuktikan dan cari contoh yang membantah aturan intuitif.

**Prasyarat** · [06.12 — Pointer dan jendela](../12-pointer-dan-jendela/TEORI.md) dan [04.03 — Contoh penyangkal](../../04-logika-dan-problem-solving/03-uji-asumsi-dan-invarian/TEORI.md).

[Contoh](contoh.mjs) · [Latihan](latihan.mjs) · [Debugging](debug.mjs) · [Tes](uji.test.mjs)

## Pahami dan telusuri

Greedy memilih satu langkah yang tampak paling baik menurut aturan tertentu dan melanjutkan tanpa meninjau pilihan lama. Keputusan lokal perlu alasan agar menghasilkan hasil total terbaik. Saat memilih sebanyak mungkin pemakaian ruangan yang durasinya tetap dan bobotnya sama, urutkan menurut waktu selesai lalu pilih tugas pertama yang bisa dimulai setelah jadwal terakhir berakhir. Bila solusi optimal memilih tugas pertama lain, pilihan itu dapat ditukar dengan tugas yang selesai paling awal. Menyelesaikan lebih awal menyisakan setidaknya ruang waktu yang sama untuk semua tugas setelahnya. Terapkan alasan ini lagi pada sisa tugas.

Contoh mengurutkan salinan dengan `.sort((first, second) => first.end - second.end)`. Pembanding menghasilkan selisih untuk menentukan urutan selesai. `let freeAt = 0` menetapkan awal ketersediaan bagi input nonnegatif. Kondisi `slot.start < freeAt` mendeteksi tumpang tindih. `continue` melewati tugas ini tanpa mengubah kondisi ruangan.

| Tugas berurutan menurut selesai | Ruangan tersedia dari | Dipilih | Nilai berikut |
| --- | --- | --- | --- |
| A, 1–3 | 0 | Ya | 3 |
| B, 2–4 | 3 | Tidak | 3 |
| C, 3–5 | 3 | Ya | 5 |

Prediksi apa yang terjadi jika C dimulai pada menit 2. Jelaskan kenapa waktu selesai yang sama tidak mengubah jumlah maksimum tugas.

```sh
node 06-struktur-data-dan-big-o/13-greedy/contoh.mjs
```

Contoh mencetak `A C`. Ubah satu slot pada salinan sehingga semuanya tumpang tindih. Ukur banyak keputusan; pemindaian daftar terurut ini linear, sedangkan mengurutkan punya biaya tersendiri.

## Tutorial kecil — Cari alasan untuk pilihan lokal

Buat `percobaan-saya.mjs` di `06-struktur-data-dan-big-o/13-greedy`. Jalankan `node 06-struktur-data-dan-big-o/13-greedy/percobaan-saya.mjs` dari akar akademi setelah setiap penambahan.

Siapkan interval `A=[0,4)`, `B=[1,2)`, dan `C=[2,3)`. Urutkan berdasarkan akhir, pilih B, lalu periksa apakah C dapat mulai saat B selesai. Hasil `B C`. Gunakan aturan waktu mulai paling awal pada salinan dan bandingkan.

Tulis argumen pertukaran. Jadwal optimal dengan aktivitas pertama yang selesai lebih lambat dapat memakai aktivitas yang selesai paling awal tanpa mengurangi pilihan berikut. Uji dua aktivitas yang berbatas sama. Bila aktivitas punya bobot berbeda, jelaskan mengapa bukti ini memerlukan kontrak baru.

## Eksperimen — Uji fungsi yang ingin dimaksimalkan

Siapkan slot A pada 1–2 dengan nilai 1, B pada 2–3 dengan nilai 1, dan C pada 1–3 dengan nilai 5. Strategi selesai paling awal memilih A dan B sehingga jumlah slot 2. Jika target berubah menjadi nilai terbanyak, C lebih baik. Tulis bagian asumsi yang berubah dan ujilah kedua fungsi tujuan.

Dalam variasi mandiri, bandingkan pilihan mulai paling awal dengan selesai paling awal memakai satu slot panjang dan dua slot pendek sesudah waktu awal slot panjang. Gunakan kontrak bertemu tepat pada batas dan satu penyangkal minimum untuk keputusan lokal yang salah.

## Latihan mandiri

Lengkapi `fitMostWithinLimit(tasks, limit)`. Tasks berisi hingga 50 durasi integer positif. Limit adalah integer nonnegatif. Tiap tugas boleh dipilih sekali, seluruhnya bernilai sama, dan urutan bebas. Kembalikan jumlah tugas terbanyak yang total durasinya tidak melebihi limit. Gunakan pilihan durasi terkecil terlebih dahulu pada salinan array dan pertahankan input. Tunjukkan bahwa mengganti satu tugas yang lebih panjang dengan tugas lebih pendek tidak menambah total durasi.

```sh
node --test 06-struktur-data-dan-big-o/13-greedy/uji.test.mjs
```

## Debugging dan evaluasi

Jalankan `node 06-struktur-data-dan-big-o/13-greedy/debug.mjs`. Aturan waktu mulai paling awal hanya memilih X, padahal Y dan Z bisa dijadwalkan. Tulis contoh penyangkal dan uji ulang setelah pembanding diperbaiki. Selesai jika tes lulus serta kamu dapat menjelaskan prasyarat bobot sama. Untuk remedial, gambar ketiga interval dalam satu garis waktu.

**Langkah berikutnya** · [06.14 — Gunakan dynamic programming saat submasalah berulang](../14-dynamic-programming/TEORI.md).

**Rujukan** · [R10](../../.internal/research/REFERENSI.md#r10), [R92](../../.internal/research/REFERENSI.md#r92).
