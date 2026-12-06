# 28.01 — Brief, peran dan penerimaan

**Prasyarat** · [Modul 27](../../27-spesialisasi-tambahan/00-panduan.md) dan [rekayasa kebutuhan](../../16-software-engineering/00-panduan.md).

Operator mencatat pergerakan, admin mengatur katalog, dan pemilik layanan memulihkan sistem. Dalam irisan awal, admin membuat item, operator dan admin membaca katalog atau mencatat pergerakan, dan stok tidak boleh negatif. Uji penerimaan menyebut aktor, data awal, aksi, hasil dan sumber bukti. Kebutuhan kualitas menyebut angka dan cara ukur.

## Bangun kontrak dan jejak

Hadapi dua operator yang berebut satu unit stok. Catat kondisi awal `A=1`, dua request `delta=-1`, satu sukses, satu ditolak, `A=0`, satu catatan ledger. Prediksi efek mengirim ulang request sukses. Lacak respons 401 tanpa sesi dan 403 untuk operator membuat item. Cocokkan dengan [uji starter](../lab/uji.test.mjs).

## Pilih jalur

| Jalur | Starter yang dipakai | Fitur capstone berikutnya |
| --- | --- | --- |
| Full-stack | [Express + PostgreSQL + UI operator](../lab/api.mjs) | Laporan selisih admin dan tes browser plus deploy. |
| Rust | [Axum](../../23-rust-engineering/servis/src/lib.rs) | Repository bertransaksi dan pembaca dashboard. |
| Systems | [Framing](../../24-systems-programming/lab/src/frame.rs) dan [thread](../../24-systems-programming/lab/src/work.rs) | Antrean bounded, agregasi, laporan dan terminasi. |
| AI | [Asisten](../../25-ai-engineering/lab/asisten.mjs) dan [policy](../../26-ai-security/lab/kebijakan.mjs) | ACL, evaluasi baru, monitoring dan fallback. |
| Spesialisasi | [Opsi eksperimen](../../27-spesialisasi-tambahan/00-panduan.md) | Pindah satu alur lengkap dan pertahankan kontrak. |

## Latihan dan evaluasi

Buat empat story yang memiliki acceptance criterion dan satu ADR. Uji apakah pembaca lain bisa mengulang langkah dari data dan perintah. Jika kriteria bisa ditafsir ganda, tambahkan outcome terukur. Jalankan `npm --prefix 28-proyek-profesional/lab test` sesudah memasang dependency. Rujukan [engineering](../../.internal/research/REFERENSI.md#r19) dan [rancangan capstone](../../.internal/rancangan-capstone.md).

**Langkah berikutnya** · [28.02 — Irisan inventaris dan transaksi](../02-irisan-inventaris/TEORI.md).
