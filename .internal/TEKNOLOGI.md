# Strategi teknologi

Jalur utama memakai JavaScript dan Node.js, HTML/CSS, TypeScript, React, Express, SQL PostgreSQL, kemudian ORM Prisma. Perkenalkan Next.js dan NestJS setelah konsep yang mereka bungkus sudah bisa dijelaskan. Rust menyediakan jalur sistem setelah fondasi algoritma dan sistem operasi. Gunakan Node.js bawaan untuk sesi awal.

## Perbandingan saat kebutuhan muncul

Konteks penggunaan industri disajikan sebagai contoh jenis masalah. Ketersediaan SDK, versi, biaya dan API perlu diperiksa lagi saat lab terkait dibangun.

| Pilihan | Kegunaan dan kelebihan | Biaya atau batas | Prasyarat dan contoh penerapan |
| --- | --- | --- | --- |
| React / Vue | Komponen UI. React terintegrasi dengan jalur utama; Vue menyediakan pendekatan template reaktif yang dapat dibandingkan. | Keduanya memerlukan keputusan tentang build, state dan pengujian. | DOM dan TypeScript; aplikasi katalog atau admin. |
| Next.js / React client dengan router | Next.js menyediakan mekanisme rendering server dan framework routing; router di klien cocok untuk SPA. | Rendering server menambah deployment dan perilaku cache. | React, HTTP, model data; katalog publik atau dashboard internal. |
| Express / NestJS / Laravel | Express tipis, NestJS memberi susunan modul terarah, Laravel menyediakan workflow PHP yang terpadu. | Express memberi lebih banyak keputusan lokal; NestJS menambah konvensi; Laravel menambah runtime PHP. | HTTP, REST dan pengujian; API inventaris. |
| SQL langsung / Prisma / Drizzle | SQL transparan untuk query plan; ORM atau query builder membantu akses bertipe dan produktivitas. | Abstraksi dapat menyembunyikan query dan menambah langkah migrasi. | SQL dan PostgreSQL; transaksi toko. |
| State lokal / Zustand / TanStack Query | Pilih menurut jenis state. State lokal cukup bila hanya satu bagian. Zustand menyimpan state bersama. TanStack Query menangani data server dan cache. | Global state dan cache menambah sinkronisasi serta pengujian perilaku usang. | React; filter dashboard atau daftar sinkron server. |
| REST / GraphQL / WebSocket | REST untuk permintaan–respons, GraphQL untuk bentuk data yang dipilih klien, WebSocket untuk komunikasi dua arah yang terus hidup. | GraphQL memerlukan kontrol biaya query; WebSocket memerlukan lifecycle koneksi dan penanganan putus. | HTTP, autentikasi; katalog, agregasi data, atau pembaruan status. |
| PostgreSQL / Redis / MongoDB | Relasi dan transaksi; penyimpanan in-memory untuk kebutuhan seperti cache; model dokumen untuk pola akses yang sesuai. | Setiap sistem menambah operasi, validasi konsistensi atau trade-off persistensi. | Model data, ukuran workload; order store, cache, atau katalog dokumen. |
| Docker Compose / Kubernetes | Compose membantu menjalankan beberapa layanan lokal. Kubernetes mengatur workload pada klaster yang memang butuh orkestrasi. | Klaster membutuhkan pengelolaan jaringan, izin, monitoring dan biaya perawatan. | Linux, server, deployment dan observabilitas; lab deployment. |
| React Native | UI perangkat bergerak memakai model komponen React. | Perangkat nyata, API native, store dan rilis menambah area kerja. | React dan aksesibilitas; aplikasi inventaris genggam. |
| Node.js / Go / Rust / Python | Node.js berbagi bahasa dengan web. Go cocok dievaluasi untuk layanan dan tooling. Rust memberi kendali sumber daya. Python punya ekosistem pemrosesan data. | Mengganti bahasa menambah beban toolchain, kurva belajar, dan operasi. | Ukur baseline; bandingkan alat CLI, job data atau layanan backend. |
