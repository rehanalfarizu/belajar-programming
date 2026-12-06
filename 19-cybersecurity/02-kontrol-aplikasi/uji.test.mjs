import assert from 'node:assert/strict';
import { test } from 'node:test';
import { auditRecord, checkAccess } from './kontrol.mjs';

test('membedakan sesi absen, izin scope, izin pemilik, dan peran baca', () => {
  const row = { owner: 'A' };
  const member = { id: 'A', role: 'member', scopes: ['read:reports'] };
  assert.equal(checkAccess(null, row, 'read'), 401);
  assert.equal(checkAccess(member, row, 'read'), 200);
  assert.equal(checkAccess(member, row, 'write'), 403);
  assert.equal(checkAccess({ ...member, id: 'B' }, row, 'read'), 403);
  const reviewer = { id: 'B', role: 'reviewer', scopes: ['read:reports', 'write:reports'] };
  assert.equal(checkAccess(reviewer, row, 'read'), 403);
  assert.equal(checkAccess({ ...reviewer, assignedOwners: ['C'] }, row, 'read'), 403);
  const assigned = { ...reviewer, assignedOwners: ['A'] };
  assert.equal(checkAccess(assigned, row, 'read'), 200);
  assert.equal(checkAccess(assigned, row, 'write'), 403);
  assert.equal(checkAccess(reviewer, row, 'write'), 403);
  assert.equal(checkAccess(reviewer, row, 'lain'), 403);
});

test('audit hanya memuat field yang diperlukan', () => {
  assert.deepEqual(auditRecord({
    requestId: 'abcdef0123456789',
    action: 'write-report',
    status: 403,
    payload: 'contoh data tidak perlu dicatat',
  }), { requestId: 'abcdef0123456789', action: 'write-report', status: 403 });
  assert.deepEqual(auditRecord({ requestId: 'teks bebas', action: 'nilai bebas', status: 'sukses' }), {
    requestId: 'invalid', action: 'other', status: 500,
  });
});
