# 07.01 — Bedakan snapshot dan perubahan lokal

**Prasyarat** · [Modul 06](../../06-struktur-data-dan-big-o/EVALUASI.md) dan terminal macOS. Kegiatan berlangsung dalam repositori buatanmu di folder sementara.

## Pahami tiga tempat

Working tree adalah berkas yang terlihat di editor. Staging area atau index menyimpan versi yang sudah kamu pilih untuk commit. `HEAD` menunjuk commit yang sedang digunakan. `git diff` membandingkan working tree dengan index. `git diff --cached` membandingkan index dengan commit aktif. Perintah `git add` mengambil keadaan berkas pada saat perintah dijalankan.

## Model mental — Berkas, index, commit, dan referensi

Git menyimpan snapshot yang dapat ditelusuri melalui commit. Commit membawa referensi ke pohon isi, induk, penulis, dan pesan. Cabang memiliki nama yang menunjuk ke commit. `HEAD` biasanya menunjuk cabang aktif. Saat membuka commit langsung, `HEAD` dapat berada dalam keadaan detached. Untuk kegiatan awal, kerjakan pada branch lab agar commit baru dapat ditemukan kembali dari nama cabang.

| Status pendek | Index terhadap commit | Working tree terhadap index |
| --- | --- | --- |
| `??` | Belum tercatat | Berkas baru terlihat |
| `A ␠` | Penambahan siap disimpan | Isi sama dengan versi yang disiapkan |
| `␠M` | Belum ada perubahan disiapkan | Editor menyimpan perubahan |
| `MM` | Ada perubahan yang disiapkan | Editor juga menyimpan perubahan tambahan |

`␠` menandai spasi agar dua kolom mudah dibaca. Lakukan prediksi sebelum menjalankan perintah dan cocokkan isi berkas dengan `git diff` dan `git diff --cached`. Jika ingin mengecualikan berkas build, `.gitignore` biasanya memengaruhi berkas yang belum dilacak. Uji file baru dan satu file lab yang sudah pernah masuk commit. [Git status](https://git-scm.com/docs/git-status).

## Tutorial kecil — Simpan satu versi

Jalankan perintah satu per satu. `$(...)` mengambil keluaran perintah di dalamnya, dan kutip mengamankan nama folder yang mungkin mengandung spasi. `mktemp -d` membuat folder kosong unik. `--initial-branch=main` menetapkan nama cabang awal.

```sh
ruang_git=$(mktemp -d)
cd "$ruang_git"
git init --initial-branch=main
git config --local user.name 'Pelajar Lab'
git config --local user.email 'pelajar@example.invalid'
printf '%s\n' 'Awal' > catatan.txt
git status --short
git add catatan.txt
git diff --cached
git commit -m 'Simpan catatan awal'
```

Sebelum `add`, status memperlihatkan `?? catatan.txt`. Sesudahnya, `A` di kolom pertama berarti penambahan sudah disiapkan. Setelah commit, `git status --short` tanpa keluaran berarti working tree bersih. `git show HEAD:catatan.txt` membaca versi yang disimpan, dan `git log --oneline` menampilkan riwayat ringkas.

## Praktik dan debugging

Tambahkan satu baris ke `catatan.txt`, lakukan `git add`, lalu tambahkan baris kedua. Jalankan dua jenis diff. Prediksi baris mana yang terlihat di setiap diff. `MM` berarti versi untuk commit dan versi editor sama-sama berbeda terhadap pembandingnya. Uji `git restore --staged catatan.txt` pada lab ini dan buktikan bahwa isi working tree masih ada. Siapkan lagi berkas, commit, lalu baca kedua snapshot.

**Mandiri** · Buat satu berkas `jadwal.txt`, simpan dua commit, dan tunjukkan contoh perubahan belum disiapkan sesudah commit kedua. Pada lab yang sama tambahkan `.gitignore` berisi `sementara.log`, buat file tersebut, dan gunakan `git status --short --ignored` untuk membuktikan `!! sementara.log`. Jika status berbeda, periksa `git rev-parse --show-toplevel` dan kedua diff sebelum mengubah apa pun. Selesai jika kamu bisa menunjuk bukti keadaan setiap baris.

Dari akar akademi, `bash 07-git-dan-github/01-snapshot/contoh.sh` memperlihatkan status `MM` dan dua diff numerik dengan satu baris tambahan. Pemeriksaan contoh tersedia dengan `node --test 07-git-dan-github/01-snapshot/uji.test.mjs`.

**Langkah berikutnya** · [07.02 — Selesaikan konflik cabang](../02-branch-dan-konflik/TEORI.md).

**Rujukan** · [R90](../../.internal/research/REFERENSI.md#r90).
