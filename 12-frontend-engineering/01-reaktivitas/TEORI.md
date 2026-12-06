# 12.01 — Bangun komponen yang diperbarui oleh state

**Prasyarat** · [Final Project TypeScript](../../11-typescript/06-final-project.md), form dan event Modul 10, serta CSS Modul 09.

React membantu mendeskripsikan tampilan berdasarkan data. Pada satu formulir sederhana, DOM bawaan dapat mencukupi. Jika tampilan memiliki daftar, pilihan, dan formulir yang saling bergantung, komponen membantu menetapkan batas tanggung jawab. React memperkenalkan runtime, alat build, dan model render yang perlu dipahami.

```sh
npm ci --prefix 12-frontend-engineering/01-reaktivitas
npm run dev --prefix 12-frontend-engineering/01-reaktivitas
```

Buka localhost yang terlihat pada terminal. Vite mentransformasi TSX selama pengembangan. `index.html` memberi elemen `root`, dan `createRoot` pada `main.tsx` memasukkan pohon komponen pada elemen itu.

## Tutorial kecil — Render satu prop dahulu

Buat `Ringkasan.tsx` dalam salinan kerja. Ketik `export function Ringkasan({ count }: { count: number }) { return <p>{count} kegiatan</p>; }`. Nama kapital memberi tahu parser JSX bahwa ini komponen. `{count}` membaca nilai JavaScript. Uji dari entry point dengan `<Ringkasan count={0} />`, lalu ubah 0 menjadi 2 dan prediksi teks. Cek juga diagnostik jika tipe `count` diganti string.

## Tutorial kecil — Ubah state melalui input

Tambah `const [query, setQuery] = useState("")`. Anggota pertama adalah snapshot nilai untuk render itu. Anggota kedua menjadwalkan pembaruan. Pada input terkontrol hubungkan `value={query}` dan `onChange={(e) => setQuery(e.target.value)}`. Gunakan `map` untuk daftar dengan `key={item.id}` yang stabil. Tampilkan keadaan kosong ketika hasil filter nol. Jejaknya event → setter → render baru → hasil. Bandingkan dengan `textContent` dan event Modul 10 setelah mencoba sendiri.

Bandingkan dengan [katalog contoh](katalog.tsx). Coba daftar dua item, pencarian satu kecocokan, pencarian kosong, dan kasus tanpa hasil. **Mandiri** · Buat komponen tiga kartu ruang dengan input pencarian berlabel dan tombol bersihkan. Buktikan bahwa typing memperbarui daftar dan jelaskan hubungan id serta key. **Evaluasi** `npm test --prefix 12-frontend-engineering/01-reaktivitas`.

**Langkah berikutnya** · [12.02 — Pisahkan state, rute, dan respons data](../02-data-dan-routing/TEORI.md).

**Rujukan** · [R29](../../.internal/research/REFERENSI.md#r29), [R28](../../.internal/research/REFERENSI.md#r28).
