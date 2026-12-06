# 21.04 — Proxy, health check, dan pengelolaan layanan

**Prasyarat** · [21.03](../03-jalur-koneksi/TEORI.md), [beban lokal](../../20-performance-dan-scalability/02-beban-lokal/TEORI.md).

Reverse proxy menerima koneksi di depan server aplikasi. Ia dapat menutup TLS, meneruskan permintaan, mengatur batas waktu, dan menyeimbangkan beban. Server aplikasi menentukan respons domain. Liveness menjawab apakah proses perlu diganti. Readiness menjawab apakah proses layak menerima trafik. Saat shutdown, tandai unready, hentikan penerimaan koneksi baru, selesaikan pekerjaan dalam batas waktu, lalu tutup resource. Kebijakan restart dan log dikelola supervisor.

## Bangun kondisi status

Tulis fungsi awal pada salinan kode. Uji ketika upstream berjalan, sedang drain, atau mati.

~~~js
function ringkasStatus(upstreamTerhubung, ready) {
  if (!upstreamTerhubung) return 502;
  return ready ? 200 : 503;
}
console.log(ringkasStatus(true, false));
~~~

Prediksi dan lacak satu kasus dengan upstream terhubung namun berubah menjadi unready. Buka [buildProxy](../03-jalur-koneksi/layanan.mjs). Host upstream tetap loopback dan hanya menerima satu path. Timeout membatasi waktu tunggu upstream. Cek dengan `lsof -nP -iTCP -sTCP:LISTEN` atau `ss -ltn` pada Linux ketika menjalankan servis percobaan sendiri.

## Praktik terbimbing

Baca uji yang memvalidasi `200 → 503 → 502`. Tambahkan profil shutdown yang mencatat peristiwa dalam satuan waktu tanpa data sensitif. Rancang keputusan service supervisor untuk tiap kondisi dan periksa kapan log cukup untuk membedakan upstream mati dan upstream sibuk.

## Latihan mandiri dan debugging

Tambahkan liveness terpisah pada aplikasi dan uji bahwa liveness tetap sehat saat readiness turun. Buat satu tes yang memeriksa respons liveness setelah drain. Jika reverse proxy menampilkan 502, cek apakah upstream masih listen, waktu tunggu telah habis, atau TLS terjadi di lapisan yang salah. Bandingkan konfigurasi bind, izin user, timeout, kuota koneksi, log dan firewall sebelum membentuk kesimpulan.

## Bukti penguasaan

Jalankan `node --test 21-infrastruktur-dan-networking/03-jalur-koneksi/uji.test.mjs`. Serahkan diagram dari klien sampai aplikasi, log transisi, dan keputusan restart untuk satu skenario. Pembacaan lebih lanjut pada [HTTP Node](../../.internal/research/REFERENSI.md#r25), [runtime container](../../.internal/research/REFERENSI.md#r33), dan [OWASP](../../.internal/research/REFERENSI.md#r42).

**Langkah berikutnya** · [Mini Project — Jejak layanan lokal](../05-mini-project.md).
