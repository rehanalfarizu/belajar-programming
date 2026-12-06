# 21.01 — Baca argumen Bash dan status keluar

**Tujuan** · Pakai kutip untuk menjaga argumen dan laporkan keberhasilan atau kegagalan dengan status keluar.

**Prasyarat** · [02.01 — Temukan dan jalankan berkas](../../02-komputer-dan-terminal/01-file-dan-terminal/TEORI.md), [05.03 — Bedakan error parsing dan validasi](../../05-javascript-lanjutan/03-penanganan-error/TEORI.md), [05.07 — Bandingkan loop dengan filter dan map](../../05-javascript-lanjutan/07-pilih-dan-petakan/TEORI.md).

[Contoh](contoh.sh) · [Starter](latihan.sh) · [Tes](uji.test.mjs) · [Debugging](debug.sh)

## Pahami cara kerjanya

Shell menafsirkan perintah dan menyiapkan argumen sebelum program dipanggil. Bash adalah salah satu shell; zsh yang membuka terminalmu dapat menjalankan berkas melalui perintah `bash`. Constraint contoh memakai fitur yang berjalan juga pada Bash 3.2 di macOS. Teks shell ditafsirkan oleh Bash. Perintah bawaan seperti `printf` berjalan di shell, sedangkan perintah eksternal dapat memulai proses lain.

Ekspansi mengambil nilai dari nama seperti `$1`. Tanda kutip ganda memungkinkan ekspansi sambil mempertahankan teks hasil sebagai satu argumen di contoh ini. Tanpa kutip, hasil ekspansi parameter biasa dapat dipecah menjadi kata serta mencocokkan pola nama file. Status keluar nol menandakan berhasil. Kegagalan dapat mengembalikan status lain. Kontrak mengarahkan pesan biasa ke stdout dan pesan kesalahan ke stderr.

## Baca simbol dan lacak evaluasi

| Bagian | Peran |
| --- | --- |
| `set -- "laporan toko.txt" "stok.json"` | Menetapkan dua argumen untuk demonstrasi |
| `"$#"` / `"$1"` | Jumlah argumen dan argumen pertama |
| `"$@"` | Meneruskan masing-masing argumen sebagai argumen terpisah |
| `printf '...%s...\n' "$1"` | Mengisi placeholder dengan teks dan mengakhiri baris |
| `[ -f "$1" ]` | Menguji keberadaan berkas reguler |
| `>&2` / `exit 1` | Mengarahkan keluaran ke stderr dan mengakhiri skrip dengan status satu |

| Langkah | Nilai | Hasil |
| --- | --- | --- |
| set menetapkan parameter | Dua nama berkas | `$#` adalah 2 |
| printf membaca `"$1"` | Satu argumen dengan spasi | Satu baris utuh |
| printf membaca `"$@"` | Dua argumen | Satu baris untuk tiap nama |

Prediksi berapa baris yang akan muncul untuk pemanggilan terakhir jika kutip pembungkus pertama dihapus pada set. Catat jawaban sebelum menjalankan contoh dari akar repositori.

```sh
bash 21-infrastruktur-dan-networking/01-argumen-shell/contoh.sh
```

<details>
<summary>Periksa output setelah membuat prediksi</summary>

```text
Jumlah: 2
Pertama: laporan toko.txt
<laporan toko.txt>
<stok.json>
```

</details>

## Praktik terbimbing

Jalankan `bash -n 21-infrastruktur-dan-networking/01-argumen-shell/contoh.sh` untuk pemeriksaan sintaks. Lalu coba perubahan kutip di file percobaan. Bandingkan pemeriksaan sintaks dengan perilaku aktual.

## Latihan mandiri

Tulis skrip pemeriksa tepat satu path berkas. Untuk berkas reguler, cetak `Berkas: <path>` ke stdout dan keluar 0. Bila path tidak menunjuk berkas reguler, cetak `Berkas tidak ditemukan` ke stderr dan keluar 1. Bila jumlah argumen selain satu, cetak `Gunakan satu path berkas` ke stderr dan keluar 2. Pertahankan spasi dalam path. Skrip hanya membaca keberadaan path.

```sh
node --test 21-infrastruktur-dan-networking/01-argumen-shell/uji.test.mjs
```

Simpan perubahan sebelum menguji lagi. Tes pada starter kosong diharapkan gagal.

## Debugging

Jalankan `bash 21-infrastruktur-dan-networking/01-argumen-shell/debug.sh`. Berkas debug memecah nama file. Cari ekspansi parameter yang perlu dikutip. Verifikasi satu baris yang mempertahankan spasi. Bila gagal dengan nama yang benar, periksa path dari folder kerja dan jalankan skrip melalui bash.

## Bukti penguasaan

Coba satu nama dengan spasi, satu path absen, dan tanpa argumen. Gunakan `printf "%s\n" "$?"` segera setelah perintah untuk membaca status keluar. Jelaskan apakah satu skrip sudah cukup untuk kebutuhan ini. Catat output, penjelasan, tingkat bantuan, dan tes di [jurnal](../../30-progres-belajar/JURNAL.md).

**Penerapan** · Pengelola deployment bisa menggunakan status keluar untuk menghentikan langkah berikutnya ketika konfigurasi belum tersedia.

**Remedial** · Ulangi tabel telusur pada satu input dan ubah hanya satu bagian kode. Jika masih buntu, minta [petunjuk konseptual](../../30-progres-belajar/TUTOR.md).

**Langkah berikutnya** · [21.02 — Proses, izin dan pipeline](../02-proses-dan-izin/TEORI.md).

**Rujukan** · [R52](../../.internal/research/REFERENSI.md#r52), [R02](../../.internal/research/REFERENSI.md#r02), [R19](../../.internal/research/REFERENSI.md#r19).
