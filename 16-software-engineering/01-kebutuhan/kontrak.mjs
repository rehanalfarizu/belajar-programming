export function quote(conditions) {
  const { count, seats, fee } = conditions;
  if (!Number.isSafeInteger(count) || count < 1) return { accepted: false, reason: 'jumlah' };
  if (count > seats) return { accepted: false, reason: 'kapasitas' };
  return { accepted: true, total: count * fee };
}

if (import.meta.main) {
  for (const count of [0, 3, 4]) {
    console.log(JSON.stringify(quote({ count, seats: 3, fee: 2000 })));
  }
}
