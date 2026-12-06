# 17.01 — Ciptakan unit test yang membedakan hasil

**Prasyarat** · [Modul 16](../../16-software-engineering/05-final-project.md) dan `node:test` pada Modul 05.

## Tutorial kecil — Mulai dengan satu klaim

Petugas harus membedakan sisa 0 dan masukan tak sah. Pada berkas `sisa-saya.mjs` tulis satu fungsi yang menerima kapasitas serta jumlah terisi. Tetapkan kontrak untuk bilangan bulat aman nonnegatif, dengan terisi paling besar kapasitas. Tulis satu tes untuk input `(4, 4)` dan harapan 0. Pada Arrange pilih fixture, pada Act panggil fungsi, dan pada Assert cocokkan hasil dengan harapan. Gunakan equality ketat agar `null`, 0 dan `"0"` punya perbedaan.

Tambah satu kasus normal dan satu kasus invalid yang bersebelahan dengan batas. Gunakan tabel input dan output untuk mengurangi pengulangan. Untuk menguji kualitas, ubah pembanding pada salinan dari `>` ke `>=`. Tes kapasitas tepat harus gagal. Periksa nama kasus, expected dan actual, pulihkan, lalu ulangi. Pada regresi produksi, simpan kasus yang pernah gagal sebagai bukti yang melindungi perubahan.

**Mandiri** · Tulis parser kuota lokal untuk masukan teks dengan kasus kosong, di batas atas, negatif, dan pecahan. Pilih keluaran untuk tiap kasus sebelum implementasi. **Selesai jika** setiap tes mempunyai klaim yang dapat dipatahkan dan kegagalan menunjuk aturan yang jelas. Bandingkan dengan [contoh](contoh.mjs) dan jalankan `node --test 17-testing-dan-quality/01-unit-dan-kasus/uji.test.mjs`.

**Langkah berikutnya** · [17.02 — Periksa kontrak antarlayer](../02-integrasi-dan-kontrak/TEORI.md).

**Rujukan** · [R24](../../.internal/research/REFERENSI.md#r24).
