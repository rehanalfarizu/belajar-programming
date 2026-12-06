# 02 — Tulis server HTTP minimum

## Tutorial kecil — Tanggapi semua request dengan teks

Buat `server-saya.mjs` dalam folder `13-backend-engineering/01-http-dan-express`. Tambahkan `import { createServer } from "node:http"`. Ketik satu callback: `const server = createServer((request, response) => { response.end("Halo dari server") });`. Request dan response diberikan Node setiap kali klien mengirim permintaan. Sebelum `end`, tambahkan `response.setHeader("Content-Type", "text/plain; charset=utf-8")`.

Tambahkan `server.listen(3000, "127.0.0.1")`. Jalankan `node 13-backend-engineering/01-http-dan-express/server-saya.mjs`. Di terminal lain, ketik `curl -i http://127.0.0.1:3000`. Cocokkan status 200, header teks, dan badan. Hentikan dengan Ctrl+C di terminal server. Jika port dipakai, ubah port pada program dan perintah klien secara konsisten. Gunakan loopback karena latihannya hanya untuk komputer sendiri.

## Tutorial kecil — Pisahkan teks, JSON dan rute absen

Dalam callback, buat kondisi yang memeriksa `request.url`. Untuk `/status`, set header JSON, lalu gunakan `response.end(JSON.stringify({status:"siap"}))`. Pakai `return` agar cabang berikutnya tidak mengirim ulang. Untuk `/`, pertahankan respons teks. Untuk lainnya, set `response.statusCode = 404`, tulis badan pendek dan akhiri. Tulis prediksi tiga URL sebelum mencoba.

[Cek server minimum](sapa.mjs) sebagai pembanding setelah mengetik. `GET /status` menghasilkan 200 dan `{"status":"siap"}`; `GET /absen` menghasilkan 404. Ketik hasil `curl -i` lalu tandai status, header, dan badan. Pada salinan, sengaja lupa `return` di suatu cabang dan gunakan `response.headersSent` atau keluaran Node untuk menemukan ketika respons sudah ditutup. Perbaiki tanpa mengubah kontrak.

**Langkah berikutnya** · [13.01 — Uji kontrak Node lalu bandingkan Express](TEORI.md#mulai-dari-http-tanpa-framework).
