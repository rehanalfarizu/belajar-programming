const location = new URL('https://latihan.example/agenda');
location.searchParams.set('hari', 'Senin Siang');
console.log(location.searchParams.toString());

async function readAgenda(load) {
  const response = await load();
  if (!response.ok) return 'Jadwal tidak tersedia';
  const data = await response.json();
  return Array.isArray(data.items) ? `${data.items.length} kegiatan` : 'Data tidak sesuai';
}

console.log(await readAgenda(async () => new Response('{"items":["Diskusi"]}')));
console.log(await readAgenda(async () => new Response('{}', { status: 503 })));
