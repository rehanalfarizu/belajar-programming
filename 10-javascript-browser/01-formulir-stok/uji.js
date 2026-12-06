const frame = document.querySelector('#halaman');
const summary = document.querySelector('#hasil');
const useExample = new URLSearchParams(location.search).has('contoh');
const destination = new URL(useExample ? 'contoh.html' : 'latihan.html', location.href);

function verify(condition, message) {
  if (!condition) throw new Error(message);
}

frame.addEventListener('load', () => {
  try {
    const doc = frame.contentDocument;
    verify(doc, 'Jalankan halaman uji melalui server lokal.');
    if (doc.location.href !== destination.href) return;

    const form = doc.querySelector('#stock-form');
    const input = form?.querySelector('input#stock');
    const status = doc.querySelector('#stock-status');
    const browser = frame.contentWindow;
    verify(input?.labels.length > 0, 'Input stok memerlukan label.');
    verify(input.type === 'number' && input.required && input.min === '0' && input.step === '1',
      'Periksa tipe dan batas input stok.');
    verify(status?.getAttribute('aria-live') === 'polite', 'Status perlu dapat diumumkan.');
    const style = browser.getComputedStyle(form);
    verify(style.display === 'grid' && Number.parseFloat(style.rowGap) > 0,
      'Atur grid dan beri jarak antarbaris.');

    for (const [value, expected] of [
      ['0', 'Stok habis'],
      ['2', 'Stok tersedia'],
      ['1.5', 'Masukkan stok bilangan bulat nonnegatif'],
      ['-1', 'Masukkan stok bilangan bulat nonnegatif'],
      ['', 'Masukkan stok bilangan bulat nonnegatif'],
    ]) {
      input.value = value;
      const event = new browser.Event('submit', { cancelable: true });
      form.dispatchEvent(event);
      verify(event.defaultPrevented && status.textContent.trim() === expected,
        'Periksa hasil submit untuk input ' + JSON.stringify(value) + '.');
    }

    summary.textContent = 'Lulus: label, tata letak, dan lima kasus submit.';
  } catch (error) {
    summary.textContent = 'Gagal: ' + error.message;
  }
});

frame.src = destination.href;
