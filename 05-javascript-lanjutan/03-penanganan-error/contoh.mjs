function readStock(text) {
  let candidate;
  try {
    candidate = JSON.parse(text);
  } catch {
    throw new SyntaxError('JSON stok tidak valid');
  }
  const stock = candidate?.stock;
  if (!Number.isSafeInteger(stock) || stock < 0) {
    throw new RangeError('Stok harus bilangan bulat nonnegatif');
  }
  return stock;
}

for (const text of ['{"stock":0}', '{"stock":-1}', '{']) {
  try {
    console.log(readStock(text));
  } catch (error) {
    console.log(error.name);
  }
}
