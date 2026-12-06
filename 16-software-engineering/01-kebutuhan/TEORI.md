# 16.01 — Ubah kebutuhan menjadi bukti penerimaan

**Prasyarat** · [Final Project Modul 15](../../15-fullstack-engineering/04-final-project.md) dan [Git](../../07-git-dan-github/00-panduan.md).

## Tutorial kecil — Hentikan penebakan sebelum implementasi

Relawan mengatakan “pengunjung boleh memesan selama tersedia”. Tanyakan siapa pengunjung, apa itu satu pemesanan, batas minimum dan maksimum, siapa yang dapat mengubah kapasitas, dan kapan hasil dianggap salah. Ambil satu irisan. Pemesanan harus bilangan bulat positif, dapat diterima tepat di batas kapasitas, dan total berdasarkan biaya per kursi. Kapasitas dan biaya sudah divalidasi pada sumber data. Jika jumlah nol, hasil alasan `jumlah`; jika meminta lebih dari kapasitas, alasan `kapasitas`.

Buat tabel masukan dan harapan untuk 0, 3 dan 4 saat kapasitas 3. Ketik fungsi dalam file `kutip-saya.mjs` dengan satu guard dahulu. Simpan dan uji nol. Tambahkan guard kapasitas, lalu cabang sukses. Pakai [kontrak pembanding](kontrak.mjs) setelah memenuhi kasus. `node 16-software-engineering/01-kebutuhan/kontrak.mjs` menghasilkan dua penolakan dan satu penerimaan dalam urutan input, dengan 3 diterima dan total 6000.

SDLC menghubungkan pemahaman masalah, desain, implementasi, pengujian, serah terima, operasi, dan pemeliharaan. Dalam iterasi kecil, satu hasil diuji sebelum kebutuhan berikutnya ditambahkan. Kontrak fungsional menjelaskan perilaku. Kebutuhan kualitas berisi batas atau ukuran, misalnya “respons pada fixture lokal dapat diperiksa pada ukuran 100 pemesanan” beserta lingkungan, input dan metode.

**Mandiri** · Ubah kebutuhan menjadi pemesanan dengan biaya kelompok. Tuliskan kasus ambigu tepat pada batas diskon, tetapkan keputusan, dan tunjukkan cara menolaknya melalui tes jika aturan berubah. **Selesai jika** setiap aturan punya bukti penerimaan dan perubahan kontrak dapat ditelusuri melalui kebutuhan dan test. Uji pembanding `node --test 16-software-engineering/01-kebutuhan/uji.test.mjs`.

**Langkah berikutnya** · [16.02 — Perbaiki struktur tanpa mengubah kontrak](../02-refactoring/TEORI.md).

**Rujukan** · [R19](../../.internal/research/REFERENSI.md#r19).
