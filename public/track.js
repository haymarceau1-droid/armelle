// Ad pixels (Meta + TikTok) behind consent, and one track() for the funnel:
// PageView · ViewContent (quiz intro) · QuizStart · QuizComplete (Lead) · InitiateCheckout · Purchase
import { CONFIG } from './config.js';
import { t } from './i18n.js';
const KEY = 'aurelle:consent', has = !!(CONFIG.META_PIXEL_ID || CONFIG.TIKTOK_PIXEL_ID);
let loaded = false; const queue = [];

function load() {
  if (loaded || !has) return; loaded = true;
  if (CONFIG.META_PIXEL_ID) {
    !function (f, b, e, v, n, t, s) { if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments) }; if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = []; t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s) }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', CONFIG.META_PIXEL_ID); fbq('track', 'PageView');
  }
  if (CONFIG.TIKTOK_PIXEL_ID) {
    !function (w, d, t) { w.TiktokAnalyticsObject = t; var ttq = w[t] = w[t] || []; ttq.methods = ['page', 'track', 'identify', 'instances', 'debug', 'on', 'off', 'once', 'ready', 'alias', 'group', 'enableCookie', 'disableCookie']; ttq.setAndDefer = function (t, e) { t[e] = function () { t.push([e].concat(Array.prototype.slice.call(arguments, 0))) } }; for (var i = 0; i < ttq.methods.length; i++) ttq.setAndDefer(ttq, ttq.methods[i]); ttq.load = function (e) { var i = 'https://analytics.tiktok.com/i18n/pixel/events.js'; ttq._i = ttq._i || {}; ttq._i[e] = []; ttq._i[e]._u = i; var o = d.createElement('script'); o.type = 'text/javascript'; o.async = !0; o.src = i + '?sdkid=' + e + '&lib=' + t; var a = d.getElementsByTagName('script')[0]; a.parentNode.insertBefore(o, a) }; ttq.load(CONFIG.TIKTOK_PIXEL_ID); ttq.page() }(window, document, 'ttq');
  }
  queue.splice(0).forEach(([n, d]) => send(n, d));
}
const MAP = { // our event -> [Meta, TikTok]
  ViewContent: ['ViewContent', 'ViewContent'], QuizStart: ['QuizStart', 'ClickButton'], QuizComplete: ['Lead', 'CompleteRegistration'],
  InitiateCheckout: ['InitiateCheckout', 'InitiateCheckout'], Purchase: ['Purchase', 'CompletePayment'],
};
function send(name, data = {}) {
  const [m, tk] = MAP[name] || [name, name];
  const payload = { content_id: data.quiz, content_name: data.title, content_type: 'product', ...(data.value ? { value: data.value, currency: CONFIG.CURRENCY } : {}) };
  try { if (window.fbq) (['QuizStart'].includes(m) ? fbq('trackCustom', m, payload) : fbq('track', m, payload)); } catch {}
  try { if (window.ttq) ttq.track(tk, payload); } catch {}
}
export function track(name, data) {
  if (!has) return;
  if (!loaded) { queue.push([name, data]); return; }
  send(name, data);
}
window.aurelleTrack = track;

function banner() {
  const el = document.createElement('div'); el.className = 'cookie'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', 'Cookies');
  el.innerHTML = `<p>${t('cookie.text')} <a class="ul" href="/privacy.html">${t('nav.privacy')}</a></p><button class="btn ghost" data-c="0"><span>${t('cookie.no')}</span></button><button class="btn" data-c="1"><span>${t('cookie.ok')}</span></button>`;
  document.body.appendChild(el); requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('on')));
  el.addEventListener('click', e => { const b = e.target.closest('[data-c]'); if (!b) return;
    try { localStorage.setItem(KEY, b.dataset.c); } catch {}
    el.classList.remove('on'); setTimeout(() => el.remove(), 700); if (b.dataset.c === '1') load(); else queue.length = 0; });
}
if (has) {
  let c = null; try { c = localStorage.getItem(KEY); } catch {}
  if (!CONFIG.REQUIRE_CONSENT || c === '1') load(); else if (c === null) setTimeout(banner, 1500);
}
