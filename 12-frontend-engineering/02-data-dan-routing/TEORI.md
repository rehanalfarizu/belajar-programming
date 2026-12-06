# 12.02 — Pisahkan state, rute, dan respons data

**Prasyarat** · [12.01](../01-reaktivitas/TEORI.md) dan Fetch Modul 10.

## Tutorial kecil — Sambungkan efek yang nyata

Tambahkan `useRef<HTMLInputElement>(null)` ke input salinan. Pada klik Bersihkan, kosongkan query dan panggil `input.current?.focus()`. Ref menjaga nilai antarrender tanpa menjadwalkan render. Coba `useEffect` untuk mengubah judul dokumen, simpan judul lama, lalu pulihkan pada cleanup. Untuk hasil filter yang dapat diturunkan langsung, hitung saat render dahulu. Custom hook menamai logika yang bisa digunakan ulang. Bandingkan profil saat menambah `useMemo` untuk filter serta `useCallback` untuk handler yang melewati komponen `memo`.

## Tutorial kecil — Ikuti pemilik state lintas rute

Buat komponen katalog dan ringkasan. Tetapkan dua rute melalui `BrowserRouter`, `Routes`, `Route`, dan `Link`. Tulis state pilihan lokal di katalog dan uji pindah pergi lalu kembali. Jelaskan kapan komponen dilepas. Pertahankan pilihan melalui state induk atau store yang dipakai dua rute. Di [contoh](../01-reaktivitas/aplikasi.tsx), Context menyediakan locale dan Zustand menyediakan pilihan bersama. Pilih bagian store yang dibaca tiap komponen. Latih state lokal sebelum store global.

## Tutorial kecil — Pisahkan data server

Dengan `QueryClientProvider`, sediakan cache query. Tambah `useQuery` untuk `activities`. Key menandai cache, dan `queryFn` melakukan Fetch serta validasi bentuk data. Tampilkan keadaan `isPending`, `isError`, dan sukses. Error boundary menangani kegagalan render yang sampai ke batasnya. Status penolakan Fetch ditangani melalui query. Prediksi keluaran untuk fixture kosong, status 503, dan data sah. Ubah satu fixture di salinan dan ulangi.

**Mandiri** · Buat ringkasan jumlah pilihan. Uji bahwa pilihan bertahan saat navigasi, gagal dengan pesan jelas saat sumber data rusak, dan tombol bersihkan mengembalikan fokus. **Selesai jika** kamu bisa menjelaskan aliran URL, store, query dan efek. Uji `npm test --prefix 12-frontend-engineering/01-reaktivitas`.

**Langkah berikutnya** · [12.03 — Uji tampilan dan batas optimasi](../03-kualitas-frontend/TEORI.md).

**Rujukan** · [R29](../../.internal/research/REFERENSI.md#r29), [R80](../../.internal/research/REFERENSI.md#r80), [React Router](https://reactrouter.com/start/declarative/routing), [TanStack Query](https://tanstack.com/query/latest/docs/framework/react/overview).
