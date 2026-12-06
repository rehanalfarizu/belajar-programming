# 29.02 — Portofolio dan technical English

**Prasyarat** · [29.01](../01-lowongan-dan-bukti/TEORI.md) dan [Git/GitHub](../../07-git-dan-github/00-panduan.md).

Reviewer membutuhkan perintah yang bekerja, masalah yang jelas, trade-off, dan jejak kontribusi. README teknis menerangkan tujuan, batas, versi runtime, langkah tes, demo, penerimaan dan pemulihan. Dokumentasi bahasa Inggris memakai istilah konsisten, kalimat aktif, dan detail yang bisa diulang.

## Bangun pengantar Inggris

Bandingkan “We made the stock system better” dengan “The inventory API records a stock movement and its ledger entry in one transaction. Run the integration test against an empty fixture database.” Lacak siapa bertindak, apa hasilnya dan bagaimana memeriksa. Jangan pakai “real-time”, “secure” atau “scalable” sebagai klaim tanpa definisi dan bukti yang tersedia.

## Praktik terbimbing

Buat README publik di salinan, pilih dua screenshot sintetis bila kamu sudah menjalankan UI, dan tambahkan demo lima menit. Dalam bahasa Inggris, tulis `setup`, `expected output`, `known limitation` dan `recovery`. Buat pula laporan bug dengan `steps to reproduce`, `expected`, `actual` dan `environment`. Jalankan sendiri instruksi dari direktori kosong, lalu minta reviewer mengikuti instruksi tanpa bantuan.

## Latihan mandiri dan evaluasi

Tulis satu ADR singkat dalam dua bahasa dan jelaskan istilah `readiness`, `transaction`, `rollback`, dan `fixture` dengan contoh yang benar. Bila reviewer berhenti, periksa prasyarat, folder, versi dan contoh input. Jalankan `node --test 29-persiapan-karier/lab/uji.test.mjs` untuk mekanisme bukti. Rujukan [rekayasa](../../.internal/research/REFERENSI.md#r19) dan [Markdown](../../.internal/research/REFERENSI.md#r53).

**Langkah berikutnya** · [29.03 — Kolaborasi, estimasi dan klien](../03-kolaborasi-dan-klien/TEORI.md).
