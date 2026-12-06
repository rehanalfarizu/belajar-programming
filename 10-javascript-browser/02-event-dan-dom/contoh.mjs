const rows = [{ id: 'a', active: false }, { id: 'b', active: false }];
const toggle = new Event('pilih');
const list = new EventTarget();

list.addEventListener('pilih', () => {
  const item = rows.find((row) => row.id === 'b');
  item.active = !item.active;
});

list.dispatchEvent(toggle);
console.log(JSON.stringify(rows));
