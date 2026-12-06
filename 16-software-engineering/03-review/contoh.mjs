export function toReport({ id, count, label }) {
  return {
    id,
    count,
    label: label?.trim() || 'Belum diberi nama',
  };
}

if (import.meta.main) {
  console.log(JSON.stringify(toReport({ id: 'a', count: 0 })));
  console.log(JSON.stringify(toReport({ id: 'b', count: 4, label: ' Rak B ' })));
}
