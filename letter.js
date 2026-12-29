import { seal, open } from './crypto.js';
import { texts, fill } from './i18n.js';
import { cycle } from './countdown.js';
const $ = id => document.getElementById(id);
const t = k => texts[document.documentElement.lang][k];
const fields = ['to', 'from', 'a', 'b', 'date', 'initials', 'style', 'double'];
let cipher = '', incoming = '', letter, face = 0, last = $('a');

const say = (form, k) => { $(form).querySelector('.status').textContent = k ? t(k) : ''; };
const count = () => ['a', 'b'].forEach(i => $('n' + i).textContent = `${$(i).value.length} / 2000`);
const read = () => Object.fromEntries(fields.map(i => [i, i === 'double' ? $(i).checked : $(i).value]));
const save = () => { try { localStorage.setItem('draft', JSON.stringify(read())); } catch {} };
try { const d = JSON.parse(localStorage.getItem('draft')); fields.forEach(i => { if (i === 'double') $(i).checked = !!d?.[i]; else if (d?.[i]) $(i).value = d[i]; }); } catch {}
count();
$('write').oninput = e => { count(); save(); if (e.target.id !== 'note') $('result').hidden = true; };
['a', 'b'].forEach(i => $(i).onfocus = () => last = $(i));
$('undo').onclick = () => { last.focus(); document.execCommand('undo'); };
$('redo').onclick = () => { last.focus(); document.execCommand('redo'); };
$('tpl').onchange = () => { const k = $('tpl').value; $('tpl').value = ''; if (!k) return; last.focus(); document.execCommand('insertText', false, t(k)); };
$('try').onclick = () => { letter = read(); location.hash = 'preview'; };
$('erase').onclick = () => { $('write').reset(); try { localStorage.removeItem('draft'); } catch {} count(); $('result').hidden = true; };
$('write').onsubmit = async e => {
  e.preventDefault();
  if (!$('a').value.trim() || $('secret').value.trim().length < 6) return say('write', 'need');
  $('submit').disabled = true;
  cipher = await seal(read(), $('secret').value) + '.' + encodeURIComponent($('initials').value.trim());
  $('submit').disabled = false;
  toast(); $('qr').hidden = true; $('note').value = t('msg'); $('result').hidden = false; say('write', 'done');
};
const url = () => `${location.origin}${location.pathname}?l=${document.documentElement.lang}#d=${cipher}`;
const copy = async s => { await navigator.clipboard.writeText(s); say('write', 'done'); };
$('link').onclick = () => copy(url());
$('copycode').onclick = () => copy($('secret').value);
$('share').onclick = () => navigator.share ? navigator.share({ text: $('note').value, url: url() }).catch(() => {}) : copy(`${$('note').value} ${url()}`);
function download(name, text, type) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([text], { type })); a.download = name; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
$('file').onclick = () => download('carta.capsule', cipher, 'text/plain');
$('load').onchange = async () => { incoming = (await $('load').files[0].text()).trim(); $('wax').textContent = incoming.split('.')[1]?.slice(0, 3) || '✦'; };

