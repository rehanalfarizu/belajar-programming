# Modul 11 — TypeScript engineering

Masuk setelah [Final Project JavaScript browser](../10-javascript-browser/06-final-project.md). Gunakan Node.js dan compiler TypeScript dari lab pertama. Bagian ini melatih pembedaan kontrak compiler, perilaku JavaScript, dan validasi masukan di batas aplikasi.

1. [Tipe, `unknown`, dan validasi](01-tipe-dan-validasi/TEORI.md).
2. [Bentuk object, union dan narrowing](02-kontrak-struktural/TEORI.md).
3. [Generic, `keyof`, dan utility type](03-generic-dan-utility/TEORI.md).
4. [Modul, deklarasi dan konfigurasi](04-modul-dan-deklarasi/TEORI.md).
5. [Mini Project](05-mini-project.md) dan [Final Project](06-final-project.md).

Ketik dalam file `.mts` dan lihat diagnostik melalui `tsc`. `contoh.mts` merupakan contoh yang bisa dijalankan dengan Node setelah pengecekan. File debug pada sesi pertama sengaja gagal saat pemeriksaan tipe. Bedakan hasil `typecheck` dari hasil `node --test` pada kontrak perilaku. Mulai dari konfigurasi lab teruji dan gunakan salinan untuk diagnosis.

Untuk memeriksa satu berkas percobaan yang belum masuk `tsconfig.json`, jalankan compiler lab dari akar akademi. Ganti path terakhir dengan lokasi pekerjaanmu.

```sh
npm exec --offline --prefix 11-typescript/01-tipe-dan-validasi -- tsc --ignoreConfig --strict --noEmit --target es2022 --module nodenext 11-typescript/02-kontrak-struktural/agenda-saya.mts
```

**Langkah berikutnya** · [11.01 — Bedakan tipe TypeScript dan validasi](01-tipe-dan-validasi/TEORI.md).
