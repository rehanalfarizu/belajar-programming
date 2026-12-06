# 26.04 — Evaluasi defensif, log dan insiden

**Prasyarat** · [26.03](../03-tool-dan-review/TEORI.md) dan [evaluasi model](../../25-ai-engineering/04-evaluasi/TEORI.md).

Evaluasi keamanan perlu kasus yang diizinkan agar penolakan berlebihan terlihat, dan kasus penolakan agar kontrol diuji. Ukur pelepasan data, aksi yang dieksekusi, bukti review dan dampak pada tugas sah. Log sebaiknya tersedia untuk rekonsiliasi dengan akses terbatas dan retensi kebijakan. Beri kategori kejadian dan penanda korelasi dari aplikasi. Hindari secret, prompt lengkap atau dokumen sensitif.

## Bangun tabel regresi

Gunakan skenario `sumber publik disetujui`, `sumber draft`, `hak pengguna dicabut`, `persetujuan berbeda tim`, dan `permintaan ulang`. Tuliskan keluaran aplikasi yang diharapkan serta efek yang diizinkan. Pada [uji](../lab/uji.test.mjs) status publik diuji bersama audit. Prediksi kasus mana yang perlu status denied dan mana yang perlu abstain.

## Praktik terbimbing

Simulasikan event berlabel fiktif. Jika log memuat field di luar kebijakan, hentikan pengiriman berikutnya, pertahankan bukti berskop aman, nilai dampak, dan ubah pipeline pencatatan. Siapkan rollback registry tools dan versi indeks. Untuk model dan dependency baru, jalankan evaluasi yang sama sebelum promosi.

## Latihan mandiri dan debugging

Buat dua skenario release sah, dua denial dan satu abstain, lalu ubah satu kebijakan di salinan agar sebuah tes gagal. Kembalikan lebih dulu jika jebakan memengaruhi alur sah. Jika p95 naik saat mengecek kontrol, ukur dulu per langkah dan jangan melemahkan otorisasi hanya untuk menaikkan throughput.

## Bukti penguasaan

Jalankan `node --test 26-ai-security/lab/uji.test.mjs`. Serahkan matriks hasil, bukti audit tanpa konten mentah, rencana mitigasi, dan risiko residual. Rujukan [OWASP Gen AI](../../.internal/research/REFERENSI.md#r36) dan [evaluasi aplikasi](../../.internal/research/REFERENSI.md#r97).

**Langkah berikutnya** · [Mini Project — Pintu persetujuan](../05-mini-project.md).
