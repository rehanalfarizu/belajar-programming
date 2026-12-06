const original = [4, 2, 3];
const scores = [...original];

for (let i = 1; i < scores.length; i += 1) {
  const current = scores[i];
  let j = i - 1;

  while (j >= 0 && scores[j] > current) {
    scores[j + 1] = scores[j];
    j -= 1;
  }

  scores[j + 1] = current;
}

console.log(JSON.stringify(scores));
console.log(JSON.stringify(original));
