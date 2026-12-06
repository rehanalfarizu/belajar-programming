const form = document.querySelector('#stock-form');
const input = document.querySelector('#stock');
const status = document.querySelector('#stock-status');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const amount = input.valueAsNumber;

  if (!Number.isSafeInteger(amount) || amount < 0) {
    status.textContent = 'Masukkan stok bilangan bulat nonnegatif';
    return;
  }
  status.textContent = amount === 0 ? 'Stok habis' : 'Stok tersedia';
});
