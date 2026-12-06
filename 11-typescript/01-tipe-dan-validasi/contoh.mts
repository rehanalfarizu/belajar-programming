type StockCheck = { valid: true; stock: number } | { valid: false };

function checkStock(value: unknown): StockCheck {
  if (typeof value === 'number' && Number.isSafeInteger(value) && value >= 0) {
    return { valid: true, stock: value };
  }
  return { valid: false };
}

for (const text of ['5', '"5"']) {
  const result = checkStock(JSON.parse(text));

  if (result.valid) {
    console.log('Stok:', result.stock);
  } else {
    console.log('Stok tidak sah');
  }
}
