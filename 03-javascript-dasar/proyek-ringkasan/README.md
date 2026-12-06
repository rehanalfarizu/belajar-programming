# P02–P04 — Ringkasan keuangan, nilai, dan inventaris

Kerjakan setelah [04.03 — Uji asumsi dengan contoh penyangkal](../../04-logika-dan-problem-solving/03-uji-asumsi-dan-invarian/TEORI.md). Pengguna meminta tiga fungsi kecil untuk pekerjaan yang berbeda. Mulailah dengan satu berkas JavaScript berisi tiga ekspor. Gunakan fixture fiktif. Pemanggil sudah memeriksa tipe dan batas input yang ditentukan.

| Proyek | Kebutuhan pengguna | Kontrak |
| --- | --- | --- |
| P02 · Pengeluaran | Bendahara ingin melihat total pengeluaran suatu kategori | `sumExpenses(records, category)` menjumlahkan `amount` dari record yang `category`-nya cocok persis. Gunakan kategori string dan rupiah integer nonnegatif maksimal satu juta per record. Array kosong atau kategori absen memberi 0. |
| P03 · Nilai | Mentor ingin menentukan hasil latihan | `gradeLabel(score)` menerima integer 0–100. Kembalikan `"Tuntas"` untuk nilai mulai 75, `"Remedial"` mulai 60 hingga 74, dan `"Ulang"` di bawah 60. |
| P04 · Inventaris | Operator ingin mengetahui kode barang yang perlu ditambah | `lowStockCodes(items, minimum)` mengembalikan array kode string untuk item yang `stock < minimum`. Kedua angka integer nonnegatif. Pertahankan urutan, pertahankan duplikat, dan kembalikan array kosong bila tidak ada yang cocok. |

## Pengerjaan

1. Tulis satu tabel input, proses, output untuk tiap fungsi. Tambahkan kasus tepat batas 60, 75, dan stok tepat sama dengan minimum.
2. Isi TODO pada [starter](latihan.mjs) satu fungsi setiap kali. Gunakan array padat sampai 100 record atau item, tanpa mengubah input. Kembalikan hasil lewat `return` agar tampilan bisa dibuat terpisah.
3. Jalankan semua tes. Tambahkan satu tes yang membedakan input kosong dari angka nol. Buktikan satu perbaikan dengan hasil sebelum dan sesudah.

```sh
node --test 03-javascript-dasar/proyek-ringkasan/uji.test.mjs
```

**Kriteria penerimaan** · Ketiga fungsi memenuhi kontrak, tes lulus, data awal tetap, dan kamu dapat menjelaskan satu cabang atau putaran untuk tiap fungsi. Simpan demonstrasi singkat di [jurnal](../../30-progres-belajar/JURNAL.md).

**Langkah berikutnya** · [Checkpoint dasar](../../30-progres-belajar/CHECKPOINT-DASAR.md).
