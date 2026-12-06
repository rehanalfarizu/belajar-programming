import { answerQuestion, extractiveModel } from './asisten.mjs';
import { documents } from './dokumen.mjs';
import { openAIModel } from './provider.mjs';

const args = process.argv.slice(2);
const live = args[0] === '--live';
const question = live ? args.slice(1).join(' ') : args.join(' ');
const model = live
  ? openAIModel({ apiKey: process.env.OPENAI_API_KEY, modelName: process.env.AKADEMI_MODEL })
  : extractiveModel;
const result = await answerQuestion({ question, audience: 'public', documents, model, timeoutMs: live ? 10_000 : 800 });
console.log(JSON.stringify(result, null, 2));
