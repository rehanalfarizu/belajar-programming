# 26.03 — Tool, sandbox dan review manusia

**Prasyarat** · [26.02](../02-retrieval-dan-izin/TEORI.md) dan [tool baca](../../25-ai-engineering/03-tools-dan-reliabilitas/TEORI.md).

Registry alat membatasi kemampuan. Validasi schema dan izin sebelum setiap pemanggilan. Sandbox membatasi filesystem, network, proses, waktu dan penggunaan resource. Gunakan identitas service dengan akses minimum. Bila tool berpotensi mengubah state, minta persetujuan manusia yang mengikat identitas, target, versi, batas waktu dan hasil yang terlihat. Setelah persetujuan, cek kembali hak akses. Efek harus dapat direkonsiliasi jika jaringan gagal atau permintaan terulang.

## Bangun model state kecil

~~~js
const status = 'approved';
console.log(status === 'approved' ? 'cek izin dan edisi' : 'tahan');
~~~

Telusuri `pending → approved → used`, jalur `declined`, `expired`, dan kondisi `denied`. Periksa [release gate](../lab/kebijakan.mjs). Model hanya dapat mengusulkan publikasi status tepercaya. Reviewer satu tim harus mempunyai identitas berbeda. Eksekusi memeriksa id pemohon dan role aktual. Fixture memodelkan efek dengan respons in-memory dan tidak mengubah data eksternal.

## Praktik terbimbing

Lacak tes persetujuan kedua, percobaan ulang dan role yang dicabut. Deadline dipilih server dan dihitung dari jam yang dapat diinjeksi untuk tes. Buat diagram untuk versi DB dengan update bersyarat dalam transaksi, idempotency key dan audit. Jelaskan perlunya koordinasi durable jika ada banyak worker.

## Latihan mandiri dan debugging

Tambah satu kasus persetujuan expired sebelum review dan satu actor kehilangan akses. Buat checklist sandbox dengan izin network off untuk tool lokal, direktori write terbatas, timeout, dan batas output. Jika gate mengizinkan aksi yang keliru, lacak siapa yang menetapkan actor, hak akses, dan target. Gunakan deny-by-default saat state tak dikenal.

## Bukti penguasaan

Jalankan `node --test 26-ai-security/lab/uji.test.mjs`. Buktikan approval terikat target, hanya dipakai sekali dan punya masa berlaku. Rujukan [OWASP Gen AI](../../.internal/research/REFERENSI.md#r36) dan [ASVS](../../.internal/research/REFERENSI.md#r35).

**Langkah berikutnya** · [26.04 — Evaluasi defensif, log dan insiden](../04-evaluasi-defensif/TEORI.md).
