# 21.02 — Proses, izin dan pipeline

**Prasyarat** · [21.01](../01-argumen-shell/TEORI.md) dan [proses dan memori](../../02-komputer-dan-terminal/00-panduan.md).

Proses punya PID, ruang alamat virtual, file descriptor dan pemilik. Thread dalam satu proses berbagi ruang alamat. Kernel menjadwalkan kerja CPU dan menangani penantian perangkat. RSS menggambarkan bagian yang resident. I/O storage dipengaruhi media, cache, ukuran operasi, dan filesystem. SSD dan HDD berbeda pada biaya berpindah lokasi baca. Amati `ps`, `df -h` dan `du -sh` pada direktori latihan. Di Linux, tambah `free -h` dan `ps -o pid,ppid,%cpu,rss,comm`. Laporkan satuan keluaran sesuai OS.

## Bangun pipeline kecil

Buat file Bash sementara, jalankan dalam direktori kosong, dan lacak produsen serta konsumen.

~~~bash
umask 077
printf '%s\n' READY ERROR READY > 'log latihan'
printf '%s\n' 'ringkasan'
sort 'log latihan' | uniq -c
~~~

`umask` membatasi izin awal file baru. Mode `600` memberi pemilik izin baca dan tulis. Untuk direktori, bit execute mengizinkan traversal. Izin efektif memakai identitas user, group, dan aturan filesystem. Coba `ls -ld . 'log latihan'` dan `chmod 600 'log latihan'`. Prediksi perbedaan `>` dengan `>>` sebelum mencoba pada salinan.

## Praktik terbimbing dan debugging

Baca [ringkas.sh](ringkas.sh). Jejak file berpindah melalui stdin `awk`, lalu stdout menjadi stdin `sed`; pesan penggunaan memakai stderr. Bandingkan status `bash -c 'false | cat'` dengan `bash -o pipefail -c 'false | cat'`. Coba perubahan lingkungan hanya pada perintah dengan `LC_ALL=C sort ...`. Di Bash, `( cd /; pwd )` berjalan di subshell, sehingga `pwd` induk berikutnya tetap pada direktori asal. Simpan perubahan di direktori latihan.

## Latihan mandiri

Jalankan `sleep 30 &`, simpan `pid=$!`, baca `ps -p "$pid" -o pid,ppid,comm`, kirim `kill -TERM "$pid"`, lalu amati `wait "$pid"` dan `$?`. Jalankan langkah dalam shell yang sama dan gunakan PID dari proses itu. Tulis skrip kecil dengan `trap` agar proses anak dihentikan saat contoh selesai. Bandingkan servis Linux pada `systemctl --user status` dan macOS pada `launchctl list` melalui inspeksi bila tersedia. Paket berpindah melalui package manager dan versi perlu dicatat, misalnya `bash --version`; latihan tidak perlu memasang paket sistem.

## Bukti penguasaan

Jalankan `node --test 21-infrastruktur-dan-networking/02-proses-dan-izin/uji.test.mjs`. Serahkan tabel proses mulai/berhenti, jejak exit status, beda permission berkas dan direktori, dan satu cabang error yang tesnya gagal sebelum diperbaiki. Rujukan [GNU Bash](../../.internal/research/REFERENSI.md#r52) dan [metrik proses](../../.internal/research/REFERENSI.md#r22).

**Langkah berikutnya** · [21.03 — Telusuri DNS sampai HTTP](../03-jalur-koneksi/TEORI.md).
