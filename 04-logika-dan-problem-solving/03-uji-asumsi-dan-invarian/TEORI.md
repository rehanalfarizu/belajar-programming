# 04.03 — Uji asumsi dengan contoh penyangkal

**Tujuan** · Pisahkan kontrak dari implementasi dan gunakan kasus batas untuk membantah hipotesis.

**Prasyarat** · [04.02 — Gabungkan algoritma, array, dan object](../02-algoritma-keranjang/TEORI.md).

[Pembanding](01-contoh-invarian.js) · [Berkas diagnosis](02-debug-invarian.js). Lakukan perubahan di berkas milikmu.

## Pahami cara kerjanya

Operator perlu mengetahui berapa jenis barang yang memenuhi ambang stok. Kontrak menerima dua input, yaitu daftar jumlah stok dan ambang minimum. Pecah algoritma menjadi pemeriksaan stok satu jenis, pengulangan pemeriksaan, dan pelaporan jumlah yang lolos. Pada daftar `[9]` dengan minimum 3, jumlah jenis yang lolos adalah 1. Angka 9 menyatakan stok untuk jenis tersebut.

Invarian adalah keadaan yang tetap benar pada titik yang sama di setiap iterasi. Setelah memproses k item, penghitung harus sama dengan banyak item yang memenuhi syarat di antara k item pertama. Untuk daftar kosong, penghitung awal nol. Saat sebuah nilai tepat di batas, aturan `>=` memasukkannya. Contoh penyangkal adalah data yang menunjukkan sebuah dugaan keliru. Gunakan satu contoh kecil untuk merancang tes sebelum memperbaiki logika.

## Model mental — Bukti setiap putaran dan satu kasus yang membantah

Asumsi menjelaskan apa yang harus benar sebelum program mulai, seperti semua nilai berbentuk bilangan bulat aman. Invarian loop adalah pernyataan yang tetap benar pada titik yang sama setiap kali putaran, misalnya “penghitung sama dengan jumlah nilai yang memenuhi ambang dari bagian daftar yang sudah dibaca”.

Buktikan dari tiga titik. Awalnya bagian yang sudah dibaca kosong dan penghitung nol. Pada satu putaran, nilai berikutnya menambah penghitung satu jika memenuhi syarat, sehingga pernyataan masih benar untuk bagian yang lebih panjang. Setelah loop berhenti, bagian yang sudah dibaca adalah seluruh daftar. Bukti memerlukan alasan loop berhenti. Pada loop yang maju satu indeks, jarak dari indeks ke panjang daftar berkurang satu setiap putaran.

Contoh penyangkal memperlihatkan satu masukan sah yang membuat klaim gagal. Jika syarat seharusnya minimal 3, daftar berisi satu angka 3 memisahkan pembanding inklusif dari eksklusif. Daftar berisi angka 4 membuat keduanya lulus. Untuk membedakan “hitung catatan” dari “jumlahkan nilai”, satu nilai 5 menghasilkan 1 menurut hitungan dan 5 menurut penjumlahan. Pilih kasus yang membedakan perilaku dengan penyebab sesedikit mungkin.

## Tutorial kecil — Dari logika ke program

Buat `percobaan-saya.js` di `04-logika-dan-problem-solving/03-uji-asumsi-dan-invarian`. Simpan perubahan dan jalankan `node 04-logika-dan-problem-solving/03-uji-asumsi-dan-invarian/percobaan-saya.js` dari akar akademi setiap kali memeriksa hasil.

1. Target demo adalah menghitung seberapa banyak data memenuhi batas 3. Sebelum membuat loop, tulis bahwa satu nilai tepat 3 harus dihitung. Ketik `let count = 0;` lalu `if (3 >= 3) { count += 1; }`. `+=` menambahkan nilai kanan pada nilai lama dan menyimpan hasil kembali. Cetak `count`, jalankan, dan periksa 1.
2. Ganti pengecekan tunggal dengan `for (const stock of [3, 2, 7]) { if (stock >= 3) count += 1; }`. `of` membuat putaran dengan satu nilai dari daftar, berurutan. `stock` adalah nama nilai pada putaran tersebut. Kurung kurawal bagian dalam opsional karena `if` di sini mengendalikan satu statement pendek. Kamu boleh mempertahankannya.
3. Catat `count` sebelum dan sesudah tiap putaran. Prediksi nilai jika memakai `>`, jalankan pada data demo, lalu gunakan daftar paling kecil yang membuktikan perbedaan. Kembalikan aturan asli.

## Baca kode, telusuri, dan prediksi

