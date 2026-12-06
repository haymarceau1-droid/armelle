// Localised quizzes: content/i18n/<lang>/NN.txt mirrors public/data/quizzes/NN.json line by line:
//   title: …            category: …
//   @ name | line | full            (one per result, same order)
//   Q question | opt | opt …        (choice, same option order)   S statement   I prompt | label | label …
// Missing files fall back to English. Run after build.mjs (npm-free: `node scripts/i18n-build.mjs`).
import fs from 'fs';
const LANGS = ['fr', 'es'];
let errors = 0; const err = m => { console.error(m); errors++; };
const ids = JSON.parse(fs.readFileSync('public/data/index.json', 'utf8')).map(q => q.id);
for (const L of LANGS) {
  fs.mkdirSync(`public/data/${L}/quizzes`, { recursive: true });
  const index = []; let done = 0;
  for (const id of ids) {
    const quiz = JSON.parse(fs.readFileSync(`public/data/quizzes/${id}.json`, 'utf8'));
    const f = `content/i18n/${L}/${id}.txt`;
    if (fs.existsSync(f)) {
      const lines = fs.readFileSync(f, 'utf8').split('\n').map(l => l.trim()).filter(l => l && !l.startsWith('//'));
      const tag = `[${L}/${id}]`;
      const get = p => { const l = lines.shift(); if (!l || !l.startsWith(p)) { err(`${tag} expected "${p}" got "${(l || 'EOF').slice(0, 50)}"`); return null; } return l.slice(p.length).trim(); };
      quiz.title = get('title:') ?? quiz.title; quiz.category = get('category:') ?? quiz.category;
      for (const r of quiz.results) { const v = get('@'); if (!v) continue; const [name, line, full] = v.split('|').map(s => s.trim()); Object.assign(r, { name, line, full }); if (!full) err(`${tag} result ${r.key} incomplete`); }
      quiz.questions.forEach((q, n) => {
        const p = q.t === 'scale' ? 'S' : q.t === 'image' ? 'I' : 'Q'; const v = get(p + ' '); if (v == null) return;
        if (q.t === 'scale') { q.q = v; return; }
        const [text, ...opts] = v.split('|').map(s => s.trim());
        if (opts.length !== q.o.length) err(`${tag} Q${n + 1}: ${opts.length} options, expected ${q.o.length}`);
        q.q = text; q.o.forEach((o, k) => { if (opts[k]) o.t = opts[k]; });
      });
      if (lines.length) err(`[${L}/${id}] ${lines.length} extra line(s)`);
      done++;
    }
    fs.writeFileSync(`public/data/${L}/quizzes/${id}.json`, JSON.stringify(quiz));
    index.push({ id, title: quiz.title, category: quiz.category, mode: quiz.mode });
  }
  fs.writeFileSync(`public/data/${L}/index.json`, JSON.stringify(index));
  console.log(`${L}: ${done}/${ids.length} translated`);
}
process.exit(errors ? 1 : 0);
