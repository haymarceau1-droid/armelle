// Page curtain: lifts on load (with the script logo on the first visit of a session), covers before internal navigation.
const c = document.getElementById('curtain');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
if (c) {
  const first = !sessionStorage.getItem('aurelle:seen') && location.pathname === '/' ;
  try { sessionStorage.setItem('aurelle:seen', '1'); } catch {}
  const logo = c.querySelector('.script');
  const lift = () => { c.classList.remove('cover'); c.classList.add('up'); };
  if (reduce) c.style.display = 'none';
  else if (first) { requestAnimationFrame(() => c.classList.add('show')); setTimeout(lift, 1100); }
  else { logo.classList.add('hide'); requestAnimationFrame(() => requestAnimationFrame(lift)); }
  addEventListener('pageshow', e => { if (e.persisted) { c.classList.remove('cover'); c.classList.add('up'); } });
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href]');
    if (!a || reduce || e.metaKey || e.ctrlKey || e.shiftKey || a.target === '_blank') return;
    const u = new URL(a.href, location.href);
    if (u.origin !== location.origin || (u.pathname === location.pathname && u.hash)) return;
    e.preventDefault(); logo.classList.add('hide');
    c.classList.remove('up'); c.classList.add('down');
    requestAnimationFrame(() => requestAnimationFrame(() => { c.classList.remove('down'); c.classList.add('cover'); }));
    setTimeout(() => { location.href = u.href; }, 650);
  });
}
