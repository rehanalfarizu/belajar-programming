# 27.05 — Redis dan MongoDB

**Prasyarat** · [27.04](../04-vue-native-dan-jest/TEORI.md), [database relasional](../../14-database-engineering/00-panduan.md) dan [cache backend](../../13-backend-engineering/04-operasi-dan-kontrak/TEORI.md).

Redis menyediakan struktur data dan expiry. Cache-aside membaca cache, membaca sumber bila miss, lalu menyimpan hasil dengan TTL. Tentukan invalidasi dan perilaku ketika Redis gagal. MongoDB menyimpan data sebagai dokumen, mendukung query, projection, unique index dan transaksi dengan persyaratan deployment tertentu. Modelkan pola kueri, invariants dan biaya pertumbuhan. Gunakan database relasional bila hubungan dan constraints cocok dengan kebutuhan.

## Bangun jejak cache

Tulis `get('booking')`, miss, ambil data asal, `set` dengan TTL, hit, lalu invalidasi setelah write. Prediksi hasil setelah TTL berakhir. Baca [tes data](../lab/web/basis-data.test.mjs). Redis memakai key unik. Query MongoDB memakai filter tetap dan unique index dari fixture, bukan query bebas dari klien.

## Praktik terbimbing

Jalankan server Redis dan MongoDB terisolasi milikmu pada loopback. Set `AKADEMI_REDIS_URL=redis://127.0.0.1:16379` dan `AKADEMI_MONGO_URL=mongodb://127.0.0.1:27018` sesuai port yang kamu pilih. Jalankan `npm --prefix 27-spesialisasi-tambahan/lab/web run test:data`. Lab menghapus hanya key dan database sementara yang dibuat dengan UUID. Bila variabel tidak tersedia, runner menandai tes yang bersangkutan sebagai skip.

## Latihan mandiri dan debugging

Tambahkan kasus cache habis dan pembaruan data. Bandingkan ukuran payload serta jumlah round trip terhadap skema SQL dari Modul 14. Simulasikan cache down dengan konfigurasi fixture, dan periksa apakah fallback tetap mempertahankan kontrak. Jika query MongoDB lambat, baca execution plan dan uji perubahan indeks pada dataset sintetis.

## Bukti penguasaan

Jalankan `npm --prefix 27-spesialisasi-tambahan/lab/web run test:data`. Serahkan bukti expiry terpasang, query, duplicate denial dan pola persistence. Bedakan hasil yang lulus serta yang skip. Rujukan [indeks relasional](../../.internal/research/REFERENSI.md#r31), [Redis EXPIRE](https://redis.io/docs/latest/commands/expire/) dan [MongoDB indexes](https://www.mongodb.com/docs/manual/indexes/).

**Langkah berikutnya** · [27.06 — Bahasa Go dari fungsi ke program terminal](../06-golang-dasar/TEORI.md).
