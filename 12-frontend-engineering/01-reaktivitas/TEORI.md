# 12.01 — Bangun komponen yang diperbarui oleh state

**Prasyarat** · [Final Project TypeScript](../../11-typescript/06-final-project.md), form dan event Modul 10, serta CSS Modul 09.

React membantu mendeskripsikan tampilan berdasarkan data. Pada satu formulir sederhana, DOM bawaan dapat mencukupi. Jika tampilan memiliki daftar, pilihan, dan formulir yang saling bergantung, komponen membantu menetapkan batas tanggung jawab. React memperkenalkan runtime, alat build, dan model render yang perlu dipahami.

```sh
npm ci --prefix 12-frontend-engineering/01-reaktivitas
npm run dev --prefix 12-frontend-engineering/01-reaktivitas
```

Buka localhost yang terlihat pada terminal. Vite mentransformasi TSX selama pengembangan. `index.html` memberi elemen `root`, dan `createRoot` pada `main.tsx` memasukkan pohon komponen pada elemen itu.

## Model mental — Dari aksi ke DOM

Dalam versi JavaScript Modul 10, handler menulis perubahan ke DOM dan mengurus sinkronisasi daftar. Di React, komponen menerima props dari pemanggil dan membaca snapshot state yang ia miliki. JSX menyatakan susunan tampilan untuk data tersebut. Saat state diperbarui, React menjalankan komponen untuk menghitung hasil render, lalu commit memperbarui DOM pada bagian yang berubah. Render dapat selesai tanpa mutasi DOM jika hasilnya sama. Tempatkan efek seperti fokus, subscription atau judul halaman di handler atau tahap yang sesuai.

Pada daftar, `key` menghubungkan satu item dengan hasil render berikutnya. Gunakan ID stabil. Uji menghapus item pertama saat item kedua punya input atau fokus. Jika memakai indeks sebagai key, identitas bisa terikat ke posisi yang kini ditempati item lain. Props juga tidak otomatis menjadi state. Pertimbangkan nilai mana yang dapat dihitung langsung dengan `filter` agar program tidak menyimpan dua sumber kebenaran.

Lacak [entry point](main.tsx), `createRoot`, `AgendaApp`, lalu [katalog](katalog.tsx). Catat paket runtime dari `package.json` dan paket build/test yang diperlukan ketika mengembangkan. Uji fungsi filter sendiri ketika batas data penting, lalu interaksi dari sudut pandang pengguna. Untuk ukuran kecil, pilih DOM bawaan jika alurnya masih mudah dipahami. [React · Render and Commit](https://react.dev/learn/render-and-commit).

## Tutorial kecil — Render satu prop dahulu

Buat `Ringkasan.tsx` dalam salinan kerja. Ketik `export function Ringkasan({ count }: { count: number }) { return <p>{count} kegiatan</p>; }`. Nama kapital memberi tahu parser JSX bahwa ini komponen. `{count}` membaca nilai JavaScript. Uji dari entry point dengan `<Ringkasan count={0} />`, lalu ubah 0 menjadi 2 dan prediksi teks. Cek juga diagnostik jika tipe `count` diganti string.

## Tutorial kecil — Ubah state melalui input

Tambah `const [query, setQuery] = useState("")`. Anggota pertama adalah snapshot nilai untuk render itu. Anggota kedua menjadwalkan pembaruan. Pada input terkontrol hubungkan `value={query}` dan `onChange={(e) => setQuery(e.target.value)}`. Gunakan `map` untuk daftar dengan `key={item.id}` yang stabil. Tampilkan keadaan kosong ketika hasil filter nol. Jejaknya event → setter → render baru → hasil. Bandingkan dengan `textContent` dan event Modul 10 setelah mencoba sendiri.

Bandingkan dengan [katalog contoh](katalog.tsx). Coba daftar dua item, pencarian satu kecocokan, pencarian kosong, dan kasus tanpa hasil. **Mandiri** · Buat komponen tiga kartu ruang dengan input pencarian berlabel dan tombol bersihkan. Buktikan bahwa typing memperbarui daftar dan jelaskan hubungan id serta key. **Evaluasi** `npm test --prefix 12-frontend-engineering/01-reaktivitas`.

**Langkah berikutnya** · [12.02 — Pisahkan state, rute, dan respons data](../02-data-dan-routing/TEORI.md).

**Rujukan** · [R29](../../.internal/research/REFERENSI.md#r29), [R28](../../.internal/research/REFERENSI.md#r28).
