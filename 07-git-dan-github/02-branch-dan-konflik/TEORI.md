# 07.02 — Selesaikan konflik cabang

**Prasyarat** · [07.01 dan lab Git sementara](../01-snapshot/TEORI.md). Gunakan repositori sementara sendiri.

Cabang adalah penunjuk yang bergerak saat commit baru dibuat. Dua cabang dapat berangkat dari commit yang sama dan tumbuh berbeda. Jika riwayat utama tidak berubah, merge dapat memajukan penunjuk secara langsung. Jika sejarah bercabang, merge menggabungkan perubahan terhadap nenek moyang bersama.

## Model mental — Bandingkan tiga snapshot

Merge tiga arah memakai basis bersama serta keadaan dua cabang yang berkembang dari sana. Pada contoh, basis dan dua hasil memiliki jam berbeda pada baris yang sama. Jika hanya satu sisi yang mengubah baris itu, Git umumnya menerapkan perubahan itu. Jika kedua sisi memberi tujuan berbeda, alat tidak dapat memilih kebutuhan pengelola.

Fast-forward memindahkan branch saat semua commit yang sudah ada merupakan leluhur dari tujuan. Merge commit menautkan dua induk ketika kedua sisi perlu digabungkan. Sebelum mencoba, uji `git status --short` di lab. Jika muncul konflik, baca ketiga versi sebelum memutuskan. `git diff --name-only --diff-filter=U` menampilkan nama path yang belum selesai. Setelah dipilih dan ditulis ulang, periksa isi akhir serta perubahan yang disiapkan. [Git merge](https://git-scm.com/docs/git-merge).

## Tutorial kecil — Reproduksi konflik pada satu baris

Pada `main`, buat commit yang menyimpan `Waktu: 09.00` di `catatan.txt`. Ketik `git switch -c fitur` dan commit perubahan jam menjadi `10.00`. Kembali melalui `git switch main`, ubah jam ke `08.00`, dan commit. Prediksi apa yang terjadi ketika menjalankan `git merge fitur`. Ketiga snapshot menjelaskan konflik karena dua cabang mengubah baris dasar yang sama.

Periksa `git status --short` dan buka berkas. Penanda `<<<<<<<`, `=======`, dan `>>>>>>>` memisahkan usulan sisi yang berbeda. Pilih waktu pertemuan `08.30` sebagai satu hasil yang disepakati, tulis satu baris, lalu jalankan:

```sh
git add catatan.txt
git commit -m 'Sepakati waktu'
git log --all --graph --oneline
git show HEAD:catatan.txt
```

Pemeriksaan akhir melihat satu hasil `Waktu: 08.30`, tanpa penanda konflik. `git rev-list --parents -n 1 HEAD` menunjukkan hash commit saat ini dan dua induknya untuk merge ini. Jika perlu mengulang dari awal, `git merge --abort` membatalkan percobaan merge yang masih berlangsung pada lab yang dimulai bersih.

## Praktik mandiri

Ulangi dengan dua berkas: satu diubah pada tiap cabang. Prediksi apakah konflik masih muncul. Catat perbedaan dengan eksperimen pertama. Buat satu perubahan keliru setelah merge dan commit. Gunakan `git revert HEAD` untuk membuat commit pembalik. Periksa bahwa perubahan dibalik dan riwayat bisa ditelusuri.

Dari akar akademi, `bash 07-git-dan-github/02-branch-dan-konflik/contoh.sh` menghasilkan status `UU`, hasil revisi, dan jumlah induk. Selesai jika bukti berisi keadaan konflik, hasil perbaikan, dan riwayat. Jalankan `node --test 07-git-dan-github/02-branch-dan-konflik/uji.test.mjs` untuk mengulang pemeriksaan contoh.

**Langkah berikutnya** · [07.03 — Gunakan remote dan tag lokal](../03-remote-dan-rilis/TEORI.md).

**Rujukan** · [R90](../../.internal/research/REFERENSI.md#r90).
