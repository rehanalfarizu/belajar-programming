# 25.02 — Retrieval, embedding dan RAG

**Prasyarat** · [25.01](../01-model-dan-kontrak/TEORI.md) dan [koleksi](../../06-struktur-data-dan-big-o/02-map-dan-set/TEORI.md).

Retrieval memberi konteks yang relevan. RAG memasukkan hasil retrieval sebagai bukti sebelum generasi. Embedding memetakan data menjadi vektor. Cosine similarity mengukur sudut relatif di antara dua vektor nonnol. Hitung kata sebagai baseline sederhana. Embedding semantik dapat membantu sinonim dan konteks, sedangkan vektor hitung kata pada fixture ini mengikuti kemiripan leksikal. Vector database menyimpan embedding, metadata dan indeks. Pencarian approximate nearest neighbor menukar sebagian recall dengan biaya pencarian yang lebih rendah. Ukur recall, latency dan biaya indeks.

## Bangun pencarian dua dimensi

~~~js
const kueri = [1, 1];
const dokumen = [1, 0];
console.log((kueri[0] * dokumen[0] + kueri[1] * dokumen[1]) / Math.sqrt(2));
~~~

Prediksi skor untuk `[0, 1]` dan `[1, 1]`. Lacak pemotongan potongan, token, ranked list dan ID kutipan. Buka [retrieval](../lab/retrieval.mjs). Ia memberi skor setelah filter akses dan membatasi tiga hasil. Jawaban kosong bila bukti kurang.

## Praktik terbimbing

Jalankan demo untuk pertanyaan jam, lalu bandingkan `"data astronomi planet Neptunus"`. Buat tabel `pertanyaan | dokumen yang diharapkan | top-k | absen atau terambil`. Tambah satu dokumen sintetis dan cek apakah ranking berubah. Letakkan metadata hak akses pada dokumen sebelum memberi potongan kepada model.

## Praktikum indeks vektor

Jalankan `npm --prefix 25-ai-engineering/lab-vektor ci` dan `npm --prefix 25-ai-engineering/lab-vektor test`. Baca [tes pgvector](../lab-vektor/vektor.test.mjs). Tiga embedding sintetis memiliki tiga dimensi. Prediksi hasil kueri `[1, 0, 0]` untuk publik dan staf. Operator `<=>` menghitung jarak cosine, jadi hasil lebih kecil lebih dekat. Filter audience diterapkan pada SQL. Tipe `vector(3)` menjaga dimensi penyimpanan dan pencarian menolak dimensi yang tidak sesuai. Corpus kecil memakai pencarian eksak. Untuk jumlah besar, bandingkan indeks HNSW dan IVFFlat dengan baseline, ukur recall@k dan cek dampak metadata filter.

## Latihan mandiri dan debugging

Bandingkan k=1 dan k=3 saat bukti tersebar di dua potongan. Uji sinonim yang gagal secara leksikal dan satu query tanpa bukti. Jelaskan bagaimana menguji embedding penyedia dan indeks vektor dengan ID dokumen yang sama. Jika skor aneh, cek preprocessing, normalisasi, versi embedding, dan filter izin sebelum menaikkan k.

## Bukti penguasaan

Jalankan `node --test 25-ai-engineering/lab/uji.test.mjs`. Serahkan recall@k untuk sedikitnya tiga kueri berlabel, bukti abstain dan bukti dokumen internal tidak keluar. Rujukan [Retrieval dan evaluasi](../../.internal/research/REFERENSI.md#r97) [risiko OWASP](../../.internal/research/REFERENSI.md#r36), [pgvector](https://github.com/pgvector/pgvector) dan [PGlite extensions](https://pglite.dev/extensions/).

**Langkah berikutnya** · [25.03 — Tools, agen dan kegagalan terukur](../03-tools-dan-reliabilitas/TEORI.md).
