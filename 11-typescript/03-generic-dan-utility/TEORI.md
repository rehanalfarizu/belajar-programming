# 11.03 — Pertahankan tipe dengan generic

**Prasyarat** · [11.02](../02-kontrak-struktural/TEORI.md).

## Tutorial kecil — Satu operasi untuk lebih dari satu tipe

Buat `field-saya.mts`. Ketik `function identity<T>(input: T): T { return input }`, lalu uji dengan angka dan teks. `<T>` mendeklarasikan parameter tipe. Compiler dapat menyimpulkan `T` dari masukan. Bandingkan dengan parameter `unknown`. Bentuk generic mempertahankan hubungan tipe masukan dan hasil.

Bangun `getField<T, Key extends keyof T>(value: T, key: Key): T[Key]`. `keyof` membentuk himpunan nama properti yang diketahui dan `extends` membatasi pilihan `Key`. `T[Key]` adalah tipe nilai pada properti itu. Pada benda `{ title: "Memo", count: 2 }`, prediksi tipe untuk kunci `count`. Uji typo kunci pada percobaan dan lihat compiler menolaknya.

## Tutorial kecil — Turunkan bentuk masukan edit

Buat tipe artikel dengan id tetap, judul, dan status draft. `Pick` memilih kumpulan field, `Partial` membuat field yang dipilih opsional, dan `Readonly` membatasi penulisan melalui tipe. Gunakan `Partial<Pick<Article, "title" | "draft">>` untuk edit. Pilih field secara eksplisit agar pembaruan tidak menerima id. Di batas runtime, data dari formulir tetap perlu disaring.

Jalankan `node 11-typescript/03-generic-dan-utility/contoh.mts`. Prediksi baris `a` dan `Agenda`. Tambah edit kosong dan cek judul asli. **Mandiri** · Buat bentuk ringkas dan bentuk edit untuk profil fiktif, lalu buktikan bahwa satu kunci salah dan satu perubahan id ditolak compiler. Selesai jika kamu dapat menelusuri hasil tipe dan batas validasi runtime. Periksa fixture dengan `node --test 11-typescript/03-generic-dan-utility/uji.test.mjs`.

**Langkah berikutnya** · [11.04 — Publikasikan kontrak modul lokal](../04-modul-dan-deklarasi/TEORI.md).

**Rujukan** · [R28](../../.internal/research/REFERENSI.md#r28).
