# 26.02 — Provenance, retrieval dan izin

**Prasyarat** · [26.01](../01-model-ancaman-ai/TEORI.md) dan [retrieval](../../25-ai-engineering/02-retrieval/TEORI.md).

RAG mewarisi risiko sumber data. Konten bisa keliru, tidak ditinjau atau memuat informasi internal. Data poisoning memengaruhi corpus atau dataset. Atur provenance, status review, hak akses dan scope tenant pada penyimpanan tepercaya. Terapkan filter sebelum potongan diteruskan. Gunakan kutipan sebagai jejak sumber, dan evaluasi isi secara terpisah.

## Bangun filter sumber kecil

~~~js
const potongan = [{ status: 'approved', group: 'public' }, { status: 'pending', group: 'public' }];
console.log(potongan.filter(({ status }) => status === 'approved').length);
~~~

Prediksi bagaimana aturan berubah bila sebuah potongan `approved` dimiliki tim lain. Pada [fungsi approvedCorpus](../lab/kebijakan.mjs) status review dan team berasal dari data tepercaya. Retriever tahap berikutnya masih menerapkan kebijakan audience. Jangan menerima field otorisasi dari input percakapan.

## Praktik terbimbing

Lacak uji untuk `public`, `internal` dan `draft`. Ubah tim pada salinan lalu prediksi hasil retrieval. Tambah fixture aksen atau sinonim untuk memisahkan masalah ranking dari denial. Untuk data sensitif, minimalkan kolom, lakukan redaksi sesuai kebutuhan, dan hindari pengiriman ke provider tanpa izin.

## Latihan mandiri dan debugging

Buat kasus dokumen yang sebelumnya sah lalu dihapus atau dicabut. Rancang invalidasi indeks/caching sesuai ijin baru, termasuk peran berubah di tengah request. Jika corpus asli benar tetapi model melihat potongan yang tidak sah, periksa cache key, versi indeks, identitas sesi dan perbedaan filter sebelum/sesudah ranking.

## Bukti penguasaan

Jalankan `node --test 26-ai-security/lab/uji.test.mjs`. Buktikan sumber pending dan lintas tim tidak sampai ke model serta sumber sah tetap berguna. Rujukan [risiko RAG](../../.internal/research/REFERENSI.md#r36) dan [evaluasi retrieval](../../.internal/research/REFERENSI.md#r97).

**Langkah berikutnya** · [26.03 — Tool, sandbox dan review manusia](../03-tool-dan-review/TEORI.md).
