# 20.01 — Baseline dan profil CPU

**Prasyarat** · [Modul 19](../../19-cybersecurity/05-final-project.md) dan [Big O](../../06-struktur-data-dan-big-o/03-big-o/TEORI.md).

Latency mengukur durasi satu pekerjaan. Throughput menghitung pekerjaan selesai per satuan waktu. CPU time mencatat waktu kerja prosesor, sedangkan elapsed time juga memuat penantian. RSS mencakup lebih banyak daripada heap JavaScript. Garbage collection dapat menambah jeda. Sampling profiler menunjukkan tumpukan kerja CPU yang sering diamati. Untuk masalah penyimpanan atau jaringan, lengkapi dengan durasi penantian dan metrik I/O. [Jam monotonic](../../.internal/research/REFERENSI.md#r21) tersedia pada performance API; ia cocok untuk mengukur selang.

## Bangun dari lima angka

Buat file pengukuran kosong. Ketik contoh, jalankan, lalu ubah satu angka dan prediksi hasil sebelum mengulang.

~~~js
const urut = [1, 2, 12, 3, 5].sort((a, b) => a - b);
const posisi = Math.ceil(urut.length * 0.95) - 1;
console.log(urut[posisi]);
~~~

Setelah urut, indeks berjalan 0–4. `ceil(4.75) - 1` menunjuk indeks 4. Dengan lima sampel, p95 nearest-rank sama dengan maksimum. Untuk 20 sampel, telusuri sendiri indeks p50 dan p95. Perhatikan satuan milidetik pada laporan.

## Praktik terbimbing

Jalankan `node 20-performance-dan-scalability/01-baseline-dan-profil/baseline.mjs --ukur`. Baca [kode](baseline.mjs). Inputnya sama, urutan percobaan bergantian, warm-up dipisah, dan biaya membuat Set masuk ke durasi. Jalankan dengan profiler memakai `node --cpu-prof --cpu-prof-dir="$(mktemp -d)" 20-performance-dan-scalability/01-baseline-dan-profil/baseline.mjs --ukur`. Periksa berkas `.cpuprofile` dari folder sementara dan identifikasi frame aplikasi dengan sampel terbanyak. Beban sekecil ini sering menghasilkan sedikit sampel; catat temuan itu bersama input dan versi Node.

## Pisahkan empat penyebab hambatan

| Dugaan | Pengamatan awal | Percobaan yang bisa membedakan |
| --- | --- | --- |
| CPU | Waktu CPU bergerak seiring latensi, dengan frame aplikasi sering muncul. | Jalankan fungsi murni dan profil input tetap. Bandingkan pengurangan pekerjaan sambil menjaga hasil. |
| Memori | RSS, heap, waktu garbage collection, atau jumlah elemen yang dipertahankan naik sepanjang siklus. | Ulangi beban yang sama beberapa kali. Ukur jumlah state, heap, RSS, dan jeda setelah siklus. Uji batas retensi. |
| Jaringan | Elapsed time naik dengan payload, waktu transfer, koneksi atau retry. CPU bisa tetap rendah. | Bandingkan respons kecil dan besar pada server loopback dengan fixture yang sama. Pisahkan waktu koneksi, waktu sampai header, dan waktu membaca badan. Loopback hanya menilai kondisi lokal. |
| I/O penyimpanan | Query atau pembacaan file mendominasi durasi. Antrean koneksi dan buffers membantu menjelaskan. | Pisahkan perhitungan CPU dan akses fixture. Ulangi cache dingin dan hangat jika lingkungan memungkinkannya. Catat jumlah query serta rencana sebelum menambah indeks. |

Kumpulkan baseline, ubah satu faktor, uji keluaran untuk memastikan perilaku tetap, ukur ulang, lalu nilai risiko dan biaya. Elapsed time yang besar bisa berasal dari beberapa komponen sekaligus. Gunakan trace atau pengukuran per tahap untuk memisahkan bagian sambil mempertahankan satuan dan beban.

## Latihan mandiri dan debugging

Uji kelompok input dengan sedikit pencarian dan banyak pencarian. Catat juga RSS dan heap pada batas proses atau iterasi dengan [process.memoryUsage](../../.internal/research/REFERENSI.md#r22). Pisahkan waktu pembuatan indeks dari durasi lookup ketika menjawab skenario pemakaian ulang. Jika hasil melompat, cek urutan, warm-up, jumlah sampel, proses lain, GC dan skala. Untuk dugaan leak, bandingkan pola pemakaian memori setelah beberapa siklus kerja serupa, termasuk ukuran cache atau jumlah listener.

## Bukti penguasaan

Jalankan `node --test 20-performance-dan-scalability/01-baseline-dan-profil/uji.test.mjs`. Serahkan dua distribusi dan bukti hasil fungsi identik, serta satu situasi ketika biaya indeks kurang menguntungkan. Rujukan [performance API](../../.internal/research/REFERENSI.md#r21) dan [profiling Node](../../.internal/research/REFERENSI.md#r23).

**Langkah berikutnya** · [20.02 — Beban HTTP yang terukur](../02-beban-lokal/TEORI.md).
