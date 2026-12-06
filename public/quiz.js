// Quiz engine: modes "type" (archetype), "tier" (points per option position), "quiz" (first option correct).
const $ = s => document.querySelector(s), stage = $('#stage');
const id = new URLSearchParams(location.search).get('q') || '01';
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const KEY = 'aurelle:' + id;
const IMGS = ['muse','queen','dreamer','enchantress','sage','wild','lover','mystic'];
const imgFor = r => IMGS.includes(r.key) ? `assets/${r.key}.jpg` : null;
let quiz, answers = [], i = 0;

async function main() {
  try { quiz = await (await fetch(`data/quizzes/${id}.json`)).json(); } catch { quiz = null; }
  if (!quiz) { stage.innerHTML = '<h1 class="serif">Coming soon</h1><a class="btn" href="/">Back to the collection</a>'; return; }
  document.title = `${quiz.title} — Aurelle`;
  const saved = JSON.parse(localStorage.getItem(KEY) || 'null');
  if (saved && saved.done) return result(saved.answers);
  if (saved) { answers = saved.answers || []; i = answers.length; }
  intro();
}
function intro() {
  if (i > 0) return ask();
  stage.innerHTML = `<img class="quiz-intro-img" src="assets/hero-banquet.jpg" alt=""><p class="mono">(${esc(quiz.category.toLowerCase())})</p><h1 class="serif">${esc(quiz.title)}</h1>
  <p class="mono" style="margin-bottom:32px">(40 questions · about ten minutes · no ads, no account)</p><button class="btn" id="go">Begin</button>`;
  $('#go').onclick = ask;
}
function ask() {
  if (i >= quiz.questions.length) return finish();
  const q = quiz.questions[i];
  $('#count').textContent = `(${i + 1}/40)`; $('#fill').style.width = (i / 40 * 100) + '%';
  stage.innerHTML = `<h1 class="serif">${esc(q.q)}</h1>` + shuffle(q.o.map((o, p) => ({ ...o, p }))).map(o => `<button class="opt" data-p="${o.p}">${esc(o.t)}</button>`).join('');
  stage.querySelectorAll('.opt').forEach(b => b.onclick = () => { answers.push(+b.dataset.p); localStorage.setItem(KEY, JSON.stringify({ answers })); i++; ask(); });
}
function finish() { localStorage.setItem(KEY, JSON.stringify({ answers, done: true })); result(answers); }

function compute(ans) {
  if (quiz.mode === 'type') {
    const s = {}; ans.forEach((p, n) => { const k = quiz.questions[n].o[p].k; s[k] = (s[k] || 0) + 1; });
    const key = Object.entries(s).sort((a, b) => b[1] - a[1])[0][0];
    return { r: quiz.results.find(r => r.key === key), pct: null };
  }
  let pts = 0, max;
  if (quiz.mode === 'quiz') { pts = ans.filter(p => p === 0).length; max = 40; }
  else { pts = ans.reduce((a, p) => a + p, 0); max = quiz.questions.reduce((a, q) => a + q.o.length - 1, 0); }
  const pct = Math.round(pts / max * 100);
  const r = [...quiz.results].reverse().find(r => pct >= +r.key) || quiz.results[0];
  return { r, pct };
}
async function isPaid() {
  const t = localStorage.getItem('aurelle:token:' + id);
  if (!t) return false;
  try { const x = await (await fetch(`/api/verify?quiz=${id}&token=${encodeURIComponent(t)}`)).json(); return !!x.paid; } catch { return false; }
}
async function result(ans) {
  answers = ans; $('#fill').style.width = '100%'; $('#count').textContent = '';
  const params = new URLSearchParams(location.search);
  if (params.get('paid') && params.get('session')) {
    try { const x = await (await fetch(`/api/claim?quiz=${id}&session=${params.get('session')}`)).json(); if (x.token) localStorage.setItem('aurelle:token:' + id, x.token); } catch {}
  }
  const { r, pct } = compute(ans), paid = await isPaid();
  const score = pct != null ? `<p class="mono">(score: ${pct}%)</p>` : '';
  if (paid) {
    const im = imgFor(r);
    stage.innerHTML = `${im ? `<img class="res-img" src="${im}" alt="">` : ''}<p class="mono">(your result)</p><h1 class="serif">${esc(r.name)}</h1>${score}<div class="frame">${esc(r.line)}</div><p style="margin-bottom:24px">${esc(r.full)}</p>
    <canvas id="card" width="1080" height="1920" style="width:100%;max-width:360px;border:1px solid #EFEAD855"></canvas>
    <div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:16px"><button class="btn" id="dl">Save card</button><button class="btn ghost" id="share">Share</button><button class="btn ghost" id="copy">Copy link</button></div>`;
    const { drawCard } = await import('./card.js'); const c = $('#card'); await drawCard(c, { name: r.name, line: r.line, quiz: quiz.title, pct, img: im });
    $('#dl').onclick = () => { const a = document.createElement('a'); a.download = 'aurelle-card.png'; a.href = c.toDataURL('image/png'); a.click(); };
    $('#share').onclick = async () => { c.toBlob(async b => { const f = new File([b], 'aurelle-card.png', { type: 'image/png' }); if (navigator.canShare?.({ files: [f] })) navigator.share({ files: [f], text: 'find yours · aurelle.co' }); else $('#dl').click(); }); };
    $('#copy').onclick = () => navigator.clipboard.writeText(location.origin + '/quiz.html?q=' + id);
  } else {
    // Paywall: only the 4-line description is readable; everything else is blurred.
    stage.innerHTML = `${imgFor(r) ? `<img class="res-img blur" src="${imgFor(r)}" alt="">` : ''}<p class="mono blur">(your result)</p><h1 class="serif blur" aria-hidden="true">Your archetype</h1><div class="frame">${esc(r.line)}</div>
    <div class="blur" aria-hidden="true"><p>Full profile, strengths, shadow side and growth edge, written for you and kept private until unlocked.</p><p>Your shareable card is waiting here, ready to save and send.</p></div>
    <p class="mono" style="margin:24px 0 12px">$3.99 · one-time · no subscription</p><button class="btn" id="unlock">Unlock with Apple Pay</button><p class="mono" id="err" style="margin-top:12px"></p>`;
    $('#unlock').onclick = async () => {
      $('#unlock').disabled = true;
      try { const x = await (await fetch('/api/checkout', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ quiz: id }) })).json(); if (x.url) location.href = x.url; else throw 0; }
      catch { $('#err').textContent = '(payment is not available yet)'; $('#unlock').disabled = false; }
    };
  }
}
main();
