const start = Date.parse('2026-12-03T00:00:00.000Z');
const elapsed = 24 * 60 * 60 * 1000;
console.log(new Date(start + elapsed).toISOString());
