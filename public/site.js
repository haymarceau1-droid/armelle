// Landing: collection-first content, reveals, header state, hero ticker and parallax, theme filters.
import { t, apply, switcher, dataPath } from './i18n.js';
apply(); switcher(document.getElementById('langs'));
const $ = s => document.querySelector(s);
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const state = k => { try { return JSON.parse(localStorage.getItem('aurelle:' + k) || 'null'); } catch { return null; } };
const STAR = '<svg viewBox="0 0 40 40" aria-hidden="true"><path fill="currentColor" d="M20 0c1.2 10.2 9.8 18.8 20 20-10.2 1.2-18.8 9.8-20 20C18.8 29.8 10.2 21.2 0 20 10.2 18.8 18.8 10.2 20 0z"/></svg>';
const THEME_IMG = ['muse', 'lover', 'sage', 'garden', 'wild'];
const QUIZ_IMG = [['01', 'muse'], ['09', 'lover'], ['23', 'garden']];

const idx = await (await fetch(`${dataPath}/index.json`)).json();
const cats = {}; idx.forEach(q => (cats[q.category] ??= []).push(q));
const names = Object.keys(cats);

// marquee: real quiz titles
const pick = [idx[8], idx[0], idx[24], idx[13], idx[28], idx[4], idx[22], idx[10]].filter(Boolean);
const half = pick.map(q => `<span>${esc(q.title)}${STAR}</span>`).join('');
$('#marq').innerHTML = half + half;

// hero ticker cycles through the collection
const tk = $('#ticker'); let ti = 8;
const tick = () => { const q = idx[ti % idx.length]; tk.textContent = q.title; tk.href = `quiz.html?q=${q.id}`; };
tick();
if (!reduce) setInterval(() => { tk.classList.add('out'); setTimeout(() => { ti += 7; tick(); tk.classList.remove('out'); }, 450); }, 3200);

// themes
const blurbs = t('themes.blurbs');
$('#themesGrid').innerHTML = names.map((c, i) => `<button class="theme rv" style="--d:${(i % 5) * 0.06}s" data-f="${i}">
  <span class="arch-img"><img src="assets/${THEME_IMG[i] || 'muse'}.jpg" alt="" loading="lazy" decoding="async" width="600" height="800"></span>
  <span class="theme-body"><span class="mono s">${t('themes.count', cats[c].length)}</span><span class="theme-name">${esc(c)}</span><span class="theme-blurb">${esc(blurbs[i] || '')}</span></span></button>`).join('');

// featured
$('#featured').innerHTML = QUIZ_IMG.map(([id, img], i) => { const q = idx.find(x => x.id === id); return `
  <a class="fcard rv" style="--d:${i * 0.1}s" href="quiz.html?q=${id}"><div class="ph"><img src="assets/${img}.jpg" alt="" loading="lazy" decoding="async" width="600" height="800">${i === 0 ? `<span class="tag">${t('first.start')}</span>` : ''}</div>
  <h3>${esc(q.title)}</h3><div class="row"><span>(${esc(q.category.toLowerCase())} · ${t('first.m', 40).slice(1, -1)})</span><span class="go">→</span></div></a>`; }).join('');

// collection
$('#cats').innerHTML = names.map((c, ci) => `<div class="cat rv" data-cat="${ci}" style="--d:${(ci % 3) * 0.08}s">
  <h3><span class="t">${esc(c)}</span><span class="mono">${t('col.count', cats[c].length)}</span></h3>
  <ul>${cats[c].map(q => { const s = state(q.id); const tag = s?.done ? `<span class="done">${t('col.done')}</span>` : s?.answers?.length ? `<span class="done">${s.answers.length}/40</span>` : '';
    return `<li><a class="q" href="quiz.html?q=${q.id}"><svg class="ico" aria-hidden="true"><use href="icons.svg#q${q.id}"/></svg><span>${esc(q.title)}${tag}</span><span class="go">→</span></a></li>`; }).join('')}</ul></div>`).join('');
const filters = $('#filters');
filters.innerHTML = [`<button class="chip" aria-pressed="true" data-f="all">${t('col.all')}</button>`, ...names.map((c, i) => `<button class="chip" aria-pressed="false" data-f="${i}">${esc(c.toLowerCase())}</button>`)].join('');
const filterTo = f => {
  filters.querySelectorAll('.chip').forEach(x => x.setAttribute('aria-pressed', x.dataset.f === f));
  document.querySelectorAll('.cat').forEach(el => {
    const show = f === 'all' || el.dataset.cat === f;
    el.classList.toggle('hide', !show);
    if (show && !reduce) { el.classList.remove('in'); requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('in'))); }
  });
};
filters.addEventListener('click', e => { const b = e.target.closest('.chip'); if (b) filterTo(b.dataset.f); });
$('#themesGrid').addEventListener('click', e => { const b = e.target.closest('.theme'); if (!b) return; filterTo(b.dataset.f); $('#collection').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); });

// faq
$('#faqList').innerHTML = t('faq.items').map(([q, a], i) => `<details class="qa rv" style="--d:${i * 0.05}s"><summary><span>${esc(q)}</span><span class="pm" aria-hidden="true"></span></summary><div class="ans"><p>${esc(a)}</p></div></details>`).join('');

// sample card (first result of quiz 01, localised)
try {
  const q1 = await (await fetch(`${dataPath}/quizzes/01.json`)).json(), r = q1.results[0];
  const { drawCard } = await import('./card.js');
  new IntersectionObserver(async ([e], o) => { if (!e.isIntersecting) return; o.disconnect();
    await drawCard($('#sampleCard'), { name: r.name, line: r.line, quiz: q1.title, img: 'assets/muse.jpg', im: t('card.im'), find: t('card.find') }); }, { rootMargin: '200px' }).observe($('#sampleCard'));
} catch {}

// reveals
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -6% 0px', threshold: 0.08 });
document.querySelectorAll('.rv, .lines').forEach(el => io.observe(el));
requestAnimationFrame(() => $('#heroTitle').classList.add('in'));

// header, mobile CTA, hero parallax
const head = $('#head'), bg = $('.hero-bg'), mcta = $('#mcta'), col = $('#collection');
let ticking = false;
const onScroll = () => {
  const y = scrollY, h = innerHeight;
  head.classList.toggle('solid', y > h * 0.82);
  const r = col.getBoundingClientRect();
  const inCol = r.top < h * 0.6 && r.bottom > h * 0.3;
  mcta.classList.toggle('on', y > h * 0.9 && !inCol && y < document.documentElement.scrollHeight - h * 1.6);
  if (!reduce && bg && y < h * 1.2) bg.style.translate = `0 ${y * 0.18}px`;
  ticking = false;
};
addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
onScroll();
