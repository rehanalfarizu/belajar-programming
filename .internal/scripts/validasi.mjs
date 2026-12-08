import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../../', import.meta.url));
const sessions = JSON.parse(readFileSync(path.join(root, '.internal/sesi.json'), 'utf8'));
const matrix = readFileSync(path.join(root, '.internal/CAKUPAN.md'), 'utf8');
const workspace = JSON.parse(readFileSync(path.join(root, 'Belajar.code-workspace'), 'utf8'));
const moduleRows = Array.from(matrix.matchAll(
  /^\| `([0-9]{2})` \| ([^|]+) \| (NOT_STARTED|IN_PROGRESS|IMPLEMENTED|VERIFIED|BLOCKED) \|/gm,
));
// Integritas rekaman review; kualitas isi tetap dinilai lewat pembacaan dan bukti per gate.
const pedagogyRows = Array.from(matrix.matchAll(
  /^\| \[(\d{2}\.\d{2})\]\(([^)]+)\) \| ([SPKR]) \| ([SPKR]) \| ([SPKR]) \| ([SPKR]) \| ([SPKR]) \| ([SPKR]) \| ([SPKR]) \| ([SPKR]) \| (.+) \|$/gm,
));
const errors = [];
const requireComplete = process.argv.includes('--lengkap');
const seenIds = new Set();
const seenFiles = new Set();
const syntaxExceptions = new Set();
let exampleCount = 0;
let linkCount = 0;
let separateLabCount = 0;

function check(label, verify) {
  try {
    verify();
  } catch (error) {
    errors.push(label + ' — ' + error.message);
  }
}

function runProgram(command, args) {
  const result = spawnSync(command, args, {
    cwd: root,
    encoding: 'utf8',
    timeout: 10000,
  });
  assert.ifError(result.error);
  assert.equal(result.status, 0, result.stderr || result.stdout);
  return result.stdout;
}

function runNode(args) {
  return runProgram(process.execPath, args);
}

function fileInsideRoot(relativePath) {
  assert.equal(typeof relativePath, 'string', 'Path wajib berupa teks');
  assert.ok(!path.isAbsolute(relativePath), 'Path wajib relatif ke repositori');
  const resolved = path.resolve(root, relativePath);
  assert.ok(resolved.startsWith(root), 'Path berada di luar repositori');
  assert.ok(existsSync(resolved) && statSync(resolved).isFile(), 'Berkas tidak ditemukan: ' + relativePath);
  return resolved;
}

function listFiles(directory) {
  const entries = readdirSync(directory, { withFileTypes: true });
  return entries.flatMap((entry) => {
    const file = path.join(directory, entry.name);
    if (entry.isFile()) return [file];
    if (entry.isDirectory() && !['.git', 'node_modules', 'coverage', '.next', 'dist', 'playwright-report', 'test-results', 'target', 'vendor', '__pycache__', '.terraform'].includes(entry.name)) {
      return listFiles(file);
    }
    return [];
  });
}

