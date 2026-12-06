// Landing: content, reveals, header state, subtle hero parallax, category filters.
import { t, apply, switcher, dataPath } from './i18n.js';
apply(); switcher(document.getElementById('langs'));
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

// archetypes
const KEYS = ['muse', 'queen', 'dreamer', 'enchantress', 'sage', 'wild', 'lover', 'mystic'], NAMES = t('arch.names'), LINES = t('arch.lines');
const ARCH = KEYS.map((k, i) => [k, NAMES[i], LINES[i]]);
document.getElementById('arches').innerHTML = ARCH.map(([k, n, l], i) =>
  `<a class="arch rv" style="--d:${(i % 4) * 0.08}s" href="quiz.html?q=01"><div class="arch-img"><img src="assets/${k}.jpg" alt="" loading="lazy" width="600" height="800"></div>
   <div class="cap"><span class="mono">(0${i + 1})</span><span class="serif">${n}</span><span class="line">${l}</span></div></a>`).join('');

// collection
const state = k => { try { return JSON.parse(localStorage.getItem('aurelle:' + k) || 'null'); } catch { return null; } };
const STAR = '<svg viewBox="0 0 40 40" aria-hidden="true"><path fill="currentColor" d="M20 0c1.2 10.2 9.8 18.8 20 20-10.2 1.2-18.8 9.8-20 20C18.8 29.8 10.2 21.2 0 20 10.2 18.8 18.8 10.2 20 0z"/></svg>';
const half = t('marquee').map(x => `<span>${x}${STAR}</span>`).join(''); document.getElementById('marq').innerHTML = half + half;
const idx = await (await fetch(`${dataPath}/index.json`)).json();
document.querySelectorAll('[data-qt]').forEach(el => { const q = idx.find(x => x.id === el.dataset.qt); if (q) el.textContent = q.title; });
const cats = {}; idx.forEach(q => (cats[q.category] ??= []).push(q));
const names = Object.keys(cats);
document.getElementById('cats').innerHTML = names.map((c, ci) => `<div class="cat rv" data-cat="${ci}" style="--d:${(ci % 3) * 0.08}s">
  <h3><span class="t">${esc(c)}</span><span class="mono">${t('col.count', cats[c].length)}</span></h3>
  <ul>${cats[c].map(q => { const s = state(q.id); const tag = s?.done ? `<span class="done">${t('col.done')}</span>` : s?.answers?.length ? `<span class="done">${s.answers.length}/40</span>` : '';
    return `<li><a class="q" href="quiz.html?q=${q.id}"><svg class="ico" aria-hidden="true"><use href="icons.svg#q${q.id}"/></svg><span>${esc(q.title)}${tag}</span><span class="go">→</span></a></li>`; }).join('')}</ul></div>`).join('');
const filters = document.getElementById('filters');
filters.innerHTML = [`<button class="chip" aria-pressed="true" data-f="all">${t('col.all')}</button>`, ...names.map((c, i) => `<button class="chip" aria-pressed="false" data-f="${i}">${esc(c.toLowerCase())}</button>`)].join('');
filters.addEventListener('click', e => {
  const b = e.target.closest('.chip'); if (!b) return;
  filters.querySelectorAll('.chip').forEach(x => x.setAttribute('aria-pressed', x === b));
  document.querySelectorAll('.cat').forEach(el => {
    const show = b.dataset.f === 'all' || el.dataset.cat === b.dataset.f;
    el.classList.toggle('hide', !show);
    if (show && !reduce) { el.classList.remove('in'); requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('in'))); }
  });
});

// reveals
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
document.querySelectorAll('.rv, .lines').forEach(el => io.observe(el));
requestAnimationFrame(() => document.getElementById('heroTitle').classList.add('in'));

// header + hero parallax
const mcta = document.getElementById('mcta'), head = document.getElementById('head'), bg = document.querySelector('.hero-bg');
let ticking = false;
const onScroll = () => {
  const y = scrollY;
  head.classList.toggle('solid', y > innerHeight * 0.82);
  mcta?.classList.toggle('on', y > innerHeight * 0.9 && y < document.body.scrollHeight - innerHeight * 1.6);
  if (!reduce && bg && y < innerHeight * 1.2) bg.style.translate = `0 ${y * 0.18}px`;
  ticking = false;
};
addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
onScroll();
