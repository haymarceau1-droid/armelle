// Print the English source of a quiz in the translation format (for translators).
import fs from 'fs';
const q = JSON.parse(fs.readFileSync(`public/data/quizzes/${process.argv[2]}.json`, 'utf8'));
const out = [`title: ${q.title}`, `category: ${q.category}`, ...q.results.map(r => `@ ${r.name} | ${r.line} | ${r.full}`),
  ...q.questions.map(x => x.t === 'scale' ? `S ${x.q}` : `${x.t === 'image' ? 'I' : 'Q'} ${x.q} | ${x.o.map(o => o.t).join(' | ')}`)];
console.log(out.join('\n'));
