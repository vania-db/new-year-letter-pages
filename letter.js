import { seal, open } from './crypto.js';
import { texts } from './i18n.js';
const $ = id => document.getElementById(id);
const t = k => texts[document.documentElement.lang][k];
const fields = ['to', 'from', 'a', 'b', 'date', 'initials', 'style', 'double'];
let cipher = '', incoming = '', letter, face = 0, last = $('a');

const say = (form, k) => { $(form).querySelector('.status').textContent = k ? t(k) : ''; };
const count = () => ['a', 'b'].forEach(i => $('n' + i).textContent = `${$(i).value.length} / 3000`);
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
const url = () => `${location.origin}${location.pathname}#d=${cipher}`;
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
  say('envelope'); $('envelope').hidden = true;
  const now = new Date().toLocaleDateString('sv');
  if (letter.date > now) { $('early').hidden = false; $('when').textContent = `${t('early')} ${letter.date}`; }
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
  const p = document.createElement('article');
  p.className = `page ${['champ', 'frame'].includes(letter.style) ? letter.style : ''}`;
  p.textContent = text.replace(/\p{Extended_Pictographic}/gu, '');
  return p;
};
$('pdf').onclick = () => {
  const texts2 = [`${letter.to}\n\n${letter.a}`];
  if (letter.double) texts2.push(letter.b);
  texts2[texts2.length - 1] += `\n\n${letter.from}`;
  $('pages').replaceChildren(...texts2.map(page)); $('dlg').showModal();
};
$('close').onclick = () => $('dlg').close();
$('doprint').onclick = () => { $('printarea').replaceChildren(...[...$('pages').children].map(n => n.cloneNode(true))); $('dlg').close(); print(); };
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
    $('envelope').hidden = false; $('early').hidden = $('letter').hidden = true; $('key').value = '';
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
