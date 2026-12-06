export function checkAccess(actor, row, operation) {
  if (actor === null) return 401;
  if (row === null) return 404;

  const key = operation === 'read' ? 'read:reports' : operation === 'write' ? 'write:reports' : null;
  if (key === null || !actor.scopes.includes(key)) return 403;
  if (row.owner === actor.id) return 200;
  const assigned = actor.assignedOwners?.includes(row.owner);
  if (actor.role === 'reviewer' && operation === 'read' && assigned) return 200;
  return 403;
}

export function auditRecord({ requestId, action, status }) {
  const id = typeof requestId === 'string' && /^[0-9a-f]{16}$/.test(requestId) ? requestId : 'invalid';
  const activity = ['read-report', 'write-report'].includes(action) ? action : 'other';
  const code = Number.isSafeInteger(status) && status >= 100 && status <= 599 ? status : 500;
  return { requestId: id, action: activity, status: code };
}

if (import.meta.main) {
  console.log(checkAccess(null, { owner: 'A' }, 'read'));
  console.log(checkAccess({ id: 'B', role: 'member', scopes: ['read:reports'] }, { owner: 'A' }, 'read'));
}
