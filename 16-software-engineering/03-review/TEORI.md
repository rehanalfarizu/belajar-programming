# 16.03 — Tinjau perubahan dan kompatibilitas

**Prasyarat** · [16.02](../02-refactoring/TEORI.md) dan [review Git](../../07-git-dan-github/04-review/TEORI.md).

## Tutorial kecil — Cari kontrak yang sedang berubah

Konsumen lama membaca `id` dan `count`. Konsumen baru membutuhkan label. Tulis contoh ke `laporan-versi-saya.mjs` berupa fungsi yang menerima satu object. Tambah field opsional dan sediakan nilai default hanya saat label hilang atau kosong. Uji konsumen lama menerima `count` bernilai 0. Cocokkan dengan [contoh](contoh.mjs) melalui `node 16-software-engineering/03-review/contoh.mjs`. Dua keluaran memiliki `id` dan `count` yang sama dengan input dan label yang bermakna.

Jika konsumen memeriksa skema tertutup, menambah field dapat mematahkannya. Periksa kontrak yang benar-benar digunakan. Buat tes lama yang membaca dua field, dan tes baru yang memeriksa label. Tambah satu kesalahan yang mengubah nol menjadi angka lain dan lihat tes gagal.

## Tutorial kecil — Ulas berdasarkan dampak

Di repositori lab Modul 07, buat draf PR dengan kaitan kebutuhan, kontrak yang diperiksa, hasil tes dan risiko. Ulas entry point, data lama, kegagalan parsial, dan cara rollback. Tulis catatan tindakan dengan gejala dan contoh masukan spesifik. Masukkan utang teknis yang tersisa ke catatan prioritas dengan dampak, biaya, dan kriteria untuk menangani. Pemilihan dependensi memerlukan lisensi, dukungan, risiko pembaruan, alternatif bawaan, dan biaya operasi. Lockfile membantu menyetujui versi yang benar-benar diuji.

**Mandiri** · Rancang perubahan API yang mempertahankan konsumen versi awal selama penggantian. Berikan lintasan migrasi, cara membuktikan perilaku, dan satu keputusan yang tidak perlu dibuat sekarang. **Selesai jika** diff, bukti kompatibilitas dan alasan review dapat diikuti orang lain. Uji contoh dengan `node --test 16-software-engineering/03-review/uji.test.mjs`.

**Langkah berikutnya** · [Mini Project — Refactoring berbukti](../04-mini-project.md).

**Rujukan** · [R19](../../.internal/research/REFERENSI.md#r19), [R91](../../.internal/research/REFERENSI.md#r91).