function show() {
  $('early').hidden = true; $('letter').hidden = false;
  $('sheet').className = `paper opening ${['champ', 'frame'].includes(letter.style) ? letter.style : ''}`;
  $('rto').textContent = letter.to; $('rfrom').textContent = letter.from;
  $('ra').textContent = letter.a; $('rb').textContent = letter.double ? letter.b : '';
  face = 0; turn(); $('flip').hidden = !letter.double;
}
function turn() { $('ra').hidden = face === 1; $('rb').hidden = face === 0; }
$('envelope').onsubmit = async e => {
  e.preventDefault();
  try { letter = await open(incoming.split('.')[0], $('key').value); } catch { return say('envelope', 'bad'); }
  say('envelope');
  const form = $('envelope');
  form.classList.add('open');
  await new Promise(r => setTimeout(r, document.documentElement.classList.contains('calm') ? 0 : 2200));
  form.hidden = true;
  if (letter.date > new Date().toLocaleDateString('sv')) { $('early').hidden = false; $('when').textContent = `${t('early')} ${letter.date}`; }
  else show();
};
$('anyway').onclick = show;
$('ics').onclick = () => {
  const day = letter.date.replaceAll('-', '');
  download('capsule.ics', ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//NewYearCapsule//ES', 'BEGIN:VEVENT', `UID:${crypto.randomUUID()}`, `DTSTAMP:${day}T000000Z`, `DTSTART;VALUE=DATE:${day}`, 'SUMMARY:New Year Capsule', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n'), 'text/calendar');
};
$('flip').onclick = () => { face = 1 - face; turn(); $('sheet').classList.remove('opening', 'turn'); void $('sheet').offsetWidth; $('sheet').classList.add('turn'); };
$('reply').onclick = () => { $('to').value = letter.from; $('from').value = letter.to; $('a').value = $('b').value = $('secret').value = ''; $('result').hidden = true; count(); save(); location.hash = 'write'; };
const page = text => {
  const el = (tag, cls, content = '') => Object.assign(document.createElement(tag), { className: cls, textContent: content });
  const p = el('article', 'page');
  const img = el('img', ''); img.src = 'assets/postal.svg'; img.alt = '';
  const size = text.length > 1100 ? 'long' : text.length > 500 ? 'mid' : '';
  p.append(img, el('h3', 'ptitle', fill(t('happy'), { y: cycle().year })), el('div', `ptext ${size}`, text));
  return p;
};
$('pdf').onclick = () => {
  const list = [`${letter.to}\n\n${letter.a}`];
  if (letter.double) list.push(letter.b);
  if (letter.from) list[list.length - 1] += `\n\n${t('love')}\n${letter.from}`;  $('pages').replaceChildren(...list.map(page)); $('dlg').showModal();
};
$('close').onclick = () => $('dlg').close();
$('doprint').onclick = () => { $('printarea').replaceChildren(...[...$('pages').children].map(n => n.cloneNode(true))); $('dlg').close(); Promise.all([...$('printarea').querySelectorAll('img')].map(i => i.decode())).finally(() => print()); };
$('qrbtn').onclick = () => {
  try {
    const q = qrcode(0, 'L'); q.addData(url()); q.make();
    const c = $('qr'), n = q.getModuleCount(), g = c.getContext('2d');
    c.width = c.height = (n + 8) * 4; g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.fillStyle = '#2a1c05';
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (q.isDark(y, x)) g.fillRect((x + 4) * 4, (y + 4) * 4, 4, 4);
    c.hidden = false; say('write', 'done');
  } catch { say('write', 'long'); }
};
function toast() {
  if (document.documentElement.classList.contains('calm')) return;
  const box = $('toast'); box.hidden = false;
  for (let i = 0; i < 18; i++) {
    const s = document.createElement('span');
    s.style.left = `${30 + Math.random() * 40}%`; s.style.animationDelay = `${Math.random() * .8}s`; box.append(s);
  }
  if (timer) [1568, 2093].forEach(f => {
    const o = audio.createOscillator(), v = audio.createGain(), at = audio.currentTime;
    o.frequency.value = f; v.gain.setValueAtTime(.08, at); v.gain.exponentialRampToValueAtTime(.001, at + .8);
    o.connect(v).connect(audio.destination); o.start(); o.stop(at + .8);
  });
  setTimeout(() => { box.hidden = true; box.querySelectorAll('span').forEach(s => s.remove()); }, 2200);
}

function route() {
  const h = location.hash.slice(1), reading = h === 'code' || h === 'preview' || h.startsWith('d=');
  $('homeview').hidden = h === 'write' || reading;
  $('write').hidden = h !== 'write'; $('read').hidden = !reading;
  if (reading) {
    incoming = h.startsWith('d=') ? h.slice(2) : '';
    $('envelope').hidden = false; $('envelope').classList.remove('open'); $('demohint').hidden = !h.endsWith('.demo'); $('early').hidden = $('letter').hidden = true; $('key').value = '';
    $('load').parentElement.hidden = !!incoming;
    let ini = ''; try { ini = decodeURIComponent(incoming.split('.')[1] || '').slice(0, 3); } catch {}
    $('wax').textContent = ini || '✦';
    if (h === 'preview' && letter) { $('envelope').hidden = true; show(); }
  }
}
addEventListener('hashchange', route);
route();

// Music: soft arpeggio, off until asked
let audio, timer, n = 0;
$('music').onclick = () => {
  if (timer) { clearInterval(timer); timer = 0; }
  else {
    audio ??= new AudioContext(); audio.resume();
    timer = setInterval(() => {
      const o = audio.createOscillator(), v = audio.createGain(), at = audio.currentTime;
      o.frequency.value = [523, 659, 784, 988, 784, 659][n++ % 6];
      v.gain.setValueAtTime(.05, at); v.gain.exponentialRampToValueAtTime(.001, at + 1.2);
      o.connect(v).connect(audio.destination); o.start(); o.stop(at + 1.2);
    }, 600);
  }
  $('music').setAttribute('aria-pressed', !!timer);
};
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js');

// Letter type, emojis, demo and balloons
function type(double) {
  if (double !== undefined) { $('double').checked = double; save(); $('result').hidden = true; }
  const d = $('double').checked;
  $('bwrap').hidden = !d; if (!d) last = $('a');
  $('ts').setAttribute('aria-pressed', !d); $('td').setAttribute('aria-pressed', d);
}
$('ts').onclick = () => type(false);
$('td').onclick = () => type(true);
$('erase').addEventListener('click', () => type());
addEventListener('hashchange', () => type());
type();
document.querySelectorAll('.emoji').forEach(b => b.onclick = () => { last.focus(); document.execCommand('insertText', false, b.textContent); });
document.querySelectorAll('.demo').forEach(b => b.onclick = async () => {
  const c = await seal({ to: '💛', from: 'New Year Capsule', a: t('demotext'), b: t('wish'), double: true, date: '', style: 'cream' }, 'brindis');
  location.hash = `d=${c}.NY.demo`;
});
document.querySelectorAll('.festive, #sheet').forEach(box => {
  for (let i = 0; i < 18; i++) {
    const s = document.createElement('span'), side = i % 4, at = `${8 + Math.floor(i / 4) * 20}%`;
    s.className = `balloon c${i % 3}`; s.setAttribute('aria-hidden', 'true');
    s.style[side < 2 ? 'left' : 'top'] = at;
    s.style[['top', 'bottom', 'left', 'right'][side]] = '-4px';
    s.style.animationDelay = `${-i * .4}s`;
    box.append(s);
  }
});

let prevHash = '';
addEventListener('hashchange', e => { prevHash = new URL(e.oldURL).hash; });
$('back').onclick = () => { location.hash = prevHash; };

function info(el, key) {
  if (key) el.dataset.i18n = key; else delete el.dataset.i18n;
  el.textContent = key ? t(key) : '';
}
const copyMsg = async s => {
  try { await navigator.clipboard.writeText(s); info($('copied'), 'copied'); }
  catch { info($('copied'), 'nocopy'); }
};
$('link').onclick = () => copyMsg(url());
$('copycode').onclick = () => copyMsg($('secret').value);
new MutationObserver(() => {
  info($('copied'));
  const size = url().length;
  info($('longnote'), size > 2900 ? 'toolong' : size > 1000 ? 'longqr' : '');
}).observe($('result'), { attributeFilter: ['hidden'] });

const qrBlob = () => {
  const bin = atob($('qr').toDataURL('image/png').split(',')[1]);
  return new Blob([Uint8Array.from(bin, c => c.charCodeAt(0))], { type: 'image/png' });
};
const qrFile = () => new File([qrBlob()], 'carta-qr.png', { type: 'image/png' });
new MutationObserver(() => {
  $('qractions').hidden = $('qr').hidden;
  info($('qrmsg'));
  if (!$('qr').hidden) $('qrshare').hidden = !navigator.canShare?.({ files: [qrFile()] });
}).observe($('qr'), { attributeFilter: ['hidden'] });
$('qrcopy').hidden = !window.ClipboardItem;
$('qrshare').onclick = () => navigator.share({ files: [qrFile()] }).catch(() => {});
$('qrsave').onclick = () => {
  const a = document.createElement('a');
  a.href = $('qr').toDataURL('image/png'); a.download = 'carta-qr.png'; a.click();
};
$('qrcopy').onclick = async () => {
  try { await navigator.clipboard.write([new ClipboardItem({ 'image/png': qrBlob() })]); info($('qrmsg'), 'copied'); }
  catch { info($('qrmsg'), 'nocopy'); }
};

const header = document.querySelector('header');
const menu = open => { header.classList.toggle('menu-open', open); $('burger').setAttribute('aria-expanded', open); };
$('burger').onclick = () => menu(!header.classList.contains('menu-open'));
addEventListener('hashchange', () => menu(false));
addEventListener('keydown', e => {
  if (e.key === 'Escape' && header.classList.contains('menu-open')) { menu(false); $('burger').focus(); }
});
document.querySelector('.skip').onclick = () => {
  const view = ['homeview', 'write', 'read'].map($).find(v => !v.hidden);
  view.tabIndex = -1; view.focus();
};

$('tpl').onchange = () => {
  const k = $('tpl').value;
  $('tpl').value = '';
  if (!k) return;
  last.focus();
  last.select();
  document.execCommand(k === 'zero' ? 'delete' : 'insertText', false, k === 'zero' ? null : t(k));
};

$('copycode').onclick = async () => {
  try { await navigator.clipboard.writeText($('secret').value); info($('copied'), 'copiedcode'); }
  catch { info($('copied'), 'nocopy'); }
};

$('file').onclick = () => $('filedlg').showModal();
$('filecancel').onclick = () => $('filedlg').close();
$('fileok').onclick = () => { $('filedlg').close(); download('carta.capsule', cipher, 'text/plain'); };

const markNav = () => document.querySelectorAll('header nav a').forEach(a =>
  a.setAttribute('aria-current', a.hash === location.hash ? 'page' : 'false'));
addEventListener('hashchange', markNav);
markNav();

function useTemplate(menu, box) {
  const k = menu.value;
  menu.value = '';
  box.focus();
  if (k === 'more') {
    const next = (box.value.match(/^\d+\./gm) || []).length + 1;
    box.setSelectionRange(box.value.length, box.value.length);
    document.execCommand('insertText', false, `${box.value ? '\n' : ''}${next}. `);
  } else if (k) {
    box.select();
    document.execCommand(k === 'zero' ? 'delete' : 'insertText', false, k === 'zero' ? null : t(k));
  }
}
$('tpl').onchange = () => useTemplate($('tpl'), $('a'));
$('tplb').onchange = () => useTemplate($('tplb'), $('b'));
$('undo2').onclick = () => { $('b').focus(); document.execCommand('undo'); };
$('redo2').onclick = () => { $('b').focus(); document.execCommand('redo'); };
$('clearb').onclick = () => { $('b').focus(); $('b').select(); document.execCommand('delete'); };

document.querySelectorAll('.how').forEach(b => b.onclick = () => $('howdlg').showModal());
$('howclose').onclick = () => $('howdlg').close();

$('load').addEventListener('change', () => { $('filename').textContent = $('load').files[0]?.name || ''; });
addEventListener('hashchange', () => { $('load').value = ''; $('filename').textContent = ''; });

$('flip').onclick = () => {
  const sheet = $('sheet');
  const swap = () => { face = 1 - face; turn(); };
  if (document.documentElement.classList.contains('calm')) return swap();
  $('flip').disabled = true;
  sheet.classList.remove('opening');
  sheet.classList.add('turn');
  setTimeout(swap, 700);
  setTimeout(() => { sheet.classList.remove('turn'); $('flip').disabled = false; }, 1400);
};

async function tell(text, key) {
  let box = $('copied');
  if (!box) { box = document.createElement('small'); box.id = 'copied'; box.className = 'line'; $('copycode').after(box); }
  box.setAttribute('role', 'status');
  try { await navigator.clipboard.writeText(text); } catch { key = 'nocopy'; }
  box.dataset.i18n = key;
  box.textContent = t(key);
}
$('link').onclick = () => tell(url(), 'linkmsg');
$('copycode').onclick = () => tell($('secret').value, 'codemsg');

const sealLetter = $('write').onsubmit;
$('write').onsubmit = async e => {
  await sealLetter(e);
  if ($('result').hidden) return;
  const wait = document.documentElement.classList.contains('calm') ? 0 : 2300;
  setTimeout(() => { $('sentmsg').textContent = ''; $('sentdlg').showModal(); }, wait);
};
$('sentok').onclick = () => $('sentdlg').close();
$('sendboth').onclick = async () => {
  const text = `${$('note').value}\n${url()}\n${t('codelabel')}: ${$('secret').value}`;
  try {
    if (navigator.share) await navigator.share({ text });
    else { await navigator.clipboard.writeText(text); $('sentmsg').textContent = t('allcopied'); }
  } catch {}
};

function boom() {
  const colors = ['#ffe9a3', '#d4a640', '#fff', '#ff9ecb', '#9ee8ff'];
  for (let b = 0; b < 6; b++) {
    for (let i = 0; i < 24; i++) {
      const s = document.createElement('span');
      const angle = i / 24 * Math.PI * 2, r = 70 + Math.random() * 80;
      s.className = 'spark';
      s.setAttribute('aria-hidden', 'true');
      s.style.left = `${[18, 80, 25, 75, 50, 50][b]}%`;
      s.style.top = `${[22, 18, 75, 72, 12, 86][b]}%`;
      s.style.background = colors[(b + i) % colors.length];
      s.style.animationDelay = `${b * .25}s`;
      s.style.setProperty('--x', `${Math.cos(angle) * r}px`);
      s.style.setProperty('--y', `${Math.sin(angle) * r}px`);
      $('logodlg').append(s);
    }
  }
}
$('logo').onclick = () => {
  $('logodlg').querySelectorAll('.spark').forEach(s => s.remove());
  $('logodlg').showModal();
  if (!document.documentElement.classList.contains('calm')) boom();
};
$('logoclose').onclick = () => $('logodlg').close();
$('logodlg').onclick = e => { if (e.target === $('logodlg')) $('logodlg').close(); };

toast = () => {
  if (document.documentElement.classList.contains('calm')) return;
  const box = $('toast');
  box.querySelectorAll('span, i').forEach(e => e.remove());
  box.hidden = false;
  for (let i = 0; i < 24; i++) {
    const bubble = document.createElement('span');
    bubble.style.left = `${25 + Math.random() * 50}%`;
    bubble.style.animationDelay = `${Math.random() * .6}s`;
    box.append(bubble);
  }
  [[20, 25], [80, 22], [18, 70], [82, 72], [50, 14]].forEach(([x, y], b) => {
    for (let i = 0; i < 28; i++) {
      const spark = document.createElement('i');
      const angle = i / 28 * Math.PI * 2, r = 60 + (i % 3) * 35;
      spark.style.left = `${x}%`;
      spark.style.top = `${y}%`;
      spark.style.animationDelay = `${b * .18}s`;
      spark.style.setProperty('--x', `${Math.cos(angle) * r}px`);
      spark.style.setProperty('--y', `${Math.sin(angle) * r}px`);
      box.append(spark);
    }
  });
  if (timer) [1568, 2093].forEach(f => {
    const o = audio.createOscillator(), v = audio.createGain(), at = audio.currentTime + .6;
    o.frequency.value = f;
    v.gain.setValueAtTime(.08, at);
    v.gain.exponentialRampToValueAtTime(.001, at + .8);
    o.connect(v).connect(audio.destination);
    o.start(at);
    o.stop(at + .8);
  });
  setTimeout(() => { box.hidden = true; }, 2200);
};


const spin = $('flip').onclick;
$('flip').onclick = () => {
  spin();
  if (document.documentElement.classList.contains('calm')) return;
  for (let i = 0; i < 70; i++) {
    const c = document.createElement('span');
    c.className = 'confeti';
    c.setAttribute('aria-hidden', 'true');
    c.style.left = `${Math.random() * 100}vw`;
    c.style.background = ['#d4a640', '#f8e3a0', '#fffaf0', '#8a6417'][i % 4];
    c.style.animationDelay = `${Math.random() * .6}s`;
    document.body.append(c);
    setTimeout(() => c.remove(), 2600);
  }
};

$('write').addEventListener('submit', () => { audio ??= new AudioContext(); audio.resume(); });
function applause() {
  const rate = audio.sampleRate;
  const buffer = audio.createBuffer(1, rate * 3, rate);
  const data = buffer.getChannelData(0);
  for (let n = 0; n < 420; n++) {
    const start = Math.floor(Math.random() * rate * 2.8);
    const volume = .1 + Math.random() * .25;
    for (let i = 0; i < rate * .03; i++) data[start + i] += (Math.random() * 2 - 1) * volume * Math.exp(-i / (rate * .006));
  }
  const source = audio.createBufferSource(), filter = audio.createBiquadFilter();
  source.buffer = buffer;
  filter.type = 'bandpass';
  filter.frequency.value = 1500;
  filter.Q.value = .6;
  source.connect(filter).connect(audio.destination);
  source.start();
}
const showToast = toast;
toast = () => { applause(); showToast(); };

$('faqbtn').onclick = () => $('faqdlg').showModal();
$('faqclose').onclick = () => $('faqdlg').close();

toast = () => {
  if (document.documentElement.classList.contains('calm')) return;
  if (audio) applause();
  const dlg = $('logodlg'), img = $('logobig');
  dlg.querySelectorAll('.spark').forEach(s => s.remove());
  img.src = 'assets/3d/glasses-3d.png';
  $('logoclose').hidden = true;
  dlg.showModal();
  boom();
  setTimeout(() => {
    dlg.close();
    img.src = 'assets/3d/logo-new-year.png';
    $('logoclose').hidden = false;
  }, 2200);
};

$('gcal').onclick = () => {
  const start = letter.date.replaceAll('-', '');
  const next = new Date(`${letter.date}T00:00:00Z`);
  next.setUTCDate(next.getUTCDate() + 1);
  const end = next.toISOString().slice(0, 10).replaceAll('-', '');
  const params = new URLSearchParams({ action: 'TEMPLATE', text: 'New Year Capsule', dates: `${start}/${end}` });
  window.open(`https://calendar.google.com/calendar/render?${params}`, '_blank', 'noopener');
};

const codeText = () => `${t('codelabel')}: ${$('secret').value}`;
const fullText = () => [$('note').value, url(), codeText()].filter(Boolean).join('\n\n');

$('copycode').onclick = () => tell(codeText(), 'codemsg');
$('link').onclick = () => tell(fullText(), 'allmsg');
$('sendboth').onclick = async () => {
  try {
    if (navigator.share) await navigator.share({ text: fullText() });
    else { await navigator.clipboard.writeText(fullText()); $('sentmsg').textContent = t('allcopied'); }
  } catch {}
};