let head = { value: 7, next: null };
head = { value: 4, next: head };

let current = head;
while (current !== null) {
  console.log(current.value);
  current = current.next;
}
