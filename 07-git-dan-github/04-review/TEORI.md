# 07.04 — Siapkan review kontribusi

**Prasyarat** · [07.03](../03-remote-dan-rilis/TEORI.md). Contoh dapat diulang lokal. Jika punya repositori GitHub latihan, kamu dapat mengerjakan padanan antarmukanya di repositori tersebut.

Issue menjelaskan kebutuhan atau masalah, langkah reproduksi, dan kriteria penerimaan. Pull request mengusulkan penggabungan dari branch sumber ke branch tujuan. Reviewer membaca perubahan, bukti uji, dan dampaknya. Tag menamai revisi Git, sedangkan release GitHub bisa menambahkan catatan dan aset pada tag.

## Model mental — Arah usulan dan bukti perubahan

Issue menjawab masalah pengguna dan kondisi selesai. PR menghubungkan perubahan yang dapat dibaca dengan issue serta bukti uji. Tentukan base sebagai tujuan dan compare sebagai cabang usulan. Bila base salah, daftar perubahan bisa memakai basis yang berbeda dan review dapat menilai bagian yang keliru. Catat keduanya sebelum melihat diff.

Merge commit mempertahankan jejak dua cabang. Squash menyatukan perubahan menjadi satu commit baru di cabang tujuan. Rebase memutar ulang commit pada basis baru dan menghasilkan ID commit baru. Pada lab, gambar contoh tiga commit pendek sebelum memilih. Hubungkan alasan pemilihan dengan kebutuhan review, bisect, dan pemulihan. Untuk membalik commit biasa yang telah disepakati bersama, buat commit pembalik dengan `git revert` dan verifikasi isi serta riwayat. [Git revert](https://git-scm.com/docs/git-revert).

## Tutorial kecil — Tulis perubahan yang bisa ditinjau

1. Tulis issue lokal `ISSUE-SAYA.md` di luar repo percobaan. Pengguna belum tahu cara memeriksa hasil setelah mengikuti satu langkah. Tetapkan satu kriteria yang bisa diuji, misalnya panduan menyebut perintah dan hasil yang diharapkan.
2. Buat branch `perjelas-panduan`, ubah hanya panduan dan commit. Dari branch ini jalankan `git diff main...HEAD`. Tiga titik menunjukkan perubahan dari leluhur bersama sampai `HEAD`. `git log main..HEAD --oneline` menunjukkan commit yang dapat dijangkau dari `HEAD` dan belum dari `main`.
3. Buat draf `REVIEW-SAYA.md` berisi masalah, perbaikan, perintah pengujian, dan batas. Pada GitHub nama branch `main` adalah base dan branch fitur adalah compare. Bagian Files changed menampilkan diff dan Checks menampilkan status validasi.
4. Perankan reviewer. Tulis satu komentar tentang perilaku yang belum terbukti dan sarankan cara mengujinya. Tambah bukti atau satu commit koreksi, baca ulang diff, lalu simulasikan persetujuan. Saat perubahan digabung, catat pilihan merge, squash atau rebase dan dampaknya pada riwayat.

**Debugging** · Periksa kasus base terbalik. Bandingkan diff dan daftar commit sebelum memutuskan cabang yang dituju. Bila tes belum ada, tulis status itu secara eksplisit dalam draf.

**Mandiri** · Rancang satu issue bug dan satu issue dokumentasi. Kerjakan salah satunya di branch terpisah, simulasikan satu permintaan perubahan, lalu buat draf catatan rilis yang merujuk tag dan bukti pemeriksaan. Selesai jika pembaca lain dapat mengulang cek, mencari perubahan di diff, dan memahami keputusan penggabungan.

Dari akar akademi, `bash 07-git-dan-github/04-review/contoh.sh` menampilkan satu berkas dan satu commit usulan. Periksa dengan `node --test 07-git-dan-github/04-review/uji.test.mjs`.

**Langkah berikutnya** · [Mini Project — Dua kontributor](../05-mini-project.md).

**Rujukan** · [R90](../../.internal/research/REFERENSI.md#r90), [R91](../../.internal/research/REFERENSI.md#r91).
