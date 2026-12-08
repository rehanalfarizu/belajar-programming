# 11.03 — Pertahankan tipe dengan generic

**Prasyarat** · [11.02](../02-kontrak-struktural/TEORI.md).

## Model mental — Lacak hubungan tipe, lalu cek data nyata

Generic mempertahankan hubungan yang lebih sempit dari tipe umum. Dengan `T` yang disimpulkan dari objek, `Key extends keyof T` mengikat kunci pada nama properti yang dapat dibaca. `T[Key]` membawa tipe hasil sesuai kunci. Untuk `{ title: 'Memo', count: 2 }`, kunci `'count'` menghasilkan `number`. Kunci `'title'` menghasilkan `string`. Jika pembaca mengirim string yang belum diketahui, periksa nilainya sebelum memperlakukannya sebagai kunci sah.

Utility type membentuk kontrak lain pada waktu pemeriksaan. Mulai dari `Article`, gunakan `Pick` untuk memilih field yang bisa diedit, lalu `Partial` agar setiap field terpilih opsional. Tulis tes untuk edit kosong dan edit judul. Pada salinan, coba memasukkan ID. Bandingkan diagnostik pada literal dengan data yang berasal dari JSON. Data runtime masih memerlukan penghapusan atau penolakan field yang tidak sah sesuai kebijakan. Hindari menambah generic untuk fungsi yang selalu menerima satu tipe tetap.

## Tutorial kecil — Satu operasi untuk lebih dari satu tipe

Buat `field-saya.mts`. Ketik `function identity<T>(input: T): T { return input }`, lalu uji dengan angka dan teks. `<T>` mendeklarasikan parameter tipe. Compiler dapat menyimpulkan `T` dari masukan. Bandingkan dengan parameter `unknown`. Bentuk generic mempertahankan hubungan tipe masukan dan hasil.

Bangun `getField<T, Key extends keyof T>(value: T, key: Key): T[Key]`. `keyof` membentuk himpunan nama properti yang diketahui dan `extends` membatasi pilihan `Key`. `T[Key]` adalah tipe nilai pada properti itu. Pada benda `{ title: "Memo", count: 2 }`, prediksi tipe untuk kunci `count`. Uji typo kunci pada percobaan dan lihat compiler menolaknya.

## Tutorial kecil — Turunkan bentuk masukan edit

Buat tipe artikel dengan id tetap, judul, dan status draft. `Pick` memilih kumpulan field, `Partial` membuat field yang dipilih opsional, dan `Readonly` membatasi penulisan melalui tipe. Gunakan `Partial<Pick<Article, "title" | "draft">>` untuk edit. Pilih field secara eksplisit agar pembaruan tidak menerima id. Di batas runtime, data dari formulir tetap perlu disaring.

Jalankan `node 11-typescript/03-generic-dan-utility/contoh.mts`. Prediksi baris `a` dan `Agenda`. Tambah edit kosong dan cek judul asli. **Mandiri** · Buat bentuk ringkas dan bentuk edit untuk profil fiktif, lalu buktikan bahwa satu kunci salah dan satu perubahan id ditolak compiler. Selesai jika kamu dapat menelusuri hasil tipe dan batas validasi runtime. Periksa fixture dengan `node --test 11-typescript/03-generic-dan-utility/uji.test.mjs`.

**Langkah berikutnya** · [11.04 — Publikasikan kontrak modul lokal](../04-modul-dan-deklarasi/TEORI.md).

**Rujukan** · [R28](../../.internal/research/REFERENSI.md#r28).
