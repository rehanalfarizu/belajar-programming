const levels = new Set(['done', 'guided', 'planned']);

export function mapRequirements(requirements, evidence) {
  const byId = new Map();
  for (const item of evidence) {
    if (byId.has(item.id) || !levels.has(item.level)) throw new TypeError('bukti ganda atau tingkat tidak dikenal');
    byId.set(item.id, item);
  }
  return requirements.map(({ skill, required, evidenceId }) => {
    const item = byId.get(evidenceId);
    const matched = item && item.skills.includes(skill) && typeof item.reference === 'string' && item.reference.trim();
    return { skill, required, readiness: matched ? item.level : 'missing', reference: matched ? item.reference : null };
  });
}

export function estimate(tasks) {
  let low = 0;
  let high = 0;
  for (const task of tasks) {
    if (!Number.isFinite(task.low) || !Number.isFinite(task.high)
        || task.low < 0 || task.high < task.low || typeof task.assumption !== 'string'
        || !task.assumption.trim()) {
      throw new TypeError('rentang jam dan asumsi tugas diperlukan');
    }
    low += task.low;
    high += task.high;
  }
  return { lowHours: low, highHours: high };
}
