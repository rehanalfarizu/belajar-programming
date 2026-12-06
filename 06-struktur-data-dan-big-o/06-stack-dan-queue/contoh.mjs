const history = [];
history.push('A');
history.push('B');
console.log('Undo:', history.pop());

const pending = [];
pending.push('A');
pending.push('B');
console.log('Dilayani:', pending.shift());
