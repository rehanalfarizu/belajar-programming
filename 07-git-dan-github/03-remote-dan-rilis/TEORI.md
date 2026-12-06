# 07.03 — Gunakan remote dan tag lokal

**Prasyarat** · [07.02](../02-branch-dan-konflik/TEORI.md). Pakai repositori lab baru untuk mengikuti langkah.

Remote adalah nama lokal untuk alamat repositori lain. Push memperbarui ref remote. Fetch memperoleh objek dan ref tanpa langsung menyatukan perubahan ke cabang aktif. Cabang seperti `origin/main` mencatat posisi remote terakhir yang ditemukan. Tag memberi nama versi tertentu dan biasanya dibiarkan menunjuk commit yang sama.

## Tutorial kecil — Bandingkan sebelum dan sesudah fetch

Buat repositori pusat bare dalam folder baru berisi jalur `pusat.git`. Bare menyimpan objek dan riwayat tanpa working tree. Siapkan lab dengan satu commit berisi `Versi awal` di `catatan.txt`, lalu jalankan:

```sh
pusat_git=$(mktemp -d)
git init --bare --initial-branch=main "$pusat_git/pusat.git"
git remote add origin "$pusat_git/pusat.git"
git push -u origin main
git clone "$pusat_git/pusat.git" "$pusat_git/pemeriksa"
```

Di lab pertama tambahkan `Versi rilis` ke `catatan.txt`, commit, buat `git tag -a v0.1.0 -m 'Rilis latihan'` dan push nama cabang serta tag dengan `git push origin main v0.1.0`. Beralih dengan `cd "$pusat_git/pemeriksa"`, jalankan `git fetch --tags origin`, lalu bandingkan `git show HEAD:catatan.txt` dengan `git show origin/main:catatan.txt`. Setelah melihat perbedaan, integrasikan `git merge --ff-only origin/main`. Mode `--ff-only` menolak merge saat tidak mungkin hanya memajukan penunjuk.

## Praktik dan diagnosis

Buat cabang fitur dan push dengan `git push -u origin nama-cabangmu`. Buktikan repo kedua bisa melihat cabang sesudah fetch. Jika push ditolak, catat pesan, cek `git remote -v` dan `git log --all --oneline --graph`. Di latihan berikutnya, buat dua clone dan buktikan push pada salah satu clone dapat tertinggal ketika clone lain lebih dahulu memperbarui remote. Integrasikan perubahan di lab setelah meninjau.

Dari akar akademi, `bash 07-git-dan-github/03-remote-dan-rilis/contoh.sh` memperlihatkan snapshot awal pada `HEAD` sebelum integrasi dan versi rilis melalui tag. Selesai jika kamu bisa membuktikan urutan push, fetch, integrasi, serta lokasi versi bertag. Uji contoh dengan `node --test 07-git-dan-github/03-remote-dan-rilis/uji.test.mjs`.

**Langkah berikutnya** · [07.04 — Siapkan review kontribusi](../04-review/TEORI.md).

**Rujukan** · [R90](../../.internal/research/REFERENSI.md#r90), [R91](../../.internal/research/REFERENSI.md#r91).
