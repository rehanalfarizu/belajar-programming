# 11.02 — Bentuk kontrak object yang dapat dipersempit

**Prasyarat** · [11.01](../01-tipe-dan-validasi/TEORI.md).

## Tutorial kecil — Nyatakan yang diperlukan pemanggil

Buat `agenda-saya.mts` pada folder ini. Mulai dengan `interface Meeting { readonly title: string; room?: string }`. `interface` memberi bentuk yang dibutuhkan. `readonly` membatasi penugasan dari tampilan tipe itu. Tanda tanya membuat properti opsional, jadi pembacaan `room` dapat menghasilkan `undefined`.

Tulis fungsi yang menerima `Meeting` dan hanya mencetak judul. Berikan object `{ title: "Diskusi", owner: "tim" }` melalui variabel. Periksa bahwa bentuknya memenuhi kebutuhan fungsi dari properti yang tersedia. Jika menaruh properti tambahan langsung pada literal di panggilan, compiler dapat menerapkan aturan excess-property checking. Bandingkan dua kasus, lalu uji object tanpa `title`.

## Tutorial kecil — Beri penanda varian

Tambahkan tipe `Reservation` dengan dua bentuk. Bentuk `status: "confirmed"` punya `meeting`, dan bentuk `status: "waiting"` punya `position`. Simbol `|` membentuk union. Buat fungsi yang menerima union dan coba akses `position` langsung. Catat diagnostic sebelum memperbaiki akses lewat `if (reservation.status === "waiting")`. Setelah kondisi cocok, compiler hanya mempertimbangkan bentuk antrean.

Jalankan contoh `node 11-typescript/02-kontrak-struktural/contoh.mts` dari akar. Harapannya `Diskusi · belum ada ruang` dan `Antrean 2`. Pada kerja mandiri buat tipe hasil pengambilan berkas, dengan ukuran hanya pada varian tersedia dan alasan pada varian gagal. Uji kedua varian dan pastikan akses field yang tidak sesuai ditolak. **Selesai jika** kamu dapat membedakan properti opsional, bentuk tambahan yang kompatibel, dan field yang bergantung pada penanda. Cek contoh dengan `node --test 11-typescript/02-kontrak-struktural/uji.test.mjs`.

**Langkah berikutnya** · [11.03 — Pertahankan tipe dengan generic](../03-generic-dan-utility/TEORI.md).

**Rujukan** · [R28](../../.internal/research/REFERENSI.md#r28).
