import assert from 'node:assert/strict';
import { test } from 'node:test';
import { estimate, mapRequirements } from './karier.mjs';

test('peta kerja menelusuri bukti relevan dan mencatat kekosongan', () => {
  const requirements = [
    { skill: 'HTTP', required: true, evidenceId: 'fixture' },
    { skill: 'Kubernetes', required: true, evidenceId: 'fixture' },
    { skill: 'React', required: false, evidenceId: 'guided' },
  ];
  const evidence = [
    { id: 'fixture', level: 'done', skills: ['HTTP'], reference: 'uji HTTP commit latihan' },
    { id: 'guided', level: 'guided', skills: ['React'], reference: 'demo lokal terbimbing' },
  ];
  assert.deepEqual(mapRequirements(requirements, evidence), [
    { skill: 'HTTP', required: true, readiness: 'done', reference: 'uji HTTP commit latihan' },
    { skill: 'Kubernetes', required: true, readiness: 'missing', reference: null },
    { skill: 'React', required: false, readiness: 'guided', reference: 'demo lokal terbimbing' },
  ]);
  assert.throws(() => mapRequirements([], [evidence[0], evidence[0]]), TypeError);
});

test('estimasi menyimpan rentang jam dan menuntut asumsi', () => {
  assert.deepEqual(estimate([
    { low: 1, high: 2, assumption: 'fixture dan schema tersedia' },
    { low: 2.5, high: 5, assumption: 'satu putaran review' },
  ]), { lowHours: 3.5, highHours: 7 });
  assert.throws(() => estimate([{ low: 5, high: 1, assumption: 'simulasi' }]), TypeError);
  assert.throws(() => estimate([{ low: 1, high: 2, assumption: '' }]), TypeError);
});
