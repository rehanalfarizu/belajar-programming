async function checkStock(loadStock, requested) {
  const stock = await loadStock();
  return stock >= requested;
}

async function loadSampleStock() {
  return 5;
}

console.log(await checkStock(loadSampleStock, 4));
