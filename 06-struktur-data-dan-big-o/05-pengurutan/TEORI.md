# 06.05 — Telusuri pengurutan dengan penyisipan

**Tujuan** · Lacak bagian yang sudah urut, buktikan bahwa data tetap lengkap, dan jelaskan biaya pengurutan.

**Prasyarat** · [06.04 — Rekursi](../04-rekursi/TEORI.md), [06.03 — Pertumbuhan waktu dan memori](../03-big-o/TEORI.md), dan [04.03 — Invarian](../../04-logika-dan-problem-solving/03-uji-asumsi-dan-invarian/TEORI.md).

[Contoh](contoh.mjs) · [Latihan](latihan.mjs) · [Debugging](debug.mjs) · [Tes](uji.test.mjs)

## Pahami dan telusuri

Insertion sort menempatkan satu nilai baru pada posisi yang tepat di bagian awal yang sudah terurut. Bayangkan menyisipkan kartu baru ke tangan yang telah disusun. Sebelum iterasi luar dengan indeks `i`, seluruh indeks sebelum `i` sudah urut. Simpan nilai baru pada `current`, lalu geser nilai yang lebih besar satu posisi ke kanan. Setelah ruang yang tepat ditemukan, simpan `current` di sana. Menyimpan `current` sebelum menggeser menjaga agar nilai tersebut tidak tertimpa.

Dalam `while (j >= 0 && scores[j] > current)`, pemeriksaan batas dilakukan dahulu. `&&` hanya mengevaluasi sisi kanan bila sisi kiri benar. Pada `scores[j + 1] = scores[j]`, sisi kanan dibaca sebelum posisi di kiri ditimpa. `j -= 1` memindah pemeriksaan satu indeks ke kiri. Pada contoh, spread `[...original]` menjaga array awal saat salinannya disusun ulang.

| Langkah | Isi salinan | `current` | Alasan |
| --- | --- | --- | --- |
| Mulai | `[4, 2, 3]` | — | Bagian terurut pertama berisi 4 |
| Geser pada i = 1 | `[4, 4, 3]` | 2 | 4 lebih besar dari 2 |
| Sisipkan | `[2, 4, 3]` | 2 | Posisi awal tersedia |
| Geser pada i = 2 | `[2, 4, 4]` | 3 | 4 lebih besar dari 3 |
| Sisipkan | `[2, 3, 4]` | 3 | 2 sudah lebih kecil dari 3 |

Prediksi jumlah pergeseran jika input sudah menaik dan jika input menurun. Pastikan jumlah elemen tetap sama.

```sh
node 06-struktur-data-dan-big-o/05-pengurutan/contoh.mjs
```

Contoh mencetak `[2,3,4]` dan `[4,2,3]` sebagai JSON. Pada salinan, uji input `[10, 2, 1]`. Bandingkan hasil dengan `[...original].sort()`, yang secara default membandingkan representasi string. Pembanding `(a, b) => a - b` mengembalikan tanda negatif, nol, atau positif agar angka disusun menaik. API `sort()` mengubah array yang menerimanya.

## Bandingkan merge sort

[Contoh merge sort](urut-gabung.mjs) membagi daftar menjadi dua bagian, mengurutkan keduanya secara rekursif, lalu menggabungkannya dengan mengambil nilai terkecil dari dua posisi depan. `slice(start, end)` menyalin rentang dari indeks `start` hingga sebelum `end`. Setelah satu bagian habis, `[...joined, ...left.slice(i), ...right.slice(j)]` membentuk hasil dari nilai yang sudah bergabung dan sisa masing-masing bagian.

| Tingkat untuk `[4, 1, 3, 2]` | Bagian | Hasil saat kembali |
| --- | --- | --- |
| Pembagian | `[4, 1]` dan `[3, 2]` | Tunggu dua hasil |
| Kasus dasar | `[4]`, `[1]`, `[3]`, `[2]` | Masing-masing sudah urut |
| Penggabungan kecil | Ambil 1 lalu 4, dan 2 lalu 3 | `[1, 4]` dan `[2, 3]` |
| Penggabungan akhir | Bandingkan dua bagian depan | `[1, 2, 3, 4]` |

Jalankan `node 06-struktur-data-dan-big-o/05-pengurutan/urut-gabung.mjs`. Prediksi perbandingan untuk kasus nilai sama di dua bagian, lalu tambahkan kasus duplikat. Ada sekitar `log₂(n)` tingkat pembagian. Di tiap tingkat, seluruh elemen hanya diproses dalam penggabungan bagiannya, sehingga total kerja `Θ(n log n)`. Bentuk ini menyalin array dan memakai rekursi. Untuk input kecil, bandingkan biaya alokasi dan kemudahan membaca kode dengan insertion sort sebelum menyimpulkan mana yang lebih cocok.

## Tutorial kecil — Jaga prefiks yang terurut

Buat `percobaan-saya.mjs` di `06-struktur-data-dan-big-o/05-pengurutan`. Jalankan `node 06-struktur-data-dan-big-o/05-pengurutan/percobaan-saya.mjs` dari akar akademi setelah setiap penambahan.

Salin `[5, 2, 4]` dengan spread. Anggap bagian pertama sudah terurut. Simpan angka 2, geser 5 ke kanan, tulis 2 pada celah, dan baca hasil `[2,5,4]`. Tambahkan iterasi berikut untuk memperoleh `[2,4,5]`.

Geser hanya nilai yang lebih besar agar urutan relatif nilai sama bertahan. Uji daftar kosong dan nilai sama dengan label berbeda. Hitung pergeseran untuk daftar menaik dan menurun. Cocokkan dengan syarat setiap item harus tetap muncul sekali.

## Latihan mandiri

Lengkapi `sortPricesDescending(prices)`. Input adalah array padat berisi bilangan bulat aman nonnegatif dengan paling banyak 100 elemen. Kembalikan **array baru** dari harga terbesar ke terkecil, pertahankan duplikat dan input. Gunakan insertion sort untuk melatih arah pembanding dan pergeseran. Array kosong memberi array kosong baru.

```sh
node --test 06-struktur-data-dan-big-o/05-pengurutan/uji.test.mjs
```

## Debugging dan evaluasi

Jalankan `node 06-struktur-data-dan-big-o/05-pengurutan/debug.mjs`. Input `[10, 2, 1]` seharusnya menjadi `[10,2,1]` dalam urutan menurun. Kode menghasilkan `[2,10,1]`. Selidiki tanda hasil pembanding dan tipe yang dipakai sorting default. Uji ulang dengan duplikat dan dengan harga yang sama-sama dua digit.

Hitung pergeseran pada tiga ukuran input terurut terbalik. Pada kasus terburuk, insertion sort menggeser hingga `1 + 2 + … + (n - 1)` entri, yaitu `Θ(n²)`. Pada input sudah sesuai urutan, loop luar tetap berjalan tetapi tak ada pergeseran, sehingga waktu `Θ(n)`. Di sini salinan memerlukan `Θ(n)` ruang, sedangkan pengurutan sesudah salinan hanya memerlukan sejumlah tetap variabel tambahan. Setelah tes lulus, jelaskan apakah biaya pengurutan layak untuk satu pencarian atau berulang kali.

**Remedial** · Gambar kotak indeks dan coret posisi yang sudah dicek setiap kali indeks `j` bergeser.

**Langkah berikutnya** · [06.06 — Gunakan stack dan queue](../06-stack-dan-queue/TEORI.md).

**Rujukan** · [R09](../../.internal/research/REFERENSI.md#r09), [R92](../../.internal/research/REFERENSI.md#r92).
