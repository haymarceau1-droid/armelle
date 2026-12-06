import { t, words as nw, apply, switcher, dataPath, lang } from './i18n.js';
import { track } from './track.js';
// Quiz engine: modes "type" (archetype), "tier" (points per option position), "quiz" (first option correct).
const $ = s => document.querySelector(s), stage = $('#stage');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const id = new URLSearchParams(location.search).get('q') || '01';
const KEY = 'aurelle:' + id, TOTAL = 40;
const IMGS = ['muse', 'queen', 'dreamer', 'enchantress', 'sage', 'wild', 'lover', 'mystic'];
const imgFor = r => IMGS.includes(r.key) ? `assets/${r.key}.jpg` : null;
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const words = nw, left = n => t('q.left', n);
const wait = ms => new Promise(r => setTimeout(r, reduce ? 0 : ms));
const store = { get: () => { try { return JSON.parse(localStorage.getItem(KEY) || 'null'); } catch { return null; } }, set: v => { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch {} } };
// stable option order per question, so "back" shows the same layout
const seeded = (n, seed) => { const a = [...Array(n).keys()]; let s = seed * 9301 + 49297; for (let i = n - 1; i > 0; i--) { s = (s * 9301 + 49297) % 233280; const j = Math.floor(s / 233280 * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
let quiz, answers = [], i = 0, busy = false, seed;

const toast = msg => { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('on'), 2200); };
const segs = () => [...document.querySelectorAll('#bar i')];
const progress = n => { segs().forEach((s, k) => s.classList.toggle('on', k < n)); $('#count').textContent = n < TOTAL ? `(${String(n + 1).padStart(2, '0')}/${TOTAL})` : ''; };
async function swap(html) {
  if (stage.children.length && !reduce) { stage.classList.add('out'); await wait(320); }
  stage.classList.remove('out'); stage.innerHTML = html; scrollTo({ top: 0 });
}

async function main() {
  try { const r = await fetch(`${dataPath}/quizzes/${id}.json`); quiz = r.ok ? await r.json() : null; } catch { quiz = null; }
  if (!quiz) { await swap(`<p class="qlabel">${t('q.notfound')}</p><h1 class="qtext">${t('q.soon')}</h1><div><a class="btn" href="/#collection"><span>${t('q.backcol')}</span></a></div>`); return; }
  document.title = `${quiz.title} — Aurelle`;
  const saved = store.get();
  seed = saved?.seed ?? (Math.random() * 1e6 | 0);
  if (saved?.done) return result(saved.answers);
  answers = saved?.answers || []; i = answers.length;
  intro(i > 0);
}

async function intro(resuming) {
  progress(0); $('#count').textContent = ''; $('#back').hidden = true;
  await swap(`<div class="intro-img"><img src="assets/hero-banquet.jpg" alt=""></div>
    <p class="qlabel">(${esc(quiz.category.toLowerCase())})</p>
    <h1 class="qtext" style="font-size:clamp(34px,6vw,44px);margin-bottom:20px">${esc(quiz.title)}</h1>
    <div class="intro-facts"><p><span class="mono">(40)</span>${t('q.f1')}</p><p><span class="mono">(10)</span>${t('q.f2')}</p><p><span class="mono">(00)</span>${t('q.f3')}</p></div>
    <div><button class="btn" id="go"><span>${resuming ? t('q.continue') : t('q.ready')}</span><span class="arr">→</span></button></div>
    ${resuming ? `<p class="resume">${t('q.stopped', i)} · <button id="restart">${t('q.over')}</button></p>` : ''}
    <p class="hint">${t('q.tip')}</p><div class="langs" id="langs" style="margin-top:28px"></div>`);
  switcher($('#langs'));
  track('ViewContent', { quiz: id, title: quiz.title });
  $('#go').onclick = () => { if (!resuming) track('QuizStart', { quiz: id, title: quiz.title }); ask(); };
  $('#restart')?.addEventListener('click', () => { answers = []; i = 0; store.set({ answers, seed }); ask(); });
}

async function ask() {
  if (i >= quiz.questions.length) return finish();
  busy = true;
  const q = quiz.questions[i], label = `<p class="qlabel">${t('q.label', words(i + 1))}</p>`, foot = `<p class="qleft">${left(TOTAL - i - 1)}</p>`;
  progress(i); $('#back').hidden = i === 0;
  if (q.t === 'scale') {
    await swap(`${q.img ? `<div class="scale-img"><img src="assets/${q.img}.jpg" alt=""></div>` : ''}${label}<h1 class="qtext quote">${lang === 'en' ? '“' : '« '}${esc(q.q)}${lang === 'en' ? '”' : ' »'}</h1>
      <div class="scale" role="radiogroup" aria-label="${t('scale.aria')}">${[0, 1, 2, 3, 4].map(v => `<button class="dot d${v}" role="radio" aria-checked="false" data-p="${v}" aria-label="${t('q.scale')[v]}"><span></span></button>`).join('')}</div>
      <div class="scale-ends"><span>${t('q.notme')}</span><span>${t('q.some')}</span></div>${foot}`);
  } else if (q.t === 'image') {
    const order = seeded(q.o.length, seed + i);
    await swap(`${label}<h1 class="qtext">${esc(q.q)}</h1>
      <div class="pics" role="list">${order.map((p, n) => `<button class="pic" role="listitem" data-p="${p}"><span class="ph"><img src="assets/${q.o[p].img}.jpg" alt=""></span><span class="cap">(${'abcd'[n]}) ${esc(q.o[p].t)}<svg viewBox="0 0 40 40" aria-hidden="true"><path fill="currentColor" d="M20 0c1.2 10.2 9.8 18.8 20 20-10.2 1.2-18.8 9.8-20 20C18.8 29.8 10.2 21.2 0 20 10.2 18.8 18.8 10.2 20 0z"/></svg></span></button>`).join('')}</div>${foot}`);
  } else {
    const order = seeded(q.o.length, seed + i);
    await swap(`${label}<h1 class="qtext">${esc(q.q)}</h1>
      <div class="opts" role="list">${order.map((p, n) => `<button class="opt" role="listitem" data-p="${p}"><span class="k">${n + 1}</span><span>${esc(q.o[p].t)}</span></button>`).join('')}</div>${foot}`);
  }
  stage.querySelectorAll('[data-p]').forEach(b => b.onclick = () => pick(b));
  busy = false;
}
async function pick(b) {
  if (busy) return; busy = true;
  b.classList.add('sel'); b.setAttribute('aria-checked', 'true'); b.parentElement.classList.add('locked');
  answers[i] = +b.dataset.p; answers.length = i + 1; store.set({ answers, seed });
  segs()[i]?.classList.add('on');
  await wait(420); i++;
  const ms = t('q.ms')[i];
  if (ms) { const el = $('#ms'); el.textContent = ms; el.classList.add('on'); setTimeout(() => el.classList.remove('on'), 2000); }
  ask();
}
function back() { if (busy || i === 0 || i >= TOTAL) return; i--; answers.length = i; store.set({ answers, seed }); ask(); }
$('#back').onclick = back;
addEventListener('keydown', e => {
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  const opts = [...stage.querySelectorAll('[data-p]')];
  if (opts.length && /^[1-9]$/.test(e.key) && opts[+e.key - 1]) { e.preventDefault(); pick(opts[+e.key - 1]); }
  else if (opts.length && e.key === 'Backspace') { e.preventDefault(); back(); }
});

async function finish() {
  store.set({ answers, seed, done: true });
  track('QuizComplete', { quiz: id, title: quiz.title });
  progress(TOTAL); $('#back').hidden = true;
  await swap(`<div class="reading" style="display:grid;justify-items:center;gap:28px;text-align:center">
    <svg class="star" viewBox="0 0 40 40" aria-hidden="true"><path fill="currentColor" d="M20 0c1.2 10.2 9.8 18.8 20 20-10.2 1.2-18.8 9.8-20 20C18.8 29.8 10.2 21.2 0 20 10.2 18.8 18.8 10.2 20 0z"/></svg>
    <p class="lines-cycle" id="cyc">${t('q.read')[0]}</p><p class="qlabel">${t('q.readsub')}</p></div>`);
  const lines = t('q.read').slice(1);
  for (const l of lines) { await wait(800); const c = $('#cyc'); if (!c) break; c.style.opacity = 0; await wait(300); c.textContent = l; c.style.opacity = 1; }
  await wait(600); result(answers);
}

function compute(ans) {
  if (quiz.mode === 'type') {
    const s = {};
    ans.forEach((p, n) => { const q = quiz.questions[n]; if (q.t === 'scale') s[q.k] = (s[q.k] || 0) + p / 2; else { const k = q.o[p].k; s[k] = (s[k] || 0) + 1; } });
    const key = Object.entries(s).sort((a, b) => b[1] - a[1])[0][0];
    return { r: quiz.results.find(r => r.key === key), pct: null };
  }
  let pts = 0, max = 0;
  if (quiz.mode === 'quiz') { pts = ans.filter(p => p === 0).length; max = TOTAL; }
  else {
    quiz.questions.forEach((q, n) => { const p = ans[n] ?? 0;
      if (q.t === 'scale') { pts += q.dir === '-' ? 4 - p : p; max += 4; } else { pts += p; max += q.o.length - 1; } });
  }
  const pct = Math.round(pts / max * 100);
  return { r: [...quiz.results].reverse().find(r => pct >= +r.key) || quiz.results[0], pct };
}
async function isPaid() {
  const t = localStorage.getItem('aurelle:token:' + id); if (!t) return false;
  try { const x = await (await fetch(`/api/verify?quiz=${id}&token=${encodeURIComponent(t)}`)).json(); return !!x.paid; } catch { return false; }
}
const ART = /^(The|La|Le|Les|El|Los|Las|L’|L')\s*(.+)$/;
async function moreHTML() {
  try {
    const idx = await (await fetch(`${dataPath}/index.json`)).json();
    const same = idx.filter(x => x.category === quiz.category && x.id !== id), other = idx.filter(x => x.category !== quiz.category);
    const list = [...same.slice(0, 2), other[(+id * 7) % other.length]].filter(Boolean);
    return `<section class="more"><p class="qlabel">${t('r.more')}</p><h2>${t('r.moreT')}</h2>${list.map(x => `<a href="quiz.html?q=${x.id}"><span><span class="mono">(${esc(x.category.toLowerCase())})</span>${esc(x.title)}</span><span>→</span></a>`).join('')}</section>`;
  } catch { return ''; }
}
const lockup = name => { const m = name.match(ART); return m ? `${esc(m[1]).toUpperCase()}<span class="script">${esc(m[2])}</span>` : esc(name).toUpperCase(); };

async function result(ans) {
  answers = ans; progress(TOTAL); $('#back').hidden = true;
  const params = new URLSearchParams(location.search);
  if (params.get('paid') && params.get('session')) {
    try { const x = await (await fetch(`/api/claim?quiz=${id}&session=${encodeURIComponent(params.get('session'))}`)).json(); if (x.token) { localStorage.setItem('aurelle:token:' + id, x.token); track('Purchase', { quiz: id, title: quiz.title, value: 3.99 }); } } catch {}
    history.replaceState(null, '', `?q=${id}`);
  }
  const { r, pct } = compute(ans), paid = await isPaid(), im = imgFor(r);
  const score = pct != null ? `<p class="qlabel" style="margin:10px 0 0">${t('r.score', pct)}</p>` : '';
  if (!paid) {
    // Paywall: only the 4-line description is readable; everything else is blurred.
    await swap(`<div class="res-head">${im ? `<img class="res-img blur" src="${im}" alt="">` : ''}<p class="qlabel blur" aria-hidden="true">${t('r.label')}</p>
      <h1 class="res-name blur" aria-hidden="true">${lockup(r.name).split('<')[0]}<span class="script">${t('r.secret')}</span></h1></div>
      <div class="frame">${esc(r.line)}</div>
      <div class="full blur" aria-hidden="true">${t('r.blurfull')}</div>
      <div class="pay"><p class="qlabel" style="margin:0">${t('r.unlock')}</p><p class="price">$3.99</p><p class="mono s" style="color:#EFEAD899">${t('r.once')}</p>
      <button class="btn" id="unlock"><span>${t('r.pay')}</span></button><p class="mono s" id="err" style="color:#EFEAD8aa"></p></div>
      <button class="restart" id="restart">${t('r.retake')}</button>${await moreHTML()}`);
    $('#unlock').onclick = async () => {
      const b = $('#unlock'); b.disabled = true; track('InitiateCheckout', { quiz: id, title: quiz.title, value: 3.99 }); b.firstElementChild.textContent = t('r.opening');
      try { const x = await (await fetch('/api/checkout', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ quiz: id }) })).json(); if (x.url) location.href = x.url; else throw 0; }
      catch { $('#err').textContent = t('r.na'); b.disabled = false; b.firstElementChild.textContent = t('r.pay'); }
    };
  } else {
    await swap(`<div class="res-head unblur">${im ? `<img class="res-img" src="${im}" alt="">` : ''}<p class="qlabel">${t('r.label')}</p><h1 class="res-name">${lockup(r.name)}</h1>${score}</div>
      <div class="frame">${esc(r.line)}</div><p class="full">${esc(r.full)}</p>
      <p class="qlabel" style="text-align:center">${t('r.card')}</p>
      <div class="card-wrap"><canvas id="card" width="1080" height="1920" aria-label="Your Aurelle result card"></canvas></div>
      <div class="share"><button class="btn" id="dl"><span>${t('r.save')}</span></button><button class="btn ghost" id="share"><span>${t('r.share')}</span></button><button class="btn ghost" id="copy"><span>${t('r.copy')}</span></button></div>
      <p class="note" style="text-align:center">${t('r.note')}</p>
      ${await moreHTML()}<div style="text-align:center"><a class="restart" href="/#collection">${t('r.another')}</a></div>`);
    const { drawCard } = await import('./card.js'); const c = $('#card');
    await drawCard(c, { name: r.name, line: r.line, quiz: quiz.title, pct, img: im, im: t('card.im'), find: t('card.find') });
    $('#dl').onclick = () => { const a = document.createElement('a'); a.download = `aurelle-${r.key}.png`; a.href = c.toDataURL('image/png'); a.click(); toast(t('t.saved')); };
    $('#share').onclick = () => c.toBlob(async b => {
      const f = new File([b], `aurelle-${r.key}.png`, { type: 'image/png' });
      if (navigator.canShare?.({ files: [f] })) { try { await navigator.share({ files: [f], text: t('share.text') }); } catch {} } else $('#dl').click();
    });
    $('#copy').onclick = async () => { try { await navigator.clipboard.writeText(`${location.origin}/quiz.html?q=${id}`); toast(t('t.copied')); } catch { toast(t('t.fail')); } };
  }
  $('#restart')?.addEventListener('click', () => { answers = []; i = 0; store.set({ answers, seed }); ask(); });
}
main();
