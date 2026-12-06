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
      const q = { t: 'choice', q: text, o: opts.map((o, i) => { const m = o.match(/^(.*)::(\w+)$/); return m ? { t: m[1].trim(), k: m[2] } : { t: o, k: quiz.mode === 'type' ? quiz.results[i]?.key : null }; }) };
      quiz.questions.push(q);
    }
  }
  const keys = new Set(quiz.results.map(r => r.key));
  // mix in scale (S) and image (I) questions from content/mix/NN.txt, replacing choice questions at spread positions
  const mixFile = `${dir}/mix/${id}.txt`;
  if (fs.existsSync(mixFile) && quiz.questions.length === 40) {
    const SCALE_AT = [5, 10, 15, 20, 25, 30, 35, 38], IMAGE_AT = [27, 17, 7];
    const mix = fs.readFileSync(mixFile, 'utf8').split('\n').map(l => l.trim()).filter(Boolean);
    let si = 0, ii = 0;
    for (const l of mix) {
      const [head, ...rest] = l.slice(2).split('|').map(x => x.trim());
      if (l.startsWith('S ')) {
        const [key, img] = rest; const pos = SCALE_AT[si++]; if (pos == null) { err(id, 'too many scale questions'); continue; }
        const sq = { t: 'scale', q: head };
        if (quiz.mode === 'type') { if (!keys.has(key)) err(id, `scale: bad key ${key}`); sq.k = key; }
        else if (key === '+' || key === '-') sq.dir = key; else err(id, `scale: needs + or - (${head})`);
        if (img) { if (!fs.existsSync(`public/assets/${img}.jpg`)) err(id, `missing image ${img}`); sq.img = img; }
        quiz.questions[pos - 1] = sq;
      } else if (l.startsWith('I ')) {
        const pos = IMAGE_AT[ii++]; if (pos == null) { err(id, 'too many image questions'); continue; }
        const o = rest.map(r => { const [t, k, img] = r.split('::').map(x => x.trim()); if (!keys.has(k)) err(id, `image: bad key ${k}`); if (!fs.existsSync(`public/assets/${img}.jpg`)) err(id, `missing image ${img}`); return { t, k, img }; });
        quiz.questions[pos - 1] = { t: 'image', q: head, o };
      }
    }
  }
  if (quiz.questions.length !== 40) err(id, `${quiz.questions.length} questions (expected 40)`);
  if (quiz.results.length < 3) err(id, 'fewer than 3 results');
  quiz.questions.forEach((q, n) => {
    if (q.t === 'scale') return;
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
