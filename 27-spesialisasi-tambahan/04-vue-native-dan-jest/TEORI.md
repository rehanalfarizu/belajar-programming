# 27.04 — Vue, React Native dan Jest

**Prasyarat** · [27.03](../03-python-dan-go/TEORI.md), [React](../../12-frontend-engineering/00-panduan.md), [testing](../../17-testing-dan-quality/00-panduan.md).

Vue menghubungkan reaktivitas, template/komponen dan event. `ref` menyimpan nilai reaktif, `computed` menghasilkan nilai turunan. Vue dapat merender ke string atau DOM. React Native memakai komponen native seperti View, Text dan Button dengan event yang berbeda dari DOM. Jest adalah test runner. Tes JS dapat memeriksa kontrak logika, sedangkan perilaku komponen native perlu runtime perangkat atau uji komponen yang sesuai.

## Bangun state dan amati perubahan

Baca [Vue](../lab/web/vue.mjs). Prediksi `ready` sebelum dan sesudah `service.value` diubah. [Tes rendering](../lab/web/vue.test.mjs) memeriksa perubahan state dan escaping. Jalankan `npm --prefix 27-spesialisasi-tambahan/lab/web ci`, lalu `npm --prefix 27-spesialisasi-tambahan/lab/web test`. Bandingkan assertion Jest dengan Node test. Tambah tes absent data dan loading pada salinan.

## Praktik mobile dan debugging

Baca [App.jsx](../lab/native/App.jsx). Ikuti state awal sampai callback tombol mengubah pilihan layanan. Project ini memakai Expo 58.1.1 dan React Native 0.88.1.

1. Pasang dependensi sesuai lockfile dengan `npm --prefix 27-spesialisasi-tambahan/lab/native ci`.
2. Jalankan `npm --prefix 27-spesialisasi-tambahan/lab/native run build:android`. Buka `dist/metadata.json` untuk menemukan nama bundle Android.
3. Pada emulator yang aktif atau perangkat latihan yang terhubung, jalankan `npm --prefix 27-spesialisasi-tambahan/lab/native run android`. Gunakan script `ios` jika kamu memakai simulator iOS dengan konfigurasi yang sesuai.
4. Prediksi perubahan sebelum menekan tombol. Cek state, pembaca layar, dan skala teks. Bila bundle terbentuk tetapi layar gagal, periksa versi Expo pada perangkat, jalur komponen dan lifecycle. Catat hasil ekspor bundle dan hasil uji perangkat di jurnal.

## Bukti penguasaan

Jalankan `npm --prefix 27-spesialisasi-tambahan/lab/web test`. Serahkan hasil respons reaktif, tes Jest, path bundle dari metadata, dan hasil uji perangkat bila lingkungan mendukung. Rujukan [Vue](../../.internal/research/REFERENSI.md#r65), [React](../../.internal/research/REFERENSI.md#r29), [React Native testing](https://reactnative.dev/docs/testing-overview) dan [Jest](https://jestjs.io/docs/getting-started).

**Langkah berikutnya** · [27.05 — Redis dan MongoDB](../05-redis-dan-mongodb/TEORI.md).
