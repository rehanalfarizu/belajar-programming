function readStock(text) {
  try {
    const stock = JSON.parse(text).stock;
    if (!Number.isSafeInteger(stock) || stock < 0) {
      throw new RangeError('Stok harus bilangan bulat nonnegatif');
    }
    return stock;
  } catch {
    throw new SyntaxError('JSON stok tidak valid');
  }
}

try {
  readStock('{"stock":-1}');
} catch (error) {
  console.log(error.name);
}
