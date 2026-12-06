// content/NN.txt -> data/quizzes/NN.json + data/index.json (+ validation)
import fs from 'fs';
const dir = 'content', out = 'public/data/quizzes';
const files = fs.readdirSync(dir).filter(f => /^\d\d\.txt$/.test(f)).sort();
const index = []; let errors = 0;
const err = (id, m) => { console.error(`[${id}] ${m}`); errors++; };
for (const f of files) {
  const id = f.slice(0, 2), lines = fs.readFileSync(`${dir}/${f}`, 'utf8').split('\n').map(l => l.trim()).filter(l => l && !l.startsWith('//'));
  const quiz = { id, title: '', category: '', mode: 'type', results: [], questions: [] };
  for (const l of lines) {
    if (l.startsWith('title:')) quiz.title = l.slice(6).trim();
    else if (l.startsWith('category:')) quiz.category = l.slice(9).trim();
    else if (l.startsWith('mode:')) quiz.mode = l.slice(5).trim();
    else if (l.startsWith('@')) { const [k, name, line, full] = l.slice(1).split('|').map(s => s.trim()); quiz.results.push({ key: k, name, line, full }); }
    else if (l.startsWith('Q ')) {
      const [text, ...opts] = l.slice(2).split('|').map(s => s.trim());
      const q = { q: text, o: opts.map((o, i) => { const m = o.match(/^(.*)::(\w+)$/); return m ? { t: m[1].trim(), k: m[2] } : { t: o, k: quiz.mode === 'type' ? quiz.results[i]?.key : null }; }) };
      quiz.questions.push(q);
    }
  }
  if (quiz.questions.length !== 40) err(id, `${quiz.questions.length} questions (expected 40)`);
  if (quiz.results.length < 3) err(id, 'fewer than 3 results');
  const keys = new Set(quiz.results.map(r => r.key));
  quiz.questions.forEach((q, n) => {
    if (q.o.length < 3) err(id, `Q${n + 1}: fewer than 3 options`);
    if (quiz.mode === 'type') q.o.forEach(o => { if (!o.k || !keys.has(o.k)) err(id, `Q${n + 1}: bad key "${o.t}"`); });
  });
  if (quiz.mode !== 'type') { quiz.results.forEach(r => { if (isNaN(+r.key)) err(id, `tier key ${r.key}`); }); quiz.results.sort((a, b) => a.key - b.key); }
  fs.writeFileSync(`${out}/${id}.json`, JSON.stringify(quiz));
  index.push({ id, title: quiz.title, category: quiz.category, mode: quiz.mode });
}
fs.writeFileSync('public/data/index.json', JSON.stringify(index));
console.log(`${index.length} quizzes built, ${errors} error(s)`);
process.exit(errors ? 1 : 0);
