# 17.02 — Periksa kontrak antarlayer

**Prasyarat** · [17.01](../01-unit-dan-kasus/TEORI.md) dan [HTTP Modul 13](../../13-backend-engineering/01-http-dan-express/TEORI.md).

## Tutorial kecil — Uji dengan antarmuka HTTP

Buat satu route yang memanggil fungsi sisa kapasitas, lalu serialisasikan hasil JSON. Kaitkan loader sebagai parameter agar bisa memakai fixture deterministik. Saat menguji, server mendengarkan port `0` sehingga OS memilih port kosong. Tutup koneksi setelah test. Uji status, Content-Type, dan bentuk badan dari Fetch sebagai konsumen. Graph pemanggilan berupa loader → aturan jumlah → adapter HTTP → klien. Tes unit saja tidak memeriksa serialisasi dan pemetaan status.

Mulai dengan loader sah berkursi nol sisa. Tambah fixture loader yang mengembalikan string dan loader yang melempar. [Server pembanding](status.mjs) memberi 200 untuk nol, 502 untuk bentuk sumber tidak sah, dan 503 jika sumber tidak tersedia. Pada kasus terakhir, implementasi tetap menyimpan rincian error sebagai masalah internal. Cocokkan dengan tabel harapan sebelum membaca hasil.

## Tutorial kecil — Simpan regresi melalui kontrak

Di salinan, ubah `if (result === null)` menjadi `if (!result)`. Jalankan satu tes 200 untuk nol dan tangkap 502 yang keliru. Pulihkan baris, pastikan dua kasus gagal tetap benar, dan tambahkan test 404 untuk path lain. Tes integrasi menguji beberapa bagian bersama, sedangkan tes kontrak menegaskan harapan konsumen pada batas. Kontrak layanan sungguhan juga dapat berasal dari OpenAPI atau fixture yang disepakati. Pakai data lokal dan hindari ketergantungan waktu atau jaringan luar bila bukan yang sedang diuji.

**Mandiri** · Tambah fixture yang membedakan timeout aplikasi dengan data invalid. Tunjukkan cara mencegah respons error mengungkap data dari loader. Selesai jika regresi dapat ditemukan dan pulih melalui `node --test 17-testing-dan-quality/02-integrasi-dan-kontrak/uji.test.mjs`.

**Langkah berikutnya** · [17.03 — Cek kualitas yang tidak cukup dari unit test](../03-kualitas-lintas-layer/TEORI.md).

**Rujukan** · [R24](../../.internal/research/REFERENSI.md#r24), [R25](../../.internal/research/REFERENSI.md#r25).
