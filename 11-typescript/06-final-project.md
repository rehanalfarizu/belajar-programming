# Final Project — Kontrak peminjaman yang dapat dipercaya

Sebuah halaman inventaris menerima record peminjaman dari loader yang bertipe `unknown`. Buat modul `11-typescript/peminjaman-saya` dengan model tipe, validasi, adaptor JS lama, tampilan, dan pengujian. Gunakan Node.js dan `tsc` tanpa mengandalkan cast untuk menerima data luar.

- Record sah punya `id` string tidak kosong, `title` string, `copies` bilangan bulat aman nonnegatif, dan status `available` atau `reserved`.
- Validasi memberi union terdiskriminasi. Kegagalan membawa alasan, sedangkan sukses membawa nilai tervalidasi. Buat tipe ringkas untuk tampilan dan tipe perubahan yang mengecualikan id.
- Tunjukkan helper generic yang bisa dipakai pada lebih dari satu record. Gunakan deklarasi modul untuk satu helper `.mjs` lokal. Jaga kontrak deklarasi dengan tes runtime.
- Uji dua record sah termasuk copies nol, `null`, string pada `copies`, status tak dikenal, dan pembaruan id. Sertakan satu kesalahan compiler yang dapat dipancing serta satu kasus data yang gagal walaupun kode diperiksa.

Selesaikan model dan tes batas lebih dulu, lalu tulis adaptor dan demo. Rubrik menilai kesesuaian kontrak, guard benar, penggunaan union dan generic yang beralasan, diagnostic dan tes yang bisa diulang, serta dokumentasi keputusan. Catat bantuan dan bukti independen di [jurnal](../30-progres-belajar/JURNAL.md).

**Langkah berikutnya** · [Modul 12 — Frontend engineering](../12-frontend-engineering/00-panduan.md).
