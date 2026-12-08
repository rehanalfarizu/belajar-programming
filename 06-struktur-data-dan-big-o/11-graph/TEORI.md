# 06.11 — Telusuri graph dengan BFS dan DFS

**Tujuan** · Pilih cara penelusuran berdasarkan kebutuhan, tangani siklus, dan lacak jarak dalam jaringan tanpa bobot.

**Prasyarat** · [06.10 — Heap](../10-heap/TEORI.md), [06.06 — Stack dan queue](../06-stack-dan-queue/TEORI.md), dan [06.04 — Rekursi](../04-rekursi/TEORI.md).

[Contoh](contoh.mjs) · [Latihan](latihan.mjs) · [Debugging](debug.mjs) · [Tes](uji.test.mjs)

## Pahami dan telusuri

Graph memuat simpul dan sisi. Sisi menunjukkan hubungan, misalnya langkah yang boleh diambil dari satu ruangan ke ruangan lain. Sisi berarah hanya dapat diikuti ke tujuan yang tercatat. Adjacency list menyimpan daftar tetangga tiap simpul. Pada `links.get(room)`, metode Map membaca daftar untuk simpul saat ini. Beberapa jalur dapat mencapai simpul yang sama dan rangkaian sisi dapat kembali ke asal, membentuk siklus.

BFS (*breadth-first search*) menjelajah per lapisan. Antrean FIFO menjaga agar semua simpul berjarak satu langkah diproses sebelum lapisan yang lebih jauh. Tandai simpul saat memasukkannya ke antrean agar hanya masuk sekali. Contoh membaca `pending[head]` dan menambah `head` pada setiap iterasi. Indeks kepala membuat simulasi tetap FIFO tanpa menggeser array. DFS (*depth-first search*) mengikuti satu cabang sejauh mungkin, lalu mundur. Contoh memakai stack panggilan rekursif dan menandai simpul saat fungsi memasukinya.

| Putaran BFS dari A | Simpul dibaca | Tetangga baru | Sisa antrean |
| --- | --- | --- | --- |
| 1 | A | B dan C | B, C |
| 2 | B | D | C, D |
| 3 | C | — | D |
| 4 | D | — | kosong |

Prediksi hasil jika C dan B ditukar di daftar tetangga A. Bandingkan urutan DFS dan BFS. Sisi C → A membuat siklus. Tunjukkan saat Set menghentikan kunjungan ulang itu.

```sh
node 06-struktur-data-dan-big-o/11-graph/contoh.mjs
```

Contoh mencetak `BFS: A B C D` dan `DFS: A B D C`. Pada salinan, coba titik awal D. Anggap graph disimpan sebagai adjacency list dan operasi keanggotaan berbiaya konstan pada model analisis. Penelusuran mengambil waktu `O(V + E)` dan ruang tambahan `O(V)`, dengan V banyak simpul dan E banyak sisi yang dapat dijangkau.

## Tutorial kecil — Tandai simpul ketika dijadwalkan

Buat `percobaan-saya.mjs` di `06-struktur-data-dan-big-o/11-graph`. Jalankan `node 06-struktur-data-dan-big-o/11-graph/percobaan-saya.mjs` dari akar akademi setelah setiap penambahan.

Bangun graph A ke B dan C, lalu B dan C ke D. Ketik antrean berisi A, berikan jarak nol, dan tandai A. Simulasikan satu iterasi sebelum menulis loop. Catat B dan C berjarak 1.

Tandai tetangga saat masuk antrean supaya D hanya diproses sekali dan berjarak 2. Pada salinan, tunda tanda hingga simpul selesai diambil dan bandingkan jumlah antrean. Uji satu siklus serta simpul terisolasi. Ganti antrean dengan stack pada eksperimen terpisah dan jelaskan perubahan jaminan jarak.

## Eksperimen — Uji jarak, arah, dan simpul terputus

Gambar sisi A menuju B, B menuju C, serta A menuju C. Dari A, BFS menemukan C pada satu sisi. DFS dapat berjalan lewat B lebih dulu. Untuk memberi rute, simpan pendahulu pertama saat simpul ditemukan, lalu telusuri mundur dari tujuan. Tambah simpul D tanpa sisi masuk dan uji bahwa rute A ke D tidak tersedia. Tambahkan sisi C menuju A untuk menguji siklus.

Dengan adjacency list, satu traversal memeriksa simpul yang terjangkau dan sisi yang keluar dari simpul itu. Hitung pemeriksaan pada dua graf yang ukurannya berbeda. BFS menghasilkan jarak minimum menurut jumlah sisi. Untuk biaya sisi yang berbeda, tetapkan kontrak berbobot dan pilih pendekatan yang mempertimbangkan biaya.

## Latihan mandiri

Lengkapi `shortestHops(links, start, target)` dengan BFS. Links adalah Map dari ID string ke array tetangga string. Semua simpul yang dirujuk memiliki entri, dan jumlah simpul maksimal 100. Kedua ID masukan merupakan simpul di Map. Setiap sisi berbiaya satu langkah. Kembalikan banyak sisi pada jalur tercepat, 0 bila start sama dengan target, dan `-1` bila tidak terjangkau. Pertahankan input. Simpan jarak bersamaan dengan simpul atau dalam Map jarak.

```sh
node --test 06-struktur-data-dan-big-o/11-graph/uji.test.mjs
```

## Debugging dan evaluasi

Jalankan `node 06-struktur-data-dan-big-o/11-graph/debug.mjs`. Simpul D tercetak dua kali. Jejak saat B dan C memasukkan D. Perbaiki salinan supaya penandaan dilakukan sebelum duplikat bisa masuk. Buat variasi dengan satu sisi yang kembali ke akar.

Selesai jika tes lulus dan kamu dapat menjelaskan mengapa jarak kunjungan pertama BFS sah ketika semua sisi berbiaya sama. Untuk remedial, beri nomor lapisan pada empat simpul dan gambar antreannya setiap kali satu simpul dikeluarkan.

**Langkah berikutnya** · [Mini Project — Lacak rute antarpos](04-mini-project-rute.md).

**Rujukan** · [R10](../../.internal/research/REFERENSI.md#r10), [R92](../../.internal/research/REFERENSI.md#r92).
