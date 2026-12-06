# 29.04 — Interview dan take-home

**Prasyarat** · [29.03](../03-kolaborasi-dan-klien/TEORI.md) dan [arsitektur](../../18-software-architecture/00-panduan.md).

Interview coding menilai klarifikasi masalah, jejak, implementasi dan analisis. Debugging menilai bagaimana diagnosis mempersempit hipotesis melalui bukti. System design menilai requirement, alur data, batas kegagalan dan operasi. Behavioral menjelaskan konteks, tanggung jawab, tindakan serta hasil. Take-home tertutup perlu instruksi yang dapat diulang, pengujian relevan dan dokumentasi trade-off. Ikuti kebijakan penggunaan alat yang ditetapkan penilai.

## Bangun simulasi yang dapat dinilai

| Bagian | Soal | Bukti |
| --- | --- | --- |
| Coding/DS | Gabungkan pergerakan per SKU dan tangani data kosong | Jejak tangan, tes, Big O, dan alternatif data store. |
| Debugging | Satu unit stok tercatat dua kali pada fixture yang rusak | Bukti reproduksi, hipotesis, pembeda dan regresi. |
| Desain | Layanan inventaris untuk dua cabang dan restore terpisah | Perkiraan, batas izin, skema, bottleneck, dan rollback. |
| Behavioral | Jelaskan keputusan scope atau bug penting | Situasi, tugas, tindakan pribadi, hasil yang dapat dijelaskan. |
| Take-home | Satu irisan status dari brief | Setup bersih, kriteria, tes, README dan batas waktu. |

## Praktik terbimbing

Mulai 10 menit untuk membaca soal dan membuat contoh, lalu alokasikan waktu implementasi, tes dan ulasan. Untuk simulasinya, gunakan [capstone](../../28-proyek-profesional/00-panduan.md) pada salinan. Ganti satu syarat setelah demo, misalnya mengubah kebutuhan urutan atau memberi akses kedua tim. Jelaskan apa yang berubah, dampak dan bukti mana yang perlu diulang.

## Latihan mandiri dan evaluasi

Rekam presentasi lima menit atau minta rekan menyimak. Bila terhenti, tulis asumsi tersembunyi, kecilkan fixture, dan jalankan satu probe yang membedakan hipotesis. Nilai kejelasan, kebenaran, tes dan kemampuan menjawab perubahan. Jalankan `node --test 29-persiapan-karier/lab/uji.test.mjs` dan tes teknis yang dipilih. Rujukan [pengujian](../../.internal/research/REFERENSI.md#r24) dan [rekayasa](../../.internal/research/REFERENSI.md#r19).

**Langkah berikutnya** · [Mini Project — Simulasi review dan interview](../05-mini-project.md).