| Nilai | Minimum | Memenuhi? | Penghitung sesudahnya |
| --- | --- | --- | --- |
| Belum ada | 3 | — | 0 |
| 3 | 3 | ya | 1 |
| 2 | 3 | tidak | 1 |
| 7 | 3 | ya | 2 |

Prediksi hasil bila kondisi berubah menjadi `>`. Buat contoh terkecil yang menunjukkan perbedaan itu. Tulis prediksimu sebelum membuka hasil. Jalankan dari terminal pada akar repositori.

```sh
node 04-logika-dan-problem-solving/03-uji-asumsi-dan-invarian/01-contoh-invarian.js
```

<details>
<summary>Periksa hasil contoh</summary>

```text
2
```

</details>

## Praktik terbimbing

Tulis pseudocode mulai penghitung 0, baca satu nilai, tambahkan 1 hanya saat memenuhi, lalu lanjutkan. Gambar flowchart dengan satu keputusan. Jalankan contoh dan bandingkan dengan pseudocode.

## Latihan mandiri

Di `mandiri-saya.js`, tulis `countAtLeast(values, minimum)` untuk daftar bilangan bulat aman dan ambang inklusif, dengan duplikat dihitung satu per satu. Uji daftar `[2, 3, 3]` pada batas 3, daftar kosong, dan satu bilangan negatif yang sesuai batas. Pertahankan data awal. Buat satu penyangkal minimum terhadap pembanding yang mengabaikan nilai tepat batas.

Jalankan `node 04-logika-dan-problem-solving/03-uji-asumsi-dan-invarian/mandiri-saya.js`. Catat prediksi dan hasil. Buat pemeriksaan [seperti pada Modul 03](../../03-javascript-dasar/14-pemeriksaan-perilaku.md) untuk satu kasus batas.

Cetak tiga nilai untuk `[2, 3, 3]` dengan batas 3, daftar kosong dengan batas 3, dan `[-2]` dengan batas −2. Harapannya `2`, `0`, dan `1`. Pada salinan, uji juga bahwa pembanding eksklusif salah untuk satu nilai yang sama dengan ambang. Jalankan `node 04-logika-dan-problem-solving/uji-latihan.mjs 04.03` dari akar akademi untuk memeriksa keluaran berkas kerja. Tulis jejak dan bukti input tetap secara terpisah.

## Debugging

Jalankan `node 04-logika-dan-problem-solving/03-uji-asumsi-dan-invarian/02-debug-invarian.js` dan catat hasil awal. Hasil contoh bug adalah 7, padahal hanya satu dari dua nilai berkualifikasi. Temukan apa yang ditambahkan ke penghitung. Sebelum memperbaiki, ciptakan tes satu nilai 5 dengan batas 3 lalu buktikan hasil setelah koreksi.

## Evaluasi dan penerapan

Buktikan kasus nilai tepat batas, input kosong, dan lebih dari satu nilai. Tulis implementasi kedua dari file kosong untuk menghitung nilai di bawah minimum, lalu jelaskan bagian kontrak yang berubah.

**Penerapan** · Gunakan teknik ini ketika menyusun acceptance criteria laporan stok atau alarm kapasitas.

Catat prediksi, hasil tes dan penjelasan di [jurnal](../../30-progres-belajar/JURNAL.md). Gunakan [petunjuk bertingkat](../../30-progres-belajar/TUTOR.md) bila perlu.

**Remedial** · Jejak daftar kosong dan daftar satu nilai tepat di batas. Rinci kapan penghitung berubah dan seperti apa tes yang gagal sebelum kondisi diperbaiki.

<details>
<summary>Kontrak dan tes latihan sebelumnya</summary>

Implementasikan `countAtLeast(values, minimum)`. Input array padat berisi bilangan bulat aman serta minimum bilangan bulat aman. Kembalikan berapa nilai yang lebih besar atau sama dengan minimum, termasuk duplikat. Untuk array kosong kembalikan 0. Jangan ubah input.

```sh
node --test 04-logika-dan-problem-solving/03-uji-asumsi-dan-invarian/uji.test.mjs
```

Starter yang belum dikerjakan menghasilkan kegagalan. Simpan jawaban, baca perbedaan hasil, lalu ulangi tes.

</details>

**Langkah berikutnya** · [04 — Mini Project](../04-mini-project.md).

**Rujukan** · [R10](../../.internal/research/REFERENSI.md#r10), [R13](../../.internal/research/REFERENSI.md#r13), [R17](../../.internal/research/REFERENSI.md#r17), [R19](../../.internal/research/REFERENSI.md#r19).
