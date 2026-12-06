# 25.01 — Model dan kontrak keluaran

**Prasyarat** · [proyek sistem](../../24-systems-programming/06-final-project.md), [JSON](../../05-javascript-lanjutan/02-json/TEORI.md) dan [HTTP backend](../../13-backend-engineering/00-panduan.md).

AI mencakup teknik pengambilan keputusan otomatis. ML belajar pola dari data, deep learning memakai jaringan berlapis, dan LLM memodelkan urutan token. Token adalah unit tokenizer, sehingga jumlah karakter tidak memberi jumlah token secara tepat. Context window membatasi input dan output sesuai model. Prompt menyatakan tujuan, format, batas, dan contoh yang diperlukan. Structured output membantu bentuk data. Keakuratan isi tetap perlu diperiksa.

## Bangun kontrak tanpa model

Buat file dan tulis satu jawaban yang dapat dicek aplikasi.

~~~js
const keluaran = { kind: 'answer', answer: 'Pukul 08.00.', citations: ['jam'] };
console.log(keluaran.citations.includes('jam'));
~~~

Prediksi hasil jika kutipan diganti ID lain. Tambahkan kasus abstain dengan `answer` kosong. Lacak perbedaan bentuk valid, bentuk rusak, dan jawaban yang referensinya ada tetapi isinya keliru.

## Praktik terbimbing

Jalankan `node 25-ai-engineering/lab/demo.mjs 'Berapa jam perpustakaan?'`. Baca [asisten](../lab/asisten.mjs) dan [adapter provider](../lab/provider.mjs). Adapter mengirim schema, memilih model dari konfigurasi server dan menangani penolakan. Mode lokal cukup untuk menguji alur. Mode pilihan `node 25-ai-engineering/lab/demo.mjs --live 'Berapa jam perpustakaan?'` perlu `OPENAI_API_KEY` dan `AKADEMI_MODEL` di lingkunganmu dan mengirim fixture publik ke penyedia berbayar. Periksa kompatibilitas model dan syarat data dari dokumentasi resmi hari itu.

## Latihan mandiri dan debugging

Tambahkan prompt contoh untuk abstain. Ubah model fixture agar mengembalikan kutipan palsu dan prediksi status. Sebelum mengganti model atau prompt, catat versi dan contoh yang menunjukkan masalah. Jika validasi hasil gagal, periksa refusal, status transport, schema, dan kepemilikan bukti.

## Bukti penguasaan

Jalankan `node --test 25-ai-engineering/lab/uji.test.mjs`. Serahkan satu kasus masing-masing untuk jawaban, data tidak cukup dan output invalid. Nyatakan mode lokal atau penyedia. Rujukan [Structured Outputs dan Responses](../../.internal/research/REFERENSI.md#r96).

**Langkah berikutnya** · [25.02 — Retrieval, embedding dan RAG](../02-retrieval/TEORI.md).
