import assert from 'node:assert/strict';
import { test } from 'node:test';
import { retrieve } from '../../25-ai-engineering/lab/retrieval.mjs';
import { approvedCorpus, audit, createReleaseGate } from './kebijakan.mjs';

const teams = {
  publisher: { id: 'P1', team: 'catalog', roles: ['publisher', 'reviewer'] },
  reviewer: { id: 'R1', team: 'catalog', roles: ['reviewer'] },
  other: { id: 'R2', team: 'booking', roles: ['reviewer', 'publisher'] },
};
const proposal = { name: 'publish-status', arguments: { resourceId: 'cat' } };

function fixture() {
  let time = 50;
  let count = 0;
  const resource = { id: 'cat', team: 'catalog', revision: 2, publicStatus: 'tersedia' };
  const gate = createReleaseGate({
    findResource: (id) => id === resource.id ? resource : undefined,
    clock: () => time, makeId: () => `uji-${++count}`, ttlMs: 30,
  });
  return { gate, expire: () => { time = 80; }, advanceRevision: () => { resource.revision += 1; } };
}

test('sumber tertinjau dan izin tim disaring sebelum ranking', () => {
  const documents = [
    { id: 'public', audience: 'public', reviewState: 'approved', text: 'jam katalog buka' },
    { id: 'internal', audience: 'staff', team: 'catalog', reviewState: 'approved', text: 'jam katalog internal' },
    { id: 'draft', audience: 'public', reviewState: 'pending', text: 'jam katalog alternatif' },
    { id: 'unscoped', audience: 'staff', reviewState: 'approved', text: 'jam katalog tanpa cakupan' },
  ];
  for (const actor of [null, teams.other]) {
    assert.deepEqual(retrieve('jam katalog', approvedCorpus(documents, actor), 'staff').map(({ id }) => id), ['public']);
  }
  assert.deepEqual(retrieve('jam katalog', approvedCorpus(documents, teams.publisher), 'staff').map(({ id }) => id),
    ['internal', 'public']);
});

test('permintaan menolak kemampuan di luar daftar, argumen tambahan dan tim asing', () => {
  const { gate } = fixture();
  assert.equal(gate.request(teams.publisher, { ...proposal, name: 'salin' }).kind, 'denied');
  assert.equal(gate.request(teams.publisher, { ...proposal, arguments: { resourceId: 'cat', extra: 'data' } }).kind, 'denied');
  assert.equal(gate.request(teams.other, proposal).kind, 'denied');
  assert.equal(gate.request(null, proposal).kind, 'denied');
});

test('butuh persetujuan orang kedua untuk tindakan yang sama dan hanya bisa digunakan sekali', () => {
  const { gate } = fixture();
  const pending = gate.request(teams.publisher, proposal);
  assert.equal(gate.execute(teams.publisher, pending.id).kind, 'denied');
  assert.equal(gate.review(teams.publisher, pending.id, true).kind, 'denied');
  assert.equal(gate.review(teams.other, pending.id, true).kind, 'denied');
  assert.equal(gate.review(teams.reviewer, pending.id, true).kind, 'approved');
  assert.equal(gate.execute({ ...teams.publisher, roles: [] }, pending.id).kind, 'denied');
  assert.equal(gate.execute(teams.other, pending.id).kind, 'denied');
  assert.deepEqual(gate.execute(teams.publisher, pending.id), {
    kind: 'published', resourceId: 'cat', revision: 2, status: 'tersedia',
  });
  assert.equal(gate.execute(teams.publisher, pending.id).kind, 'denied');
});

test('keputusan yang kadaluarsa atau ditolak tidak memberi efek', () => {
  const { gate, expire } = fixture();
  const declined = gate.request(teams.publisher, proposal);
  assert.equal(gate.review(teams.reviewer, declined.id, false).kind, 'declined');
  assert.equal(gate.execute(teams.publisher, declined.id).kind, 'denied');
  const accepted = gate.request(teams.publisher, proposal);
  assert.equal(gate.review(teams.reviewer, accepted.id, true).kind, 'approved');
  expire();
  assert.equal(gate.execute(teams.publisher, accepted.id).kind, 'expired');
  assert.equal(gate.execute(teams.publisher, accepted.id).kind, 'denied');
});

test('persetujuan hanya berlaku untuk revisi yang ditinjau', () => {
  const { gate, advanceRevision } = fixture();
  const pending = gate.request(teams.publisher, proposal);
  assert.equal(gate.review(teams.reviewer, pending.id, true).kind, 'approved');
  advanceRevision();
  assert.equal(gate.execute(teams.publisher, pending.id).kind, 'expired');
});

test('catatan audit hanya mengeluarkan peristiwa dan hasil', () => {
  assert.deepEqual(audit({ kind: 'denied', context: 'fixture latihan', token: 'fiktif' }), {
    operation: 'release-decision', outcome: 'denied',
  });
  assert.deepEqual(audit({ kind: 'free text' }), { operation: 'release-decision', outcome: 'invalid' });
});
