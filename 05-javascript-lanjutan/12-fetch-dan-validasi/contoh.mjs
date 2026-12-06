async function readStock(load) {
  const response = await load();
  if (!response.ok) throw new Error('Status HTTP tidak berhasil');
  const data = await response.json();
  return data.stock;
}
const loadSample = async () => new Response('{"stock":5}', { status: 200 });
console.log(await readStock(loadSample));
