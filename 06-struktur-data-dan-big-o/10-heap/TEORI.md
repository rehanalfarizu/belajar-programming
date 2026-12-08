# 06.10 — Jaga prioritas dengan binary heap

**Tujuan** · Terjemahkan indeks array menjadi relasi pohon dan pulihkan aturan prioritas setelah perubahan.

**Prasyarat** · [06.09 — Tree](../09-tree/TEORI.md) dan [06.06 — Queue](../06-stack-dan-queue/TEORI.md).

[Contoh](contoh.mjs) · [Latihan](latihan.mjs) · [Debugging](debug.mjs) · [Tes](uji.test.mjs)

## Pahami dan telusuri

Binary min-heap adalah pohon biner lengkap. Semua tingkat penuh, kecuali tingkat terakhir yang diisi dari kiri. Nilai setiap induk kurang dari atau sama dengan nilai masing-masing anak. Karena itu, nilai minimum berada di akar. Pasangan saudara boleh muncul dalam urutan apa pun.

Dengan indeks mulai dari nol, anak kiri indeks `i` berada di `2 * i + 1`, anak kanan di `2 * i + 2`, dan induk node selain akar berada di `Math.floor((i - 1) / 2)`. Hasil di luar panjang array berarti anak tidak tersedia. Di contoh, nilai baru ditempatkan di belakang melalui `push`, lalu ditukar dengan induknya selama aturan min-heap masih dilanggar. Pada `[heap[parent], heap[index]] = [heap[index], heap[parent]]`, sisi kanan menjaga kedua nilai lama sebelum posisi kiri ditimpa.

| Keadaan | Array | Indeks yang diperiksa | Keputusan |
| --- | --- | --- | --- |
| Sebelum masuk | `[3, 5, 4]` | — | Heap sah |
| Setelah masuk | `[3, 5, 4, 2]` | 3 dan induk 1 | Tukar 2 dan 5 |
| Setelah tukar | `[3, 2, 4, 5]` | 1 dan induk 0 | Tukar 2 dan 3 |
| Berhenti | `[2, 3, 4, 5]` | 0 | Akar |

Prediksi hasil untuk nilai baru 6 dan untuk nilai baru 3. Tandai perbandingan yang menghentikan perpindahan.

```sh
node 06-struktur-data-dan-big-o/10-heap/contoh.mjs
```

Contoh mencetak `[2,3,4,5]`. Pada salinan, masukkan angka ke heap kosong dan cek akar. Membaca akar memerlukan `Θ(1)`. Penyisipan mengunjungi paling banyak satu jalur akar ke daun, sehingga kasus terburuk logaritmik.

## Tutorial kecil — Naikkan prioritas bertahap

Buat `percobaan-saya.mjs` di `06-struktur-data-dan-big-o/10-heap`. Jalankan `node 06-struktur-data-dan-big-o/10-heap/percobaan-saya.mjs` dari akar akademi setelah setiap penambahan.

Mulai dari heap minimum `[3,5,4]`. Sisipkan 2 terakhir. Induk memiliki indeks `Math.floor((index - 1) / 2)`. Tulis satu penukaran, periksa indeks baru, lalu ulangi sampai mencapai akar atau aturan heap terpenuhi. Hasilnya `[2,3,4,5]`.

Untuk mengambil akar, pindahkan elemen akhir ke posisi akar. Turunkan dengan anak yang nilainya paling kecil jika ada pelanggaran. Uji satu elemen dan dua prioritas sama. Buktikan aturan melalui pasangan induk dan anak. Array heap dapat berbeda dari array terurut dan tetap dapat memilih akar minimum.

## Eksperimen — Bedakan prioritas dari urutan total

Buat dua array yang sah sebagai min-heap, misalnya `[1, 4, 2, 7]` dan `[1, 2, 4, 7]`. Periksa masing-masing hubungan induk-anak. Keduanya menemukan minimum 1. Array pertama tidak terurut global. Buat variasi yang membaca akar, memindah node terakhir ke akar, dan menukar dengan anak terkecil selama aturan gagal. Prediksi hasil setelah mengeluarkan akar dari heap satu elemen dan dari heap dengan dua anak bernilai sama.

Untuk pekerjaan yang hanya memerlukan satu minimum, bandingkan pemindaian sekali dengan membangun heap. Untuk antrean yang menerima dan mengeluarkan prioritas berulang, catat jumlah pertukaran ketika jumlah data bertambah dan jelaskan batas tinggi pohon.

## Latihan mandiri

Lengkapi `removeMinimum(heap)`. Input berupa array min-heap sah berisi hingga 100 bilangan bulat aman. Kembalikan minimum dan ubah array yang sama menjadi min-heap tanpa satu kemunculan minimum. Array kosong mengembalikan `undefined`. Simpan akar lama. Gunakan nilai terakhir untuk mengisi akar bila masih ada elemen. Turunkan nilai pengganti dengan membandingkan kedua anak yang tersedia dan menukarnya dengan anak terkecil jika perlu. Pertahankan duplikat dan hindari pengurutan seluruh array.

```sh
node --test 06-struktur-data-dan-big-o/10-heap/uji.test.mjs
```

## Debugging dan evaluasi

Jalankan `node 06-struktur-data-dan-big-o/10-heap/debug.mjs`. Setelah akar diganti dan dibandingkan dengan anak pertama saja, aturan heap masih dilanggar. Cari pasangan induk dan anak yang bermasalah. Pada salinan, lakukan satu perbaikan dan periksa apakah aturan terpenuhi pada tiap indeks. Uji node dengan satu anak.

Selesai jika tes lulus, langkah turun memiliki alasan di setiap perbandingan, dan kamu bisa menjelaskan mengapa antrean prioritas berbeda urutannya dari antrean FIFO. Untuk remedial, gambar pohon enam elemen dan tulis indeks anak di tiap simpul sebelum mencoba penghapusan.

**Langkah berikutnya** · [06.11 — Telusuri graph dengan BFS dan DFS](../11-graph/TEORI.md).

**Rujukan** · [R92](../../.internal/research/REFERENSI.md#r92).
