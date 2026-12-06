const form = document.querySelector('#stockForm');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  console.log('Form diterima');
});
