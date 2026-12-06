# 20.02 — Beban HTTP yang terukur

**Prasyarat** · [20.01](../01-baseline-dan-profil/TEORI.md) dan [HTTP Node](../../13-backend-engineering/01-http-dan-express/TEORI.md).

Beban normal mengukur perilaku pada perkiraan pemakaian. Stress test mencari kondisi degradasi. Concurrency di lab ini berarti jumlah permintaan yang dapat berada dalam proses berbarengan. Client membuat permintaan berikutnya setelah respons diterima. Ini model closed loop, jadi p95 hanya mewakili permintaan yang sempat dimulai. Jika layanan melambat, generator ikut melambat.

## Bangun dan baca pembatas

Mulai dengan status `200` dan penghitung aktif bernilai nol. Tepat sebelum menerima pekerjaan, gunakan kondisi ini.

~~~js
let aktif = 2;
const kuota = 2;
const status = aktif >= kuota ? 503 : 200;
console.log(status);
~~~

Prediksi status pada `aktif` 1 dan 2. Pada pekerjaan nyata, tambah penghitung sebelum `await` dan kurangi di `finally`. Kegagalan yang melewati pengurangan akan membuat layanan tampak sibuk terus. Fixture [beban.mjs](beban.mjs) menyertakan timeout dan menghentikan server setelah percobaan.

## Praktik terbimbing

Jalankan `node 20-performance-dan-scalability/02-beban-lokal/beban.mjs 48 4 8` dan `node 20-performance-dan-scalability/02-beban-lokal/beban.mjs 48 16 8`. Hitung rasio gagal dan cocokkan total dengan sukses plus gagal. Lacak permintaan masuk, penolakan 503, dan selesainya body. P95 sukses sendiri bias bila banyak permintaan ditolak. Bandingkan dengan throughput sukses dan status.

## Latihan mandiri dan debugging

Ulangi setiap percobaan tiga kali. Ubah hanya jumlah pekerja, dokumentasikan kondisi, lalu amati perubahan error rate, p50, p95, dan throughput sukses. Jika jumlahnya tak cocok, bandingkan `rejectedByServer` dengan `failed` dan pertimbangkan timeout klien. Periksa bahwa server mendengar pada loopback dan tidak menerima alamat target dari input.

## Bukti penguasaan

Jalankan `node --test 20-performance-dan-scalability/02-beban-lokal/uji.test.mjs`. Serahkan tiga kondisi beban, satu jejak kegagalan, dan rekomendasi batas penerimaan beban yang sesuai dengan data. Rujukan [HTTP Node](../../.internal/research/REFERENSI.md#r25) dan [performance API](../../.internal/research/REFERENSI.md#r21).

**Langkah berikutnya** · [20.03 — Kapasitas, observabilitas, dan biaya](../03-kapasitas-dan-observabilitas/TEORI.md).
