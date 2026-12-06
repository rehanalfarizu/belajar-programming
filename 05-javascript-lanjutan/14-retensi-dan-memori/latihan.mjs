export function createHistory(limit) {
  // TODO: Batasi penyimpanan tiap riwayat dan kembalikan snapshot yang terpisah.
  return {
    record(id) {
      // TODO: Catat ID sesuai batas.
    },
    snapshot() {
      return [];
    },
  };
}
