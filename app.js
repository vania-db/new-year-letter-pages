import { texts, fill } from './i18n.js';
import { cycle } from './countdown.js';

const $ = id => document.getElementById(id);
const store = {
  get: k => { try { return localStorage.getItem(k); } catch { return null; } },
  set: (k, v) => { try { localStorage.setItem(k, v); } catch {} }
};

let lang = new URLSearchParams(location.search).get('l') || store.get('lang') || navigator.language.slice(0, 2);
if (!texts[lang]) lang = 'es';
let calm = (store.get('calm') ?? String(matchMedia('(prefers-reduced-motion: reduce)').matches)) === 'true';
let shownYear;

function spheres(el, year) {
  el.setAttribute('aria-label', year);
  el.replaceChildren(...[...String(year)].map(digit => {
    const drop = document.createElement('div');
    const ball = document.createElement('span');
    drop.className = 'drop';
    ball.className = 'ball';
    ball.textContent = digit;
    drop.append(ball);
    return drop;
  }));
}

function tick() {
  const c = cycle(), t = texts[lang];
  const v = { y: c.year, p: c.year - 1, n: c.days, d: c.d, t: c.time };
  if (c.year !== shownYear) {
    spheres($('old'), c.year - 1);
    spheres($('new'), c.year);
    shownYear = c.year;
  }
  document.querySelectorAll('[data-i18n]').forEach(e => {
    const s = fill(t[e.dataset.i18n], v);
    if (e.textContent !== s) e.textContent = s;
  });
  $('caption').textContent = fill(c.ms ? t.until : t.happy, v);
  $('left').textContent = c.ms ? fill(t.left, v) : c.year;
  $('passed').textContent = fill(t.passed, v);
}

function apply() {
  document.documentElement.lang = lang;
  document.documentElement.classList.toggle('calm', calm);
  $('calm').setAttribute('aria-pressed', calm);
  document.querySelectorAll('[data-lang]').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === lang));
  tick();
}

// Un solo handler de idioma: evita listeners duplicados y limpia ?l=
document.querySelectorAll('[data-lang]').forEach(b => {
  b.onclick = () => {
    lang = b.dataset.lang;
    store.set('lang', lang);
    history.replaceState(null, '', location.pathname + location.hash);
    apply();
  };
});
$('calm').onclick = () => { calm = !calm; store.set('calm', calm); apply(); };

apply();
setInterval(tick, 1000);
