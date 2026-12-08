# 07.03 — Gunakan remote dan tag lokal

**Prasyarat** · [07.02](../02-branch-dan-konflik/TEORI.md). Pakai repositori lab baru untuk mengikuti langkah.

Remote adalah nama lokal untuk alamat repositori lain. Push memperbarui ref remote. Fetch memperoleh objek dan ref tanpa langsung menyatukan perubahan ke cabang aktif. Cabang seperti `origin/main` mencatat posisi remote terakhir yang ditemukan. Tag memberi nama versi tertentu dan biasanya dibiarkan menunjuk commit yang sama.

## Model mental — Upstream, nama remote, dan revisi rilis

`main` adalah cabang lokal. `origin/main` adalah referensi lokal terhadap posisi remote terakhir yang diketahui. Cabang dapat mempunyai upstream sehingga status bisa menampilkan ahead dan behind setelah fetch. Angka itu menjelaskan jumlah commit yang dapat dijangkau hanya dari salah satu sisi. Pesan push ditolak karena non-fast-forward berarti ref remote telah maju ke riwayat yang belum menjadi leluhur dari revisi yang kamu kirim.

Prediksi keadaan pada tiga titik. Sebelum fetch, referensi lokal remote dapat tertinggal. Setelah fetch, `origin/main` bergerak sementara `HEAD` tetap. Setelah integrasi fast-forward, keduanya bertemu. Catat `git status -sb`, `git log --oneline HEAD..origin/main`, dan arah perubahan. Catat pula bahwa tag anotasi memiliki metadata rilis dan menunjuk revisi yang dipilih. Buktikan tag di clone pembaca.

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
