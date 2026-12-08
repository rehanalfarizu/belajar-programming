# 06.09 — Telusuri tree dan binary search tree

**Tujuan** · Lacak kunjungan node, gunakan aturan urutan BST, dan jelaskan pengaruh tinggi pohon.

**Prasyarat** · [06.08 — Hash table](../08-hash-table/TEORI.md) dan [06.04 — Rekursi](../04-rekursi/TEORI.md).

[Contoh](contoh.mjs) · [Latihan](latihan.mjs) · [Debugging](debug.mjs) · [Tes](uji.test.mjs)

## Pahami dan telusuri

Tree atau pohon menghubungkan node lewat hubungan induk dan anak tanpa siklus. Node awal disebut akar. Node tanpa anak disebut daun. Binary tree membatasi tiap node hingga dua anak, `left` dan `right`. Pada binary search tree atau BST dengan nilai unik, semua kunci di subpohon kiri lebih kecil dari kunci node, dan semua di kanan lebih besar. Subpohon adalah node beserta semua keturunannya.

Kunjungan *in-order* memproses kiri, node, lalu kanan. Dalam `printInOrder(node.left)`, argumen adalah referensi ke kiri. Pemanggilan untuk `null` segera kembali sehingga kode bisa melanjutkan pencetakan node sekarang. In-order BST mencetak kunci terurut. Pada binary tree umum urutan itu hanya menentukan waktu kunjungan.

| Peristiwa | Node aktif | Keluaran sejauh ini |
| --- | --- | --- |
| Masuk akar | 5 | kosong |
| Masuk anak kiri | 2 | kosong |
| Kiri 2 kosong, cetak 2 | 2 | 2 |
| Cetak akar setelah kiri diselesaikan | 5 | 2, 5 |
| Selesaikan cabang kanan | 8 | 2, 5, 8 |

Prediksi urutan bila node 3 ditambahkan di kanan 2. Gambar jalur yang akan dipakai untuk mencari 3 pada BST itu.

```sh
node 06-struktur-data-dan-big-o/09-tree/contoh.mjs
```

Contoh mencetak 2, 5, dan 8 pada tiga baris. Di salinan, bandingkan dengan mencetak akar sebelum kedua anak. Telusuri juga akar `null`.

## Tutorial kecil — Gunakan arah cabang sesuai kontrak

Buat `percobaan-saya.mjs` di `06-struktur-data-dan-big-o/09-tree`. Jalankan `node 06-struktur-data-dan-big-o/09-tree/percobaan-saya.mjs` dari akar akademi setelah setiap penambahan.

Buat akar 8, anak kiri 4, dan anak kanan 12. Tulis kunjungan `kiri, node, kanan` dengan penghentian pada `null`. Prediksi `4 8 12`. Tambah 6 sebagai anak kanan 4. Prediksi jejak pencarian 6 menjadi 8 → 4 → 6.

Susun nilai yang sama menjadi pohon miring dan hitung perbandingan. Letakkan 15 di kiri akar pada salinan yang melanggar kontrak. Jalankan pencarian 15 dan jelaskan perbedaan “ada secara fisik” dan “dapat ditemukan jika mengandalkan urutan BST”.

## Eksperimen — Tinggi pohon mengubah biaya

Gambar BST berisi kunci 1 sampai 7 dalam dua versi. Versi pertama berakar 4 dengan anak 2 dan 6 serta daun 1, 3, 5, dan 7. Versi kedua memasukkan kunci menaik ke tree yang selalu menaruh nilai lebih besar ke kanan. Hitung panjang jalur ke 7, kedalaman maksimum, dan banyak node yang diperiksa untuk kunci 8. In-order pada kedua versi sama, walau biaya pencarian berbeda. Pada tree dengan tinggi sebanding jumlah node, pencarian terburuk tumbuh linear.

Pada tugas mandiri, jelaskan apakah operasi baca, insert, atau keluaran terurut membenarkan struktur tambahan. Uji bahwa seluruh kunci tetap dapat dijangkau setelah bentuk diubah.

## Latihan mandiri

Lengkapi `hasKey(root, target)`. Input adalah BST hingga 100 node dengan nilai integer unik pada `key`, serta `left` dan `right` berupa node atau `null`. Kembalikan boolean. Hentikan saat cocok atau saat jalur habis. Gunakan aturan BST untuk memilih satu cabang pada tiap node. Pertahankan seluruh node.

```sh
node --test 06-struktur-data-dan-big-o/09-tree/uji.test.mjs
```

## Debugging dan evaluasi

Jalankan `node 06-struktur-data-dan-big-o/09-tree/debug.mjs`. Listing menghasilkan 8, 5, 2. Buktikan urutan pemanggilan yang menyebabkan listing terbalik. Perbaiki salinan untuk kontrak menaik dan uji pohon satu cabang.

Hitung tinggi pohon sebagai banyak sisi pada jalur akar ke daun terjauh. Pencarian memeriksa paling banyak tinggi ditambah satu node pada input tak kosong. Pohon yang terjaga seimbang memberi biaya logaritmik, sedangkan bentuk rantai dapat memberi biaya linear. Tunjukkan jejak pencarian absen untuk keduanya. Untuk remedial, gambar tiga node dan lingkari semua nilai yang gugur setelah satu perbandingan.

**Langkah berikutnya** · [06.10 — Jaga prioritas dengan binary heap](../10-heap/TEORI.md).

**Rujukan** · [R10](../../.internal/research/REFERENSI.md#r10), [R92](../../.internal/research/REFERENSI.md#r92).
