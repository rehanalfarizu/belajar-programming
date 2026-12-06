# 21.03 — Telusuri DNS sampai HTTP

**Prasyarat** · [21.02](../02-proses-dan-izin/TEORI.md) dan [HTTP dasar](../../13-backend-engineering/01-http-dan-express/TEORI.md).

Sebuah alamat HTTPS memuat skema, nama host, port tersirat 443, path dan mungkin query. Resolver sistem dapat membaca konfigurasi lokal atau mencari DNS. IP dan routing memilih alamat serta jalur, TCP memberi aliran byte berurutan, TLS membangun saluran terenkripsi dengan autentikasi, dan HTTP menentukan metode, header, status, dan isi. UDP membawa datagram dan digunakan oleh sebagian layanan DNS serta sebagai transport untuk QUIC. OSI membantu memberi nama lapisan; peta TCP/IP biasanya menggabungkan sejumlah lapisan atas.

DHCP dapat memberi alamat, subnet, gateway, dan server DNS kepada host. Alamat `192.0.2.30/24` berada di prefix dokumentasi `192.0.2.0/24`. Bandingkan dengan `192.0.3.30/24` dan jelaskan kapan gateway diperlukan. Port adalah bagian dari endpoint transport. NAT mengubah alamat/port selama terusan, sedangkan firewall menerapkan kebijakan lalu lintas. SSH memakai autentikasi host dan pengguna untuk sesi administrasi. Gunakan hanya host yang dikelola dalam praktik.

## Bangun dari resolver lokal

Ketik potongan berikut pada berkas `.mjs` dan jalankan dengan Node. Prediksi nilai alamat serta keluarga pada host yang memetakan localhost IPv4 standar.

~~~js
import { lookup } from 'node:dns/promises';
console.log(await lookup('localhost', { family: 4 }));
~~~

Resolver sistem pada contoh bisa selesai dari konfigurasi lokal. Pada macOS periksa `scutil --dns`, pada Linux gunakan `getent hosts localhost`. Kenali bedanya dengan `dig`, yang meminta jawaban ke DNS. Diagram jejakmu mulai dari skema URL hingga status HTTP dan beri batas tempat TTL DNS, timeout TCP, serta pemeriksaan sertifikat terjadi.

## Praktik terbimbing

Baca [layanan.mjs](layanan.mjs) dan [uji.test.mjs](uji.test.mjs). Node membuka TLS pada port sementara loopback. Tes membuat sertifikat sekali pakai dengan OpenSSL, mempercayainya secara eksplisit pada konteks klien, dan memeriksa nama `localhost` lewat subject alternative name. Sertifikat dan private key terhapus saat tes selesai. Cek kegagalan bila CA tidak diberikan atau nama tidak cocok.

## Latihan mandiri dan debugging

Telusuri `ECONNREFUSED`, kegagalan trust, kegagalan nama, 404, dan 503 sebagai lima kejadian di batas yang berbeda. Tambahkan satu tes URI fixture yang tidak tersedia. Jika hasilmu gagal sebelum parsing HTTP, cocokkan alamat, port, dan konfigurasi trust. Jangan mengubah verifikasi TLS global untuk membuat tes lulus.

## Bukti penguasaan

Jalankan `node --test 21-infrastruktur-dan-networking/03-jalur-koneksi/uji.test.mjs`. Catat versi OpenSSL dan Node, status HTTP, serta penyebab dua kegagalan trust. Rujukan [HTTP Node](../../.internal/research/REFERENSI.md#r25), [HTTP Semantics RFC 9110](https://www.rfc-editor.org/rfc/rfc9110.html), dan [TLS 1.3 RFC 8446](https://www.rfc-editor.org/rfc/rfc8446.html).

**Langkah berikutnya** · [21.04 — Proxy, health check, dan pengelolaan layanan](../04-proxy-dan-pengelolaan/TEORI.md).
