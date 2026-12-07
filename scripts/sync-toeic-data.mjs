import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DAILY_DIR = path.join(ROOT_DIR, 'toeic-data', 'daily');
const OUTPUT_FILE = path.join(ROOT_DIR, 'client', 'public', 'toeic', 'data.js');

export function parseStudySheet(markdown, filename) {
  const lines = markdown.replace(/\r\n/g, '\n').split('\n');
  let title = filename.replace(/\.md$/i, '');
  let topic = '';
  let goal = '';

  const titleLine = lines.find((l) => /^#\s+/.test(l));
  if (titleLine) title = titleLine.replace(/^#\s+/, '').trim();

  const topicLine = lines.find((l) => /^-\s+\*\*오늘의 주제\*\*:/.test(l));
  if (topicLine) topic = topicLine.replace(/^-\s+\*\*오늘의 주제\*\*:\s*/, '').trim();

  const goalLine = lines.find((l) => /^-\s+\*\*오늘의 목표\*\*:/.test(l));
  if (goalLine) goal = goalLine.replace(/^-\s+\*\*오늘의 목표\*\*:\s*/, '').trim();

  const sec2Line = lines.find((l) => /^##\s+2\.\s+/.test(l));
  if (!topic && sec2Line) {
    const m = sec2Line.match(/\(주제:\s*(.+?)\)/);
    if (m) topic = m[1].trim();
  }

  const dayMatch = title.match(/Day\s*(\d+)/i);
  const dayNum = dayMatch ? Number(dayMatch[1]) : 0;
  const dateMatch = filename.match(/(\d{4}-\d{2}-\d{2})/) || title.match(/(\d{4}-\d{2}-\d{2})/);
  const date = dateMatch ? dateMatch[1] : '';
  const sessionType = /evening/i.test(filename) ? 'evening' : 'morning';

  // 1. Vocab table
  const vocab = [];
  let inVocab = false;
  for (const line of lines) {
    if (/^##\s+1\./.test(line)) {
      inVocab = true;
      continue;
    }
    if (/^##\s+2\./.test(line)) {
      inVocab = false;
      break;
    }
    if (!inVocab) continue;

    const trimmed = line.trim();
    if (!trimmed.startsWith('|')) continue;
    if (/^\|\s*번호\s*\|/.test(trimmed) || /^\|\s*:?-+:?\s*\|/.test(trimmed)) continue;

    const cells = trimmed.split('|').slice(1, -1).map((c) => c.trim());
    if (cells.length >= 5 && /^\d+$/.test(cells[0])) {
      const word = cells[1].replace(/\*\*/g, '').trim();
      const pos = cells[2].trim();
      const meaning = cells[3].trim();
      const extra = cells[4].trim();

      let collocation = '';
      let example = '';
      let exampleKo = cells.length >= 6 ? cells[5].trim() : '';

      if (extra.includes('/')) {
        const idx = extra.indexOf('/');
        collocation = extra.slice(0, idx).replace(/\*/g, '').trim();
        const rest = extra.slice(idx + 1).trim();
        if (!exampleKo && rest.includes(' / ')) {
          const koIdx = rest.lastIndexOf(' / ');
          example = rest.slice(0, koIdx).trim();
          exampleKo = rest.slice(koIdx + 3).trim();
        } else {
          example = rest;
        }
      } else {
        example = extra;
      }

      vocab.push({
        num: Number(cells[0]),
        word,
        pos,
        meaning,
        collocation,
        example,
        exampleKo,
      });
    }
  }

  // 2. Questions
  const questions = [];
  let inQuestions = false;
  let currentQ = null;
  for (const line of lines) {
    if (/^##\s+2\./.test(line)) {
      inQuestions = true;
      continue;
    }
    if (/^##\s+3\./.test(line)) {
      if (currentQ) questions.push(currentQ);
      currentQ = null;
      inQuestions = false;
      break;
    }
    if (!inQuestions) continue;

    const trimmed = line.trim();
    const qStart = trimmed.match(/^\*\*(\d+)\.\*\*\s*(.+)$/);
    if (qStart) {
      if (currentQ) questions.push(currentQ);
      currentQ = {
        num: Number(qStart[1]),
        prompt: qStart[2].trim(),
        options: {},
        answer: '',
        answerText: '',
        translation: '',
        explanation: '',
      };
      continue;
    }

    const optMatch = trimmed.match(/^\(([A-D])\)\s*(.+)$/);
    if (optMatch && currentQ) {
      currentQ.options[optMatch[1]] = optMatch[2].trim();
    }
  }
  if (currentQ) questions.push(currentQ);

  // 3. Answers & explanations
  let inAnswers = false;
  let activeNum = null;
  for (const line of lines) {
    if (/^##\s+3\./.test(line)) {
      inAnswers = true;
      continue;
    }
    if (!inAnswers) continue;

    const trimmed = line.trim();
    const ansMatch = trimmed.match(/^(\d+)\.\s*\*\*정답:\s*\(([A-D])\)\s*(.*?)\*\*\s*$/);
    if (ansMatch) {
      activeNum = Number(ansMatch[1]);
      const q = questions.find((x) => x.num === activeNum);
      if (q) {
        q.answer = ansMatch[2];
        q.answerText = ansMatch[3].trim();
      }
      continue;
    }

    const transMatch = trimmed.match(/^-\s*\*\*해석\*\*:\s*(.+)$/);
    if (transMatch && activeNum !== null) {
      const q = questions.find((x) => x.num === activeNum);
      if (q) q.translation = transMatch[1].trim();
      continue;
    }

    const expMatch = trimmed.match(/^-\s*\*\*해설\*\*:\s*(.+)$/);
    if (expMatch && activeNum !== null) {
      const q = questions.find((x) => x.num === activeNum);
      if (q) q.explanation = expMatch[1].trim();
    }
  }

  return {
    id: filename.replace(/\.md$/i, ''),
    filename,
    title,
    dayNum,
    date,
    sessionType,
    topic: topic || goal,
    goal,
    vocab,
    questions,
  };
}

function main() {
  if (!fs.existsSync(DAILY_DIR)) {
    fs.mkdirSync(DAILY_DIR, { recursive: true });
  }

  const files = fs
    .readdirSync(DAILY_DIR)
    .filter((f) => f.endsWith('.md'))
    .sort((a, b) => a.localeCompare(b));

  const warnings = [];
  const sets = [];

  for (const filename of files) {
    const content = fs.readFileSync(path.join(DAILY_DIR, filename), 'utf8');
    const parsed = parseStudySheet(content, filename);
    if (!parsed.vocab.length && !parsed.questions.length) {
      warnings.push(`${filename}: 어휘와 문제가 모두 비어 있어 건너뛰었습니다.`);
      continue;
    }
    sets.push(parsed);
  }

  const payload = {
    generatedAt: new Date().toISOString(),
    warnings,
    sets,
  };

  const out = `// Auto-generated by scripts/sync-toeic-data.mjs at ${payload.generatedAt}\nwindow.TOEIC_QUIZ_DATA = ${JSON.stringify(payload, null, 2)};\n`;
  fs.mkdirSync(path.dirname(OUTPUT_FILE), { recursive: true });
  fs.writeFileSync(OUTPUT_FILE, out, 'utf8');

  console.log(`Synced ${sets.length} study sheet(s) -> ${path.relative(ROOT_DIR, OUTPUT_FILE)}`);
  if (warnings.length) {
    console.warn('Warnings:', warnings);
  }
}

main();
