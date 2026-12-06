# 06.07 — Ikuti referensi pada linked list

**Tujuan** · Telusuri node dari kepala ke ujung dan bedakan biaya mengikuti referensi serta mengakses indeks.

**Prasyarat** · [06.06 — Stack dan queue](../06-stack-dan-queue/TEORI.md).

[Contoh](contoh.mjs) · [Latihan](latihan.mjs) · [Debugging](debug.mjs) · [Tes](uji.test.mjs)

## Pahami dan telusuri

Pada linked list satu arah, tiap node menyimpan nilai dan referensi `next` ke node berikutnya. `head` menunjuk node awal. Di ujung, `next` berisi `null`. Head bernilai `null` berarti daftar kosong. Kita membaca `current.value` hanya setelah tahu bahwa `current !== null`. Penugasan `current = current.next` memperbarui variabel penelusuran. Objek node tetap ada selama dapat dijangkau dari head atau referensi lain.

Pada contoh, `head = { value: 4, next: head }` membaca head lama pada sisi kanan, membentuk node baru, lalu menjadikan node baru sebagai head. Menyisipkan node di depan memerlukan jumlah operasi tetap. Mencari posisi ke-`i` memerlukan mengikuti `i` tautan. Fungsi yang membaca semua node memakai waktu `Θ(n)`. Menggunakan array sering lebih langsung jika operasi utama membutuhkan akses dengan indeks.

| Instruksi | `head` | `current` | Keluaran |
| --- | --- | --- | --- |
| Tambahkan 4 di depan | 4 → 7 → null | — | — |
| Mulai dari head | 4 → 7 → null | 4 | 4 |
| Ikuti next | 4 → 7 → null | 7 | 7 |
| Ikuti next | 4 → 7 → null | null | Berhenti |

Prediksi apa yang hilang jika `next` dari node baru diisi `null`. Prediksi juga apa yang tampil pada daftar kosong.

```sh
node 06-struktur-data-dan-big-o/07-linked-list/contoh.mjs
```

Contoh mencetak `4` lalu `7`. Pada salinan, tambahkan node 1 di depan dan buat kembali tabel. Gambar satu panah untuk setiap referensi.

## Tutorial kecil — Ikuti satu referensi setiap putaran

Buat `percobaan-saya.mjs` di `06-struktur-data-dan-big-o/07-linked-list`. Jalankan `node 06-struktur-data-dan-big-o/07-linked-list/percobaan-saya.mjs` dari akar akademi setelah setiap penambahan.

Buat tiga node `{ value, next }` mulai dari ekor dengan `next: null`. Kaitkan dua node sebelumnya. Cetak `current.value` dari kepala dan ubah `current` menjadi `current.next` sekali. Pindahkan kedua langkah ke loop `while (current !== null)`.

Uji kepala kosong. Buat satu kaitan yang melewati node kedua dan jelaskan keluaran yang hilang. Untuk mencapai indeks 2 dibutuhkan dua langkah referensi. Penyisipan setelah node yang sudah dipegang memerlukan penggantian beberapa referensi.

## Latihan mandiri

Lengkapi `firstAtLeast(head, minimum)`. Input adalah kepala linked list satu arah tanpa siklus, paling banyak 50 node dengan `value` bilangan bulat dan `next` node atau `null`, dan ambang integer. Kembalikan **nilai** pada node pertama yang mencapai ambang. Gunakan `null` bila tidak ada. Pertahankan seluruh node dan berhenti memeriksa setelah menemukan hasil.

```sh
node --test 06-struktur-data-dan-big-o/07-linked-list/uji.test.mjs
```

## Debugging dan evaluasi

Jalankan `node 06-struktur-data-dan-big-o/07-linked-list/debug.mjs`. Dua node tersedia, tetapi program hanya mencetak yang pertama. Isi kolom kondisi loop untuk node kedua dan lihat apakah data node terakhir sempat dibaca. Perbaiki salinan dan coba daftar satu node serta daftar kosong.

Selesai jika tes lulus, node terakhir bisa dikunjungi, dan kamu bisa menjelaskan biaya ketika hasil berada di head dan ketika tidak ditemukan. Untuk remedial, gambar dua node dan pisahkan posisi variabel penunjuk dari sambungan `next`.

**Langkah berikutnya** · [06.08 — Tangani tabrakan pada hash table](../08-hash-table/TEORI.md).

**Rujukan** · [R10](../../.internal/research/REFERENSI.md#r10), [R92](../../.internal/research/REFERENSI.md#r92).
