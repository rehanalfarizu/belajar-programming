# 25.02 — Retrieval, embedding dan RAG

**Prasyarat** · [25.01](../01-model-dan-kontrak/TEORI.md) dan [koleksi](../../06-struktur-data-dan-big-o/02-map-dan-set/TEORI.md).

Retrieval memberi konteks yang relevan. RAG memasukkan hasil retrieval sebagai bukti sebelum generasi. Embedding memetakan data menjadi vektor. Cosine similarity mengukur sudut relatif di antara dua vektor nonnol. Hitung kata sebagai baseline sederhana. Embedding semantik dapat membantu sinonim dan konteks, sedangkan vektor hitung kata pada fixture ini mengikuti kemiripan leksikal. Vector database menyimpan embedding, metadata dan indeks. Pencarian approximate nearest neighbor menukar sebagian recall dengan biaya pencarian yang lebih rendah. Ukur recall, latency dan biaya indeks.

## Bangun pencarian dua dimensi

Contoh berikut dibatasi pada dua vektor yang masing-masing memiliki dua komponen number hingga dengan magnitudo kecil seperti fixture. Cosine membagi hasil perkalian titik dengan hasil kali panjang kedua vektor. Perkalian titik menjumlahkan hasil kali komponen pada posisi yang sama. Panjang vektor diperoleh dari akar jumlah kuadrat komponennya. Membagi hanya dengan panjang kueri kebetulan benar bila panjang dokumen 1, tetapi gagal ketika dokumen berubah menjadi `[1, 1]`.

Buat `cosine-saya.mjs` pada folder sesi dengan nama baru jika sudah ada karya. Ketik contoh, prediksi, simpan lalu jalankan `node 25-ai-engineering/02-retrieval/cosine-saya.mjs` dari akar akademi.

~~~js
const kueri = [1, 1];
const dokumen = [1, 0];
const perkalianTitik = kueri[0] * dokumen[0] + kueri[1] * dokumen[1];
const panjangKueri = Math.sqrt(kueri[0] * kueri[0] + kueri[1] * kueri[1]);
const panjangDokumen = Math.sqrt(dokumen[0] * dokumen[0] + dokumen[1] * dokumen[1]);
if (panjangKueri === 0 || panjangDokumen === 0) {
  console.log("Cosine tidak terdefinisi untuk vektor nol");
} else {
  console.log(perkalianTitik / (panjangKueri * panjangDokumen));
}
~~~

Indeks 0 dan 1 memilih dua komponen. `Math.sqrt` menghasilkan akar kuadrat, dan nama antara memperlihatkan bagian rumus. Kondisi nol diperiksa sebelum pembagian karena vektor nol tidak mempunyai arah. Untuk data contoh, hasilnya sekitar 0,7071. Vektor sintetis ini hanya memperagakan perhitungan, belum membuktikan mutu embedding semantik.

| Dokumen pengganti | Prediksi cosine dengan kueri `[1, 1]` | Bukti yang diperiksa |
| --- | --- | --- |
| `[0, 1]` | Sekitar 0,7071 | Panjang dokumen1 |
| `[1, 1]` | Sekitar 1 | Pembagi juga mengikuti panjang dokumen |
| `[0, 0]` | Pesan vektor nol | Pembagian tidak dijalankan |

Ubah hanya nilai dokumen pada salinan dan bandingkan dengan prediksi. Pembulatan floating point dapat membuat hasil mendekati 1 tanpa persis 1. Untuk tes numerik, gunakan toleransi kecil yang dinyatakan, misalnya selisih maksimal `1e-12`. Periksa juga kueri nol. Untuk nilai yang sangat besar atau sangat kecil, penguadratan dapat overflow atau underflow; versi numerik yang lebih stabil memerlukan penanganan skala. Contoh ini tidak mengklaim menangani seluruh rentang number. Untuk dimensi lain, rumus perlu menjumlahkan seluruh komponen dan memvalidasi dimensi yang sama; jangan memakai indeks dua dimensi ini sebagai implementasi umum. Lacak pemotongan potongan, token, ranked list dan ID kutipan. Buka [retrieval](../lab/retrieval.mjs). Ia memberi skor setelah filter akses dan membatasi tiga hasil. Jawaban kosong bila bukti kurang.

## Praktik terbimbing

Jalankan demo untuk pertanyaan jam, lalu bandingkan `"data astronomi planet Neptunus"`. Buat tabel `pertanyaan | dokumen yang diharapkan | top-k | absen atau terambil`. Tambah satu dokumen sintetis dan cek apakah ranking berubah. Letakkan metadata hak akses pada dokumen sebelum memberi potongan kepada model.

## Praktikum indeks vektor

Jalankan `npm --prefix 25-ai-engineering/lab-vektor ci` dan `npm --prefix 25-ai-engineering/lab-vektor test`. Baca [tes pgvector](../lab-vektor/vektor.test.mjs). Tiga embedding sintetis memiliki tiga dimensi. Prediksi hasil kueri `[1, 0, 0]` untuk publik dan staf. Operator `<=>` menghitung jarak cosine, jadi hasil lebih kecil lebih dekat. Filter audience diterapkan pada SQL. Tipe `vector(3)` menjaga dimensi penyimpanan dan pencarian menolak dimensi yang tidak sesuai. Corpus kecil memakai pencarian eksak. Untuk jumlah besar, bandingkan indeks HNSW dan IVFFlat dengan baseline, ukur recall@k dan cek dampak metadata filter.

## Latihan mandiri dan debugging

Bandingkan k=1 dan k=3 saat bukti tersebar di dua potongan. Uji sinonim yang gagal secara leksikal dan satu query tanpa bukti. Jelaskan bagaimana menguji embedding penyedia dan indeks vektor dengan ID dokumen yang sama. Jika skor aneh, cek preprocessing, normalisasi, versi embedding, dan filter izin sebelum menaikkan k.

## Bukti penguasaan

Jalankan `node --test 25-ai-engineering/lab/uji.test.mjs`. Serahkan recall@k untuk sedikitnya tiga kueri berlabel, bukti abstain dan bukti dokumen internal tidak keluar. Rujukan [Retrieval dan evaluasi](../../.internal/research/REFERENSI.md#r97) [risiko OWASP](../../.internal/research/REFERENSI.md#r36), [pgvector](https://github.com/pgvector/pgvector) dan [PGlite extensions](https://pglite.dev/extensions/).

**Langkah berikutnya** · [25.03 — Tools, agen dan kegagalan terukur](../03-tools-dan-reliabilitas/TEORI.md).
