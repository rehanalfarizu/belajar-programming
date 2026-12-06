# 18.01 — Atur arah dependensi

**Prasyarat** · [Testing Modul 17](../../17-testing-dan-quality/05-final-project.md) dan satu contoh repository dari Modul 15.

## Tutorial kecil — Satu aturan, dua pemanggil

Tulis aturan permintaan kursi dalam `alokasi-saya.mjs`. Mulai dari fungsi yang menerima object dan menolak jumlah di luar kontrak. Pasang pemanggil CLI sederhana. Jika HTTP juga perlu memanggilnya, pertahankan fungsi, lalu beri port `tryReserve` untuk menyimpan keadaan. Port menyatakan operasi atomik. Implementasi in-memory berjalan untuk fixture. Adapter database pada layanan nyata harus memakai transaksi atau constraint yang menegakkan semantik yang sama. Berikan jam dari luar supaya tes dapat memprediksi nilai.

Gambar `HTTP/CLI → use case → port` dan `adapter penyimpanan → port`. Arsitektur layered mengatur peran tampilan, aplikasi dan akses data. Feature-based menempatkan berkas menurut capability. Modular monolith menjaga batas internal dan memasangnya sebagai satu unit. Clean dan hexagonal berfokus pada arah dependensi agar aturan pusat dapat diuji tanpa detail transport. Pada desain berorientasi domain, `Alokasi` dan `Jadwal` dapat menjadi konteks dengan bahasa serta invariant sendiri. Mulai dari batas yang lahir dari perubahan nyata.

Jalankan `node 18-software-architecture/01-batas-dan-adapter/alokasi.mjs` untuk melihat satu penerimaan dan satu penolakan kapasitas. Untuk latihan, tukar adapter dengan fake yang merekam pemanggilan. Buktikan data invalid tidak menyentuh port dan retry identik tidak mengurangi kapasitas dua kali. **Selesai jika** `node --test 18-software-architecture/01-batas-dan-adapter/uji.test.mjs` lulus dan diagram menunjukkan pemilik aturan.

**Langkah berikutnya** · [18.02 — Tangani publikasi dan data terlambat](../02-data-dan-kegagalan/TEORI.md).

**Rujukan** · [R19](../../.internal/research/REFERENSI.md#r19), [gaya arsitektur Microsoft](https://learn.microsoft.com/en-us/azure/architecture/guide/architecture-styles/).