function checkLinks(file) {
  const markdown = readFileSync(file, 'utf8').replace(/`[^`\n]+`/g, '');
  for (const match of markdown.matchAll(/\]\(([^)\n]+)\)/g)) {
    const target = match[1].trim().replace(/^<|>$/g, '');
    if (/^(https?:|mailto:)/i.test(target)) continue;
    check(path.relative(root, file) + ' → ' + target, () => {
      const [location, fragment] = decodeURIComponent(target).split('#', 2);
      assert.ok(!path.isAbsolute(location), 'Tautan lokal harus relatif');
      const destination = location ? path.resolve(path.dirname(file), location) : file;
      assert.ok(destination.startsWith(root) && existsSync(destination), 'Tautan lokal tidak ditemukan');
      if (fragment && destination.endsWith('.md')) {
        const headings = readFileSync(destination, 'utf8').matchAll(/^#{1,6} +(.+)$/gm);
        const anchors = Array.from(headings, ([, heading]) => (
          heading.trim().toLowerCase().replace(/[^\p{L}\p{N}_ -]/gu, '').replace(/ +/g, '-')
        ));
        assert.ok(anchors.includes(fragment), 'Judul tujuan tidak ditemukan');
      }
      linkCount += 1;
    });
  }
}

function lessonLink(material, label) {
  const contents = readFileSync(fileInsideRoot(material), 'utf8');
  const prefix = '**' + label + '**';
  const targets = contents.split('\n').filter((line) => line.startsWith(prefix))
    .flatMap((line) => Array.from(line.matchAll(/\]\(([^)\n]+)\)/g)));
  assert.equal(targets.length, 1, 'Sediakan satu tautan ' + label + ' di ' + material);
  return path.normalize(path.join(path.dirname(material), targets[0][1].split('#')[0]));
}

for (const session of sessions) {
  const { id, title, prerequisites, material, example, exercise, test, debug, source } = session;
  const separate = session.runner === 'lab';
  const practicalFiles = [example, exercise, test, debug, ...session.extraFiles ?? []].filter(Boolean);
  check(id + ' · metadata', () => {
    assert.match(id, /^\d{2}\.\d{2}$/);
    assert.ok([undefined, 'bash', 'lab'].includes(session.runner), 'Runtime contoh tidak dikenal');
    assert.ok(!seenIds.has(id), 'ID sesi ganda');
    const [moduleNumber, lessonNumber] = id.split('.');
    const [moduleFolder, lessonFolder] = material.split('/');
    assert.ok(moduleFolder.startsWith(moduleNumber + '-'), 'Nomor modul dan folder berbeda');
    assert.ok(lessonFolder.startsWith(lessonNumber + '-'), 'Nomor sesi dan folder berbeda');
    for (const file of practicalFiles) {
      assert.equal(path.dirname(file), path.dirname(material), 'Praktikum harus berada bersama teori');
    }
    assert.equal(typeof title, 'string');
    assert.ok(title.length > 0, 'Judul sesi kosong');
    assert.ok(Array.isArray(prerequisites), 'Prasyarat harus berupa daftar');
    assert.equal(new Set(prerequisites).size, prerequisites.length, 'Prasyarat ganda');
    for (const required of prerequisites) {
      assert.ok(seenIds.has(required), 'Prasyarat tidak ada atau belum tersedia: ' + required);
    }
    assert.ok(Array.isArray(source) && source.length > 0, 'Referensi kosong');
    for (const reference of source) assert.match(reference, /^R\d{2,}$/);
    if (!separate) {
      assert.ok(Array.isArray(session.expectedOutput), 'Output contoh harus berupa daftar');
      for (const line of session.expectedOutput) assert.equal(typeof line, 'string');
    }
    for (const file of [material, ...practicalFiles]) {
      fileInsideRoot(file);
      assert.ok(!seenFiles.has(file), 'Berkas dipakai oleh lebih dari satu sesi: ' + file);
      seenFiles.add(file);
    }
    const lesson = readFileSync(fileInsideRoot(material), 'utf8');
    assert.equal(lesson.split('\n')[0], '# ' + id + ' — ' + title, 'Judul tidak cocok dengan metadata');
    assert.match(lesson, /\*\*Prasyarat\*\*/, 'Prasyarat belum dijelaskan');
    assert.match(lesson, /Selesai jika|Bukti penguasaan|Evaluasi|Periksa pemahaman|Buktikan|Ukur dan putuskan/i, 'Evaluasi belum tersedia');
    const testCommand = separate ? session.testCommand : 'node --test ' + test;
    assert.ok(typeof testCommand === 'string' && lesson.includes(testCommand), 'Perintah tes sesi belum tersedia');
    assert.ok(matrix.includes('[' + id + ']('), 'Sesi belum tertaut di matriks');
    fileInsideRoot(lessonLink(material, 'Langkah berikutnya'));
    for (const reference of source) {
      assert.ok(lesson.includes('REFERENSI.md#' + reference.toLowerCase()), 'Tautan rujukan hilang: ' + reference);
    }
    if (session.syntaxError === true) syntaxExceptions.add(debug);
  });
  seenIds.add(id);

  if (separate) {
    separateLabCount += 1;
    continue;
  }
  check(id + ' · contoh', () => {
    const command = session.runner === 'bash' ? 'bash' : process.execPath;
    const output = runProgram(command, [fileInsideRoot(example)]);
    assert.equal(output.trimEnd(), session.expectedOutput.join('\n'));
    exampleCount += 1;
  });
}

const files = listFiles(root);
const lessonFiles = files.map((file) => path.relative(root, file))
  .filter((file) => /^\d{2}-[^/]+\/\d{2}-[^/]+\/TEORI\.md$/.test(file));
check('Inventaris sesi', () => {
  assert.deepEqual(lessonFiles.sort(), sessions.map(({ material }) => material).sort());
  const previousNumbers = new Map();
  for (const { id } of sessions) {
    const [moduleNumber, lessonNumber] = id.split('.');
    assert.equal(Number(lessonNumber), (previousNumbers.get(moduleNumber) ?? 0) + 1, 'Nomor sesi terlewat: ' + id);
    previousNumbers.set(moduleNumber, Number(lessonNumber));
  }
});

check('Inventaris modul', () => {
  assert.deepEqual(moduleRows.map(([, number]) => Number(number)), Array.from({ length: 30 }, (_, index) => index + 1));
  for (const [, number, expectedFolder, status] of moduleRows) {
    const folders = readdirSync(root, { withFileTypes: true }).filter((entry) =>
      entry.isDirectory() && entry.name.startsWith(number + '-'));
    if (status === 'NOT_STARTED') {
      assert.equal(folders.length, 0, 'Modul kosong atau status perlu diperbarui: ' + number);
    } else {
      assert.deepEqual(folders.map(({ name }) => name), [expectedFolder.trim()], 'Folder modul tidak sesuai: ' + number);
      assert.ok(files.some((file) => file.startsWith(path.join(root, expectedFolder.trim()) + path.sep)),
        'Folder modul kosong: ' + number);
    }
  }
});

check('Rekaman review pedagogis seluruh sesi', () => {
  assert.deepEqual(pedagogyRows.map((row) => row[1]), sessions.map(({ id }) => id),
    'Setiap sesi wajib mempunyai satu rekaman A–H dalam urutan manifest.');
  for (const [index, row] of pedagogyRows.entries()) {
    assert.equal(path.normalize(row[2]), path.normalize('../' + sessions[index].material),
      'Lokasi bukti review tidak cocok dengan sesi ' + row[1]);
    assert.ok(row[11].trim(), 'Bukti, kekurangan dan tindakan review belum dicatat: ' + row[1]);
  }
});

check('Dokumen pendamping Modul 30', () => {
  for (const file of ['README.md', 'JURNAL.md', 'TUTOR.md', 'CHECKPOINT-DASAR.md', 'CHECKPOINT-LANJUTAN.md']) {
    fileInsideRoot(path.join('30-progres-belajar', file));
  }
});

if (requireComplete) {
  check('Kelengkapan pedagogis A–H', () => {
    assert.equal(pedagogyRows.length, sessions.length, 'Rekaman review seluruh sesi belum lengkap.');
    const pending = pedagogyRows.filter((row) => row.slice(3, 11).some((gate) => gate !== 'S'));
    assert.equal(pending.length, 0, pending.length + ' sesi masih memiliki gate terbuka. Contoh: '
      + pending.slice(0, 12).map((row) => row[1]).join(', ') + '. Baca CAKUPAN.md untuk bukti dan tindakan.');
  });
  check('Kelengkapan akademi', () => {
    const pending = moduleRows.filter(([, number, , status]) => number !== '30' && status !== 'VERIFIED');
    if (pending.length > 0) {
      const modules = pending.map(([, number, folder, status]) => number + ' ' + folder.trim() + ' (' + status + ')');
      throw new Error('Modul belum terverifikasi: ' + modules.join(', '));
    }
  });
}

check('Navigasi jalur utama', () => {
  const firstDraft = moduleRows.findIndex(([, , , status]) => status !== 'VERIFIED');
  const published = moduleRows.slice(0, firstDraft).map(([, , folder]) => folder.trim());
  const entry = '00-MULAI-DI-SINI.md';
  const end = '30-progres-belajar/README.md';
  let current = lessonLink(entry, 'Kegiatan utama');
  assert.equal(current, path.join(published[0], '00-panduan.md'));

  const visited = new Set();
  while (current !== end) {
    const folder = current.split(path.sep)[0];
    assert.ok(published.includes(folder), 'Jalur membuka modul di luar urutan siap: ' + current);
    assert.ok(!visited.has(current), 'Jalur berulang di ' + current);
    visited.add(current);
    current = lessonLink(current, 'Langkah berikutnya');
  }

  const route = [...visited];
  const publishedSessions = sessions.filter(({ material }) => published.includes(material.split('/')[0]));
  assert.deepEqual(
    route.filter((material) => publishedSessions.some((session) => session.material === material)),
    publishedSessions.map(({ material }) => material),
    'Jalur utama harus menempuh sesi yang siap secara berurutan',
  );
  for (const folder of published) {
    const documents = route.filter((file) => file.startsWith(folder + path.sep));
    assert.ok(documents.includes(path.join(folder, '00-panduan.md')), 'Panduan dilewati: ' + folder);
    assert.ok(documents.some((file) => /mini-project[^/]*\.md$/.test(file)), 'Mini Project dilewati: ' + folder);
    assert.ok(documents.some((file) => /final-project\.md$/.test(file)), 'Final Project dilewati: ' + folder);
  }
});

for (const file of files) {
  const relative = path.relative(root, file);
  if (file.endsWith('.md')) checkLinks(file);
  if (file.endsWith('.sh')) check(relative + ' · sintaks Bash', () => runProgram('bash', ['-n', file]));
  if (['.js', '.mjs'].includes(path.extname(file)) && !syntaxExceptions.has(relative)) {
    check(relative + ' · sintaks', () => runNode(['--check', file]));
    if (!/^debug\./.test(path.basename(file))) {
      check(relative + ' · impor relatif', () => {
        const contents = readFileSync(file, 'utf8');
        for (const [, target] of contents.matchAll(/\b(?:from\s+|import\s*(?:\(\s*)?)['"](\.{1,2}\/[^'"]+)['"]/g)) {
          const destination = path.resolve(path.dirname(file), target);
          fileInsideRoot(path.relative(root, destination));
        }
      });
    }
  }
}

check('Workspace VS Code', () => {
  const workspace = JSON.parse(readFileSync(fileInsideRoot('Belajar.code-workspace'), 'utf8'));
  assert.ok(workspace.folders.some((folder) => folder.path === '.'));
  assert.equal(workspace.settings['explorer.compactFolders'], false);
  const hidden = workspace.settings['files.exclude'];
  assert.equal(hidden['.internal'], true);
  let draftReached = false;
  for (const [, number, expectedFolder, status] of moduleRows) {
    if (number === '30') continue;
    draftReached ||= status !== 'VERIFIED';
    if (status === 'NOT_STARTED') continue;
    assert.equal(hidden[expectedFolder.trim()] === true, draftReached, 'Visibilitas modul ' + number);
  }
  assert.ok(workspace.launch.configurations.some((config) => config.program === '${file}'));
});
check('Proyek F · baseline regresi', () => {
  runNode(['--test', '16-software-engineering/proyek-refactoring/laporan.test.mjs']);
});

if (errors.length > 0) {
  console.error(errors.join('\n'));
  process.exitCode = 1;
} else {
  console.log(exampleCount + ' contoh dijalankan, ' + linkCount + ' tautan lokal diperiksa, dan tes regresi Proyek F lulus.');
  console.log(separateLabCount + ' lab beralat khusus diperiksa strukturnya. Jalankan uji runtime sesuai materi lab.');
  console.log(pedagogyRows.length + ' rekaman review A–H cocok dengan manifest. Ini pemeriksaan integritas rekaman, bukan kelulusan pedagogis.');
}
