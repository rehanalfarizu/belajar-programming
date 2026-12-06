# 29.03 — Kolaborasi, estimasi dan klien

**Prasyarat** · [29.02](../02-portofolio-dan-technical-english/TEORI.md) dan [engineering](../../16-software-engineering/00-panduan.md).

Kebutuhan adalah hasil yang dapat dibaca pengguna, task adalah satuan pelaksanaan, dan acceptance criteria menetapkan penerimaan. Estimasi harus membawa rentang, asumsi, dependensi dan batas lingkup. Jadwal bergantung pada penugasan, dependensi dan paralelisme. Jumlah jam kerja tidak otomatis berarti durasi kalender. Perubahan ruang lingkup perlu dipahami dan disetujui sebelum menjadi komitmen.

## Bangun estimasi yang bisa diperiksa

Contoh sintetis pada [estimate](../lab/karier.mjs) memakai dua task, dengan rentang 1–2 dan 2,5–5 jam. Prediksi total kerja 3,5–7 jam dan jelaskan bagaimana antrean review dapat mengubah jadwal. Bila dependency tertahan, laporkan kondisi, dampak, dua opsi yang realistis, dan keputusan yang diperlukan.

## Praktik terbimbing

Tulis satu update klien tentang perubahan permintaan. Masukkan hasil yang tersedia, tanggal target bersyarat, pemilik tugas serta risiko dan keputusan. Buat satu komentar review yang menyebut lokasi, dampak dan bukti reproduksi secara profesional. Serah terima mencakup runbook, akun, ownership, isu terbuka, akses dan verifikasi penerimaan. Jangan cantumkan secret pada dokumen bersama.

## Latihan mandiri dan debugging

Buat simulasi ambiguitas kebutuhan. Tulis pertanyaan singkat untuk menjernihkan ruang lingkup, dua contoh penerimaan dan satu pengecualian. Jika perkiraan keliru, bedakan requirement berubah, hambatan eksternal, pekerjaan terlewat, dan perkiraan terlalu sempit. Perbarui baseline dan sepakati milestone.

## Bukti penguasaan

Jalankan `node --test 29-persiapan-karier/lab/uji.test.mjs`. Serahkan estimasi rentang serta asumsi, status update, catatan review dan checklist serah terima. Rujukan [engineering dan kolaborasi](../../.internal/research/REFERENSI.md#r19).

**Langkah berikutnya** · [29.04 — Interview dan take-home](../04-interview-dan-take-home/TEORI.md).
