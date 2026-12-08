# 12.04 — Pisahkan render server dan klien dengan Next.js

**Prasyarat** · [12.03](../03-kualitas-frontend/TEORI.md), dasar URL serta request Modul 10.

## Model mental — Server Components, HTML awal, dan hidrasi

Lab ini menggunakan App Router. `app/layout.jsx` menetapkan kerangka HTML dan `app/page.jsx` memberi halaman awal. Pada server, framework dapat menjalankan Server Components untuk membaca data, lalu menyiapkan hasil yang bisa dirangkai ke halaman. Pada pemuatan awal, browser menerima HTML dan data yang diperlukan framework. Client Components memberi bagian yang bisa mengelola state dan handler setelah hidrasi. Batas `'use client'` dimulai dari modul yang ditandai serta graf import kliennya. Dorong interaktivitas ke bagian yang membutuhkannya agar data server dan modul berat tidak ikut masuk tanpa alasan.

Buat tabel sebelum menjalankan. Untuk rute `/` cek heading. Untuk rute detail sah cek nama kegiatan. Untuk ID absen cek 404. Untuk `GET /api/agenda` cek status, tipe media dan daftar. Untuk tombol cek keluaran HTML awal lalu perilaku keyboard dan perubahan setelah interaksi. Buat satu kontrol yang hanya membaca HTML agar dapat membedakan bukti render server dari bukti browser.

Pada deploy, jalankan build dan serve hasil production dengan runtime yang sesuai. Putuskan cache per sumber. Data jadwal publik dapat menerima kebijakan freshness berbeda dari data operator. Akses data privat diperiksa di server pada tiap jalur yang relevan. Jangan memasukkan token ke props klien atau environment publik. Gunakan satu fixture nyata untuk membandingkan kebutuhan HTML awal, latensi, konfigurasi server dan pemeliharaan terhadap Vite SPA. [Next.js · Server and Client Components](https://nextjs.org/docs/app/getting-started/server-and-client-components).

## Tutorial kecil — Tempatkan halaman pada rute

Pada Vite, router mencocokkan URL ke komponen klien. App Router menentukan rute dari berkas dan dapat menyiapkan HTML dari komponen server. Biayanya build server, aturan cache, dan batas peran server–klien. Dari akar jalankan:

```sh
npm ci --prefix 12-frontend-engineering/04-next
npm run dev --prefix 12-frontend-engineering/04-next
```

Pada salinan, buat `app/layout.jsx` dengan `html` dan `body`, lalu buat `app/page.jsx` dengan `h1`. Tambahkan `app/agenda/[id]/page.jsx`. Kurung siku dalam nama folder menjadi parameter. Pada versi lab, `await params` memberi id. Cari id pada fixture, panggil `notFound()` bila tidak ada, dan verifikasi URL `/agenda/diskusi` serta `/agenda/tidak-ada`.

## Tutorial kecil — Tambahkan pulau interaktif

Tambahkan komponen tombol dalam `mark-button.jsx`. Gunakan `'use client'` saat komponen memerlukan event dan `useState`. Pendeklarasian batas ini ikut memengaruhi bundel klien. Pakai data yang dapat diserialisasi ketika melewati batas dari server. Bandingkan HTML awal dari `curl` dengan UI setelah tombol ditekan. Buat route handler `GET` di `app/api/agenda/route.js` dan periksa respons JSON. `generateStaticParams` memberi daftar rute yang dapat dibangun sebelumnya. Cache perlu kebijakan berbeda ketika data aktual berubah atau bersifat pribadi.

**Mandiri** · Buat dua lokasi kegiatan dan satu rute detail baru. Uji 404, judul server, serta fokus dan perubahan tombol. Jelaskan kapan SPA dari Vite mencukupi. **Selesai jika** data, import, dan batas server–klien dapat ditunjukkan serta `npm run build --prefix 12-frontend-engineering/04-next` lulus.

**Langkah berikutnya** · [Mini Project — Favorit ruang belajar](../05-mini-project.md).

**Rujukan** · [R40](../../.internal/research/REFERENSI.md#r40), [R29](../../.internal/research/REFERENSI.md#r29).
