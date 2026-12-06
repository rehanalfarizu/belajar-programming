const AMBANG_AKUN_LATIHAN = 3;
const AMBANG_SUMBER_LATIHAN = 6;

export function perluBatasiLogin({ gagalAkun, gagalSumber }) {
  for (const hitungan of [gagalAkun, gagalSumber]) {
    if (!Number.isSafeInteger(hitungan) || hitungan < 0) {
      throw new RangeError('Hitungan kegagalan harus bilangan bulat nonnegatif');
    }
  }

  return gagalAkun >= AMBANG_AKUN_LATIHAN || gagalSumber >= AMBANG_SUMBER_LATIHAN;
}

if (import.meta.main) {
  const contoh = [
    { gagalAkun: 2, gagalSumber: 5 },
    { gagalAkun: 3, gagalSumber: 5 },
    { gagalAkun: 0, gagalSumber: 6 },
  ];

  for (const hitungan of contoh) {
    const keputusan = perluBatasiLogin(hitungan) ? 'batasi sementara' : 'lanjut ke verifikasi';
    console.log(keputusan);
  }
}
