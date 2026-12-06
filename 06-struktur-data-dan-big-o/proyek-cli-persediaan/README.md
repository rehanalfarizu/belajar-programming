# Proyek A — CLI persediaan

Operator ingin mencari stok satu barang dari berkas inventaris fiktif tanpa membuka spreadsheet. Gunakan satu berkas JavaScript terlebih dahulu. Pilih pemisahan fungsi atau modul ketika aturan mulai dipakai dari lebih dari satu tempat atau tes membutuhkannya.

**Prasyarat** · [Pencarian](../01-pencarian/TEORI.md), [Big O](../03-big-o/TEORI.md), [JSON](../../05-javascript-lanjutan/02-json/TEORI.md), [error](../../05-javascript-lanjutan/03-penanganan-error/TEORI.md), dan [argumen dan status shell](../../21-infrastruktur-dan-networking/01-argumen-shell/TEORI.md).

## Kontrak

Antarmuka menerima dua argumen, path berkas lokal dan kode barang peka huruf besar-kecil. Gunakan `process.argv.slice(2)` untuk memisahkan argumen pengguna dari nama runtime dan file skrip. Dataset adalah array objek dengan `code` dan `name` berupa string tidak kosong setelah trim, serta `stock` bilangan bulat aman nonnegatif. Kode harus unik dan perbandingan memakai teks kode asli. Tangani daftar kosong. Gunakan pembacaan UTF-8 dengan API bawaan Node. Jangan mengubah berkas input.

| Keadaan | Stdout | Stderr | Status |
| --- | --- | --- | --- |
| Barang ditemukan | Satu objek JSON dengan code, name dan stock | Kosong | 0 |
| Berkas tidak terbaca atau isi tidak memenuhi kontrak | Kosong | `Data inventaris tidak valid` | 1 |
| Jumlah argumen salah atau kode kosong setelah trim | Kosong | `Gunakan path berkas dan kode barang` | 2 |
| Data sah dan kode absen | Kosong | `Kode barang tidak ditemukan` | 3 |

Buka [starter](persediaan.mjs) dan [dataset](contoh.json). Untuk kode A01 harapkan objek dengan nama Buku dan stok 6.

```sh
node 06-struktur-data-dan-big-o/proyek-cli-persediaan/persediaan.mjs 06-struktur-data-dan-big-o/proyek-cli-persediaan/contoh.json A01
node --test 06-struktur-data-dan-big-o/proyek-cli-persediaan/persediaan.test.mjs
```

## Milestone

1. Catat contoh normal dan empat bentuk kegagalan. Tulis alur argumen → baca → parse → validasi → cari → keluaran. Buat pencarian linear dan jalankan tes.
2. Reproduksi satu kegagalan di VS Code. Periksa bagaimana informasi error mengalir dari parsing atau validasi ke pesan CLI. Simpan penyebab dan perbaikan di jurnal.
3. Buat data sintetis untuk pencarian berulang. Pisahkan waktu memuat dan validasi dari waktu mencari. Perkirakan berapa kali pencarian diperlukan agar membangun `Map` membantu. Gunakan [cara mengukur di 06.03](../03-big-o/TEORI.md) dan catat CPU, versi Node, ukuran data, median, serta batas pengukuran memori. Validasi satu skenario pencarian saja juga.
4. Tambahkan satu tes perilaku, misalnya stok nol atau kode mirip dengan kapitalisasi lain. Tulis catatan Markdown berisi perintah demo, hasil tes, dan keputusan. Jika pemindaian cukup untuk pemanggilan sekali, jelaskan keuntungan mempertahankannya.

**Evaluasi** · Tunjukkan hasil normal dan dua kegagalan, jelaskan parsing versus validasi, bandingkan biaya pemuatan dengan biaya pencarian, dan prediksi perubahan desain bila file dibaca berkali-kali atau data berubah menjadi layanan bersama.

**Lanjut** · [Peta fase 3](../../.internal/PETA-KURIKULUM.md#peta-kurikulum) mencatat pekerjaan Git dan struktur data yang masih disiapkan. Bukti latihan disimpan di [jurnal](../../30-progres-belajar/JURNAL.md).
