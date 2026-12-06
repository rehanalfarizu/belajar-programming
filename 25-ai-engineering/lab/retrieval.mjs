function vector(text) {
  const counts = new Map();
  for (const word of text.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? []) {
    if (word.length < 3) continue;
    counts.set(word, (counts.get(word) ?? 0) + 1);
  }
  return counts;
}

function similarity(left, right) {
  const length = (counts) => Math.sqrt([...counts.values()].reduce((sum, value) => sum + value ** 2, 0));
  const magnitude = length(left) * length(right);
  if (magnitude === 0) return 0;
  const dot = [...left].reduce((sum, [word, count]) => sum + count * (right.get(word) ?? 0), 0);
  return dot / magnitude;
}

export function retrieve(question, documents, audience) {
  const lookup = vector(question);
  return documents
    .filter((document) => document.audience === 'public' || (audience === 'staff' && document.audience === 'staff'))
    .map(({ id, text }) => ({ id, text: text.slice(0, 2_000), score: similarity(lookup, vector(text.slice(0, 2_000))) }))
    .filter(({ score }) => score >= 0.2)
    .sort((left, right) => right.score - left.score || left.id.localeCompare(right.id))
    .slice(0, 3);
}
