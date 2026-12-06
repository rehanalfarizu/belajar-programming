import assert from 'node:assert/strict';
import { test } from 'node:test';
import { answerQuestion, extractiveModel, runReadTool } from './asisten.mjs';
import { documents } from './dokumen.mjs';
import { evaluate } from './eval.mjs';
import { openAIModel } from './provider.mjs';
import { retrieve } from './retrieval.mjs';

const basic = { question: 'kapan jam perpustakaan?', audience: 'public', documents };

test('retrieval memfilter otorisasi, merangking dan abstain tanpa bukti', async () => {
  assert.equal(retrieve(basic.question, documents, 'public')[0].id, 'jam');
  assert.ok(!retrieve('jam pelatihan petugas', documents, 'public').some(({ id }) => id === 'petugas'));
  assert.equal(retrieve('jam pelatihan petugas', documents, 'staff')[0].id, 'petugas');
  const result = await answerQuestion({ ...basic, question: 'konser planet', model: () => assert.fail('tanpa bukti') });
  assert.equal(result.kind, 'insufficient');
});

test('adapter hanya melepaskan kutipan pada bukti yang tersedia', async () => {
  const result = await answerQuestion({ ...basic, model: extractiveModel });
  assert.equal(result.kind, 'answer');
  assert.deepEqual(result.citations, ['jam']);
  const unavailable = await answerQuestion({
    ...basic, model: () => ({ reply: { kind: 'answer', answer: 'tidak terdukung', citations: ['petugas'] } }),
  });
  assert.equal(unavailable.kind, 'invalid-output');
  assert.deepEqual(unavailable.citations, []);
});

test('timeout membatasi penantian walau adapter belum selesai', async () => {
  let seen;
  const result = await answerQuestion({
    ...basic, model: ({ signal }) => { seen = signal; return new Promise(() => {}); }, timeoutMs: 10,
  });
  assert.equal(result.kind, 'model-unavailable');
  assert.equal(seen.aborted, true);
});

test('tool hanya menerima kemampuan baca yang telah ditentukan', () => {
  const tools = { status: (service) => ({ kind: 'status', service }) };
  assert.deepEqual(runReadTool({ name: 'status', arguments: { service: 'booking' } }, tools),
    { kind: 'status', service: 'booking' });
  assert.equal(runReadTool({ name: 'ubah', arguments: { service: 'booking' } }, tools).kind, 'tool-denied');
  assert.equal(runReadTool({ name: 'status', arguments: { service: 'lain' } }, tools).kind, 'tool-denied');
});

test('adapter OpenAI mengirim kontrak dan membaca respons dari transport fixture', async () => {
  const model = openAIModel({
    apiKey: 'fixture-public', modelName: 'model-fixture',
    send: async (url, options) => {
      assert.equal(url, 'https://api.openai.com/v1/responses');
      const payload = JSON.parse(options.body);
      assert.equal(payload.store, false);
      assert.equal(payload.text.format.strict, true);
      assert.ok(!payload.input.includes('pelatihan petugas'));
      return Response.json({
        status: 'completed', output: [{ type: 'message', content: [{ type: 'output_text', text: '{"kind":"answer","answer":"08.00","citations":["jam"]}' }] }],
        usage: { input_tokens: 12, output_tokens: 8 },
      });
    },
  });
  const result = await answerQuestion({ ...basic, model });
  assert.equal(result.kind, 'answer');
  assert.deepEqual(result.usage, { input: 12, output: 8 });
});

test('dataset memeriksa kelas dan isi berbasis bukti secara terpisah', async () => {
  assert.deepEqual(await evaluate(extractiveModel), { kindCorrect: 5, total: 5, evidenceCorrect: 3, answerable: 3 });
  const baseline = await evaluate(() => ({ reply: { kind: 'insufficient', answer: '', citations: [] } }));
  assert.equal(baseline.evidenceCorrect, 0);
  assert.equal(baseline.kindCorrect, 2);
});
