export function assess(options) {
  return options.map(({ name, scores }) => {
    if (typeof name !== 'string' || !name || !Array.isArray(scores) || scores.length !== 3
      || scores.some((score) => !Number.isInteger(score) || score < 0 || score > 2)) {
      throw new TypeError('nama dan tiga skor 0..2 diperlukan');
    }
    const [fit, operations, evidence] = scores;
    return { name, score: fit * 3 + operations + evidence * 2 };
  }).sort((left, right) => right.score - left.score || left.name.localeCompare(right.name));
}
