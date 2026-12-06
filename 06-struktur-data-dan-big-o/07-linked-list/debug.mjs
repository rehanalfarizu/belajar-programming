let current = { value: 4, next: { value: 7, next: null } };
while (current.next !== null) {
  console.log(current.value);
  current = current.next;
}
