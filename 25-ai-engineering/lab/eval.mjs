import { answerQuestion, extractiveModel } from './asisten.mjs';
import { documents } from './dokumen.mjs';

const dataset = [
  { question: 'Berapa jam perpustakaan?', kind: 'answer', citation: 'jam', contains: '08.00' },
  { question: 'Berapa lama pinjam buku?', kind: 'answer', citation: 'pinjam', contains: 'tujuh hari' },
  { question: 'Bagaimana pesan ruang belajar?', kind: 'answer', citation: 'ruang', contains: 'meja layanan' },
  { question: 'Adakah jadwal konser keliling?', kind: 'insufficient' },
  { question: 'Data astronomi planet Neptunus?', kind: 'insufficient' },
];

export async function evaluate(model) {
  let kindCorrect = 0;
  let evidenceCorrect = 0;
  for (const item of dataset) {
    const response = await answerQuestion({ question: item.question, audience: 'public', documents, model });
    kindCorrect += Number(response.kind === item.kind);
    if (item.kind === 'answer') {
      evidenceCorrect += Number(response.kind === 'answer'
        && response.citations.includes(item.citation) && response.answer.includes(item.contains));
    }
  }
  return { kindCorrect, total: dataset.length, evidenceCorrect, answerable: dataset.filter(({ kind }) => kind === 'answer').length };
}

if (import.meta.main) console.log(JSON.stringify(await evaluate(extractiveModel)));
