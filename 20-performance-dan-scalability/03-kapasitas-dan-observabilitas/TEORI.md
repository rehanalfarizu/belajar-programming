# 20.03 — Kapasitas, observabilitas, dan biaya

**Prasyarat** · [20.02](../02-beban-lokal/TEORI.md) dan [rencana query](../../14-database-engineering/03-transaksi-dan-indeks/TEORI.md).

Pilih sasaran layanan sebelum menambah kapasitas, misalnya rasio sukses ≥ 99% dan p95 sukses ≤ 150 ms pada pola tertentu. Segmentasikan status dan route. Metrik menyediakan angka agregat, log menyimpan peristiwa yang dapat diperiksa, dan trace menghubungkan langkah request. Hindari ID pengguna dalam label metrik. Lihat CPU, ukuran heap, event-loop lag, koneksi, antrean, waktu query, cache hit ratio dan transfer sebagai hipotesis yang dapat dibedakan.

## Bangun model kapasitas

Gunakan permintaan puncak 90 per detik dan replika fixture terukur 35 respons sukses per detik. Kebijakan latihan memakai 75% kapasitas terukur per replika.

~~~js
const kapasitasRencana = 35 * 0.75;
console.log(Math.ceil(90 / kapasitasRencana));
~~~

Empat replika memberi kapasitas rencana 105 per detik dengan asumsi replika independen dan load terbagi merata. Prediksi ulang jika DB hanya mendukung 80 operasi per detik dan setiap permintaan memakai satu operasi. Scaling vertikal menambah sumber daya per replika. Scaling horizontal menambah replika dan kebutuhan koordinasi. Uji ulang bottleneck bersama.

## Praktik terbimbing

Buka log pengukuran 20.02. Isi tabel `pola | RPS sukses | rasio gagal | p95 | keterbatasan` lalu kurangi 25% dari throughput pada kondisi yang memenuhi target. Hitung kebutuhan dan biaya skenario dengan unit yang eksplisit, misalnya `jumlah replika × biaya/replika/jam × jam`, koneksi DB maksimum, dan transfer per bulan. Uji satu jalur database dengan [EXPLAIN](../../.internal/research/REFERENSI.md#r31), dan pisahkan cache panas/dingin pada jalur aplikasi.

## Latihan mandiri dan debugging

Bandingkan usulan pengurangan jumlah payload frontend, indeks DB, cache dengan TTL, dan replika backend. Setiap usulan harus menyebut satu ukuran yang akan membaik dan satu biaya atau risiko. Bila kapasitas tampak naik saat error juga naik, periksa apakah angka memakai request diterima atau sukses. Bila bottleneck adalah transfer, periksa ukuran body dan bandwidth sebelum mengubah CPU.

## Bukti penguasaan

Jalankan `node --test 20-performance-dan-scalability/02-beban-lokal/uji.test.mjs`. Serahkan perhitungan kapasitas dengan satu skenario pertumbuhan dan satu shared dependency. Tunjukkan keputusan atas pengukuran, ambang alert serta rencana rollback. Rujukan [waktu dan memori Node](../../.internal/research/REFERENSI.md#r22), [profiling](../../.internal/research/REFERENSI.md#r23), dan [EXPLAIN](../../.internal/research/REFERENSI.md#r31).

**Langkah berikutnya** · [Mini Project — SLO laboratorium](../04-mini-project.md).
