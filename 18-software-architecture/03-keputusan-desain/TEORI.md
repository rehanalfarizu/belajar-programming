# 18.03 — Evaluasi pilihan arsitektur

**Prasyarat** · [18.02](../02-data-dan-kegagalan/TEORI.md).

Sebuah tim empat orang menjaga aplikasi pemesanan. Target awalnya 20 permintaan per detik dan larangan oversell. Dashboard boleh tertinggal beberapa detik. Tulis alur utama, SLO latensi, kepemilikan data, batas izin dan kebutuhan recovery. Estimasikan kebutuhan dari permintaan, ukuran payload, retensi dan antrean. Gunakan angka asumsi yang ditandai, bukan klaim benchmark.

Bandingkan satu deployment berlapis, modular monolith dengan worker, dan microservices. Buat daftar data yang dibaca serta ditulis, constraint, aturan recovery, serta deployment per pilihan. Jalankan [tes port](../01-batas-dan-adapter/uji.test.mjs) dan [tes proyeksi](../02-data-dan-kegagalan/uji.test.mjs). Keduanya membuktikan dua bagian kontrak yang berbeda, bukan kapasitas produksi.

Buat ADR dengan konteks, dua opsi, keputusan, konsekuensi, dan tanda yang memicu tinjauan ulang. Latih diagram komponen dengan arah data, batas jaringan, lokasi otorisasi, dan tempat observability. Atur timeout, retry terbatas, dan kebijakan limpahan berdasarkan bukti. Pikirkan migrasi schema yang dapat dilakukan sambil melewati dua versi aplikasi.

Buat keputusan dengan [bukti kebutuhan dan biaya pilihan desain](PILIHAN-DESAIN.md). Kerjakan [studi pattern](PATTERN.md) untuk membandingkan bentuk kode sederhana dan pilihan struktural, perilaku, akses data, serta keandalan.

**Mandiri** · Uji satu skenario worker tertinggal. Tentukan apakah kolom status boleh ditampilkan atau harus menunjukkan keterlambatan. Pilih metrik untuk mengukur dan titik verifikasi. **Selesai jika** desain menunjukkan invariant, cara gagal, biaya operasi, dan keputusan yang dapat dibalik. Jalankan `node --test 18-software-architecture/02-data-dan-kegagalan/uji.test.mjs`.

**Langkah berikutnya** · [Mini Project — Putuskan batas pemesanan](../04-mini-project.md).

**Rujukan** · [R19](../../.internal/research/REFERENSI.md#r19), [gaya arsitektur Microsoft](https://learn.microsoft.com/en-us/azure/architecture/guide/architecture-styles/).
