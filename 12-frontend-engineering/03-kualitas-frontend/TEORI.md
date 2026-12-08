# 12.03 — Uji tampilan dan batas optimasi

**Prasyarat** · [12.02](../02-data-dan-routing/TEORI.md), cascade dan media query Modul 09.

## Model mental — CSS build, pemeriksaan interaksi, dan biaya

Pada gaya biasa, selector mencocokkan kelas dan cascade memutuskan deklarasi. Pada Tailwind, kandidat utility dari sumber dipetakan ke aturan CSS pada build. Class yang sudah lengkap seperti `text-red-700` dapat ditemukan. Jika membuat class dari string parsial, build mungkin tidak memiliki kandidat utuh. Petakan variasi ke string yang sudah lengkap, lalu gunakan DevTools untuk memeriksa rule hasil build sebelum menyimpulkan masalah ada pada komponen.

Tes komponen mengamati perilaku dari API atau DOM simulasi. Playwright membuka browser dan dapat memeriksa navigasi, fokus serta respons HTTP. Kontras, zoom, pembaca layar dan performa perlu pengamatan yang sesuai. Dalam variasi mandiri, catat satu hasil di setiap tingkat. Gunakan peran dan label sebagai kontrak, periksa perubahan tanpa mengandalkan selector internal, dan simpan batas fixture. Setelah build, periksa ukuran aset dan uji sekali dari hasil build. Token pengguna dan data pribadi tetap berada di sistem yang mengelola akses. Style, status tersembunyi, dan penyaringan tampilan bukan pengganti validasi atau izin di server.

## Tutorial kecil — Bandingkan stylesheet dan utility

Tulis deklarasi CSS biasa untuk grid satu kolom dengan `gap: .75rem`, lalu media query dua kolom. Di salinan Vite tambahkan plugin Tailwind dan impor `@import "tailwindcss";`. Ganti markup kartu dengan `className="grid gap-3 sm:grid-cols-2"` dan bandingkan computed styles pada viewport sempit dan lebar. Browser menjalankan CSS hasil build. Tailwind mendeteksi kandidat class dari berkas sumber, sehingga nama parsial yang dibentuk saat runtime bisa terlewat. Uji satu class fokus. Jelaskan biaya keputusan antara stylesheet sendiri dan utility pada banyak komponen.

## Tutorial kecil — Uji interaksi dari sudut pengguna

Baca [tes Vitest](../01-reaktivitas/katalog.test.tsx). Ketik satu pencarian `getByRole("textbox", { name: ... })`, lalu ketik input melalui simulasi pengguna. Cocokkan status, ketiadaan item yang tersaring dan fokus setelah menekan Bersihkan. Jalankan berikut:

```sh
npm run build --prefix 12-frontend-engineering/01-reaktivitas
npm test --prefix 12-frontend-engineering/01-reaktivitas
```

Untuk [Playwright](../01-reaktivitas/uji-browser/katalog.spec.ts), pasang Chromium dari folder lab dengan `npx playwright install chromium --only-shell`. Jalankan `npm run uji:browser --prefix 12-frontend-engineering/01-reaktivitas` dari akar. Runner memulai server loopback, lalu browser uji memeriksa pilihan lintas rute dan respons gagal. Periksa tambahan fokus keyboard, zoom, dan kontras.

**Mandiri** · Ubah label pada salinan dan tunjukkan kegagalan tes role + nama. Tambah kasus tanpa hasil. Rekam interaksi Profiler dengan banyak data sintetis sebelum dan setelah optimasi. **Selesai jika** klaim perbaikan mempunyai pengukuran, perubahan key atau label dapat didiagnosis, dan tes mencakup satu alur dari input sampai tampilan.

**Langkah berikutnya** · [12.04 — Pisahkan render server dan klien dengan Next.js](../04-next/TEORI.md).

**Rujukan** · [R29](../../.internal/research/REFERENSI.md#r29), [R27](../../.internal/research/REFERENSI.md#r27), [R58](../../.internal/research/REFERENSI.md#r58), [Playwright](https://playwright.dev/docs/writing-tests).
