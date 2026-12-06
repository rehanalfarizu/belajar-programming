import { performance } from 'node:perf_hooks';
import { retrieve } from './retrieval.mjs';

const abstain = () => ({ kind: 'insufficient', answer: '', citations: [] });

function validateReply(reply, evidence) {
  if (reply?.kind === 'insufficient' && reply.answer === '' && Array.isArray(reply.citations) && reply.citations.length === 0) {
    return abstain();
  }
  const visible = new Set(evidence.map(({ id }) => id));
  if (reply?.kind !== 'answer'
      || typeof reply.answer !== 'string' || !reply.answer.trim() || reply.answer.length > 600
      || !Array.isArray(reply.citations) || !reply.citations.length || reply.citations.length > visible.size
      || new Set(reply.citations).size !== reply.citations.length
      || reply.citations.some((id) => !visible.has(id))) {
    return { ...abstain(), kind: 'invalid-output' };
  }
  return { kind: 'answer', answer: reply.answer, citations: [...reply.citations] };
}

export async function answerQuestion({ question, audience, documents, model, timeoutMs = 800 }) {
  if (typeof question !== 'string' || !question.trim() || question.length > 500) {
    return { ...abstain(), kind: 'invalid-input' };
  }
  if (!Number.isInteger(timeoutMs) || timeoutMs < 1 || timeoutMs > 30_000) {
    throw new RangeError('timeout di luar batas laboratorium');
  }
  const evidence = retrieve(question, documents, audience);
  if (evidence.length === 0) return abstain();
  const clock = performance.now();
  const controller = new AbortController();
  let timer;
  try {
    const deadline = new Promise((_, reject) => {
      timer = setTimeout(() => {
        controller.abort();
        reject(new Error('deadline'));
      }, timeoutMs);
    });
    const result = await Promise.race([
      model({ question, evidence, signal: controller.signal }),
      deadline,
    ]);
    const reply = validateReply(result?.reply, evidence);
    const usage = result?.usage;
    const hasUsage = Number.isSafeInteger(usage?.input) && usage.input >= 0
      && Number.isSafeInteger(usage?.output) && usage.output >= 0;
    return { ...reply, elapsedMs: performance.now() - clock, ...(hasUsage ? { usage: { input: usage.input, output: usage.output } } : {}) };
  } catch {
    return { ...abstain(), kind: 'model-unavailable', elapsedMs: performance.now() - clock };
  } finally {
    clearTimeout(timer);
  }
}

export function extractiveModel({ evidence }) {
  const first = evidence[0];
  return { reply: { kind: 'answer', answer: first.text, citations: [first.id] } };
}

export function runReadTool(proposal, tools) {
  if (proposal?.name !== 'status' || !Object.hasOwn(tools, 'status')
      || typeof proposal.arguments?.service !== 'string' || !Object.hasOwn(proposal.arguments, 'service')
      || !['catalog', 'booking'].includes(proposal.arguments.service)
      || Object.keys(proposal.arguments).length !== 1) {
    return { kind: 'tool-denied' };
  }
  return tools.status(proposal.arguments.service);
}
