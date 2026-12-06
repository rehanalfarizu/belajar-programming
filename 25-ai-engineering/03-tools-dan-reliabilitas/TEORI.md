# 25.03 — Tools, agen dan kegagalan terukur

**Prasyarat** · [25.02](../02-retrieval/TEORI.md), [arsitektur](../../18-software-architecture/00-panduan.md) dan [keamanan](../../19-cybersecurity/00-panduan.md).

Model dapat mengusulkan pemanggilan tool. Aplikasi memeriksa nama, argumen, izin dan anggaran. Workflow menetapkan langkah di kode. Agen dapat memilih langkah dalam batas yang ditentukan. Mulai dari satu tool baca yang sempit. Tetapkan batas langkah, waktu, token dan efek. Minta penilaian manusia sebelum tindakan berkonsekuensi. Jangan melakukan retry buta pada efek tulis. Gunakan idempotensi, kepastian status dan kebijakan percobaan terbatas untuk operasi yang sesuai.

## Bangun dispatch kecil

~~~js
const tools = { status: (service) => `status ${service}` };
const nama = 'status';
const handler = Object.hasOwn(tools, nama) ? tools[nama] : null;
if (handler) console.log(handler('catalog'));
~~~

Prediksi efek jika nama asing, argumen salah atau tool timeout. Baca `runReadTool` dalam [asisten](../lab/asisten.mjs) dan bandingkan pemeriksaan kerja dengan contoh tipis di atas. Lab membatasi rute ke satu pilihan baca dan satu pemanggilan. Rancang diagram `user → model → proposal → validator → tool → hasil → jawaban`.

## Praktik terbimbing

Buat tes baru yang meminta nama tool tidak tersedia, serta input valid. Amati pengujian timeout ketika adapter tidak pernah menuntaskan promise. Catat sinyal abort yang dilihat adapter, dan status publik yang diterima. Untuk provider 429 atau 5xx, rancang retry pendek dengan jitter, deadline keseluruhan dan batas request yang tercatat. Respons pembatalan harus jelas.

## Latihan mandiri dan debugging

Buat alur dua langkah dengan tool status, ringkasan dan state `done`. Cek batas berhenti dan simpan hanya versi model, status, durasi, token dan hasil validasi. Jangan catat prompt mentah atau header otorisasi. Jika model membuat proposal berulang, periksa budget dan kondisi penghentian.

## Bukti penguasaan

Jalankan `node --test 25-ai-engineering/lab/uji.test.mjs`. Tunjukkan tool diperbolehkan, ditolak, dan batas timeout. Jelaskan titik untuk menempatkan persetujuan, serta kenapa proposal model tidak memberikan hak akses. Rujukan [kontrak keluaran](../../.internal/research/REFERENSI.md#r96) dan [OWASP GenAI](../../.internal/research/REFERENSI.md#r36).

**Langkah berikutnya** · [25.04 — Evaluasi, biaya dan observabilitas](../04-evaluasi/TEORI.md).
