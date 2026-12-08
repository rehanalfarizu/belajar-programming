# 13.05 — Bandingkan kontrak protokol dan NestJS

**Prasyarat** · [13.04](../04-operasi-dan-kontrak/TEORI.md) dan struktur modul. Instal dependency sekali dengan `npm ci --prefix 13-backend-engineering`. Semua pengujian memakai fixture dan loopback yang diisolasi.

## Tutorial kecil — Sorot satu bentuk pertukaran setiap kali

1. Untuk GraphQL, buat schema minimum dengan `type Query` dan `type Status`. Buat resolver yang mengembalikan state dan jumlah. Jalankan query `{ status { state } }` dan prediksi bahwa `count` tidak ikut. Uji kunci yang tidak ada dan baca `errors`. Tambahkan contoh variables, mutation, dan subscription sebagai perluasan, dengan izin pada masing-masing operasi. Tetapkan batas kompleksitas ketika query dapat bersarang.
2. Untuk WebSocket, mulai dari server lokal yang menerima satu pesan `"status"` setelah koneksi terbuka dan mengirim satu balasan JSON. Peletakan listener sebelum pengiriman mencegah kehilangan hasil pada tes. Batasi payload dan tutup pesan di luar kontrak. Bandingkan dengan fetch biasa ketika data tidak perlu dikirim dua arah secara berkelanjutan.
3. Untuk gRPC, buka [status.proto](status.proto). Catat nama service, RPC, dan nomor field. Sambungkan implementasi server ke schema, lalu panggil unary `Read` dari klien. Tes membuktikan payload `state=siap` pada loopback. Pasang deadline dan tutup sumber daya. Praktik ini memakai loopback saja. Koneksi antarmesin memerlukan autentikasi dan transport yang terlindungi.

## Tutorial kecil — Bandingkan token dengan sesi server

Di [protokol.mjs](protokol.mjs), `makeLabVerifier` menerima kunci acak dari tes. Periksa algoritme, issuer, audience dan masa berlaku saat memverifikasi. Uji token sah, audience berbeda, dan waktu kedaluwarsa. Jelaskan alternatif cookie id opak dari 13.03. Tanda tangan JWT memeriksa integritas, sedangkan logout dan rotasi kunci memerlukan desain sesuai aplikasi.

## Model mental — Protokol, framework, dan urutan keputusan

| Pilihan | Pertanyaan yang dijawab | Bukti minimal |
| --- | --- | --- |
| REST | Apakah klien bekerja lewat resource dan method HTTP? | Status, body dan izin |
| GraphQL | Apakah klien perlu memilih field dalam schema? | Bentuk hasil, validasi query, izin dan batas kerja |
| WebSocket | Apakah dua sisi perlu mengirim dalam koneksi yang bertahan? | Handshake, urutan pesan, putus dan pulih |
| gRPC | Apakah layanan membutuhkan RPC bertipe melalui schema? | Stub, deadline, payload dan kode gagal |
| NestJS | Apakah tim perlu desain modul dan lifecycle yang konsisten? | Bootstrap, route, provider pengganti, validasi dan uji HTTP |

Pada lifecycle HTTP NestJS, middleware berjalan awal, guard memutuskan akses, interceptor dapat membungkus pemanggilan, pipe memvalidasi atau mengubah input, lalu controller memanggil provider. Lacak [bootstrap lab](protokol.mjs) dan perbedaannya dengan handler Express. Uji provider sendiri, route dengan provider pengganti, lalu penolakan melalui HTTP. Pertimbangkan Express langsung ketika perakitan sedikit. Evaluasi NestJS bila tim butuh batas modul yang konsisten. [NestJS · Request lifecycle](https://docs.nestjs.com/faq/request-lifecycle).

## Tutorial kecil — Gunakan module, provider, dan controller NestJS

Coba bentuk dengan Express, yaitu rute yang memanggil fungsi dan mengembalikan JSON. Pada [contoh NestJS](protokol.mjs), provider `StatusProvider` berisi aturan. Controller menerima provider melalui dependency injection dan menentukan rute, sedangkan module menghubungkan keduanya. Contoh JavaScript memanggil fungsi decorator pada kelas dan metode agar bisa dijalankan tanpa transpiler. Dalam proyek TypeScript NestJS, bentuk `@Module`, `@Controller` dan `@Get` menjadi padanan yang biasa dikompilasi.

Tukarkan provider di salinan dan pastikan endpoint tetap mengikuti bentuk kontrak. Di sistem lebih besar, pipe memvalidasi input, guard membuat keputusan akses, interceptor menambah perilaku sekeliling handler, dan exception filter menentukan tanggapan kegagalan. Tambah lapisan ketika ada kebutuhan yang bisa diuji.

**Mandiri** · Pilih satu protokol untuk kasus pemesanan ruang. Tulis kontrak, implementasikan satu operasi lokal, dan uji data salah serta batas waktu atau koneksi. Jelaskan biaya payload, toolchain dan operasional. **Selesai jika** lima fixture lulus melalui `node --test 13-backend-engineering/05-protokol-dan-nest/uji.test.mjs` dan kamu dapat membandingkan keputusan desain empat mekanisme.

**Langkah berikutnya** · [Mini Project — API antrian](../06-mini-project.md).

**Rujukan** · [R41](../../.internal/research/REFERENSI.md#r41), [R42](../../.internal/research/REFERENSI.md#r42), [GraphQL](https://graphql.org/learn/), [gRPC](https://grpc.io/docs/languages/node/basics/), [jose](https://github.com/panva/jose).
