# 25.04 — Evaluasi, biaya dan observabilitas

**Prasyarat** · [25.03](../03-tools-dan-reliabilitas/TEORI.md) dan [performa](../../20-performance-dan-scalability/00-panduan.md).

Pisahkan metrik retrieval, kelengkapan jawaban, dukungan bukti, bentuk output, perilaku penolakan dan biaya. Halusinasi berarti keluaran menyatakan sesuatu tanpa dukungan yang memadai. Tes bentuk/kutipan tidak membuktikan kebenaran jawaban. Gunakan dataset kasus representatif dan audit manusia pada sampel. Ketika memakai model non-deterministik, ulangi per kondisi dan catat model, versi prompt, corpus, konfigurasi dan run.

## Bangun skor dengan pembagi yang tepat

~~~js
const benarJawab = 3;
const dapatDijawab = 4;
console.log(benarJawab / dapatDijawab);
~~~

Skor 0,75 berlaku untuk subset yang dapat dijawab. Laporkan pembagi dan jumlah abstain benar. Uji corpus yang memiliki satu dokumen mirip tetapi salah agar model dinilai terhadap bukti nyata.

## Praktik terbimbing

Jalankan `node 25-ai-engineering/lab/eval.mjs`. [Dataset](../lab/eval.mjs) kecil dan deterministik. Tandai kelas `answer` dan `insufficient`, lalu cocokkan kutipan dan isi. Hitung biaya contoh dalam satuan per juta token `input × tarif_in / 1e6 + output × tarif_out / 1e6`. Masukkan embedding, storage, dan tools sebagai komponen terpisah bila dipakai. Catat p50/p95, error, refusal, serta perbedaan timeout dari penolakan berbasis bukti.

## Latihan mandiri dan debugging

Tambah lima kasus keras, termasuk klaim yang butuh dua bukti. Tahan dua kasus untuk evaluasi akhir setelah mengubah prompt. Jika jawaban buruk, periksa apakah bukti ditemukan dulu. Jika p95 atau biaya naik setelah k lebih tinggi, periksa jumlah token dan waktu provider. Gunakan hanya tarif yang sudah diverifikasi bila menghitung model nyata.

## Bukti penguasaan

Jalankan `node --test 25-ai-engineering/lab/uji.test.mjs`. Serahkan ukuran dataset, skor dengan pembagi, dua kasus gagal, satu perbaikan dan biaya per skenario. Rujukan [praktik evaluasi dan retrieval](../../.internal/research/REFERENSI.md#r97).

**Langkah berikutnya** · [Mini Project — Tanya katalog](../05-mini-project.md).
