'use strict';
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt() + ';');
const read = (k, d) => { try { return JSON.parse(localStorage.getItem('nj-' + k)) ?? d; } catch { return d; } };
const save = (k, v) => { try { localStorage.setItem('nj-' + k, JSON.stringify(v)); } catch { /* sin almacenamiento: la app funciona igual */ } };
const day = (s, o) => new Date(s + 'T12:00').toLocaleDateString('es', o);
const calm = matchMedia('(prefers-reduced-motion:reduce)');

// Dibujos de 400 x 400. Lo importante va en el centro, porque los bordes se recortan.
const ink = '#2b0f33', cream = '#fff0d9', lime = '#e4f24a', coral = '#ff6a4d', peach = '#ffb199', wine = '#8f2347', rose = '#c43c50';
const dots = [100, 200, 300], mids = [80, 160, 240, 320];
const ART = {
  mundo: `<circle cx="200" cy="205" r="125" fill="${coral}"/><path d="M120 135q50-45 95-15q-5 45-50 45q-10 40-40 30zM225 200q55-25 75 15q-10 60-50 85q-30-20-15-55zM130 240q35-5 40 30q-15 30-30 25z" fill="${cream}"/><ellipse cx="200" cy="205" rx="178" ry="46" fill="none" stroke="${lime}" stroke-width="7" transform="rotate(-18 200 205)" pathLength="100" stroke-dasharray="58 42" stroke-dashoffset="-46"/><circle cx="352" cy="128" r="13" fill="${lime}"/>`,
  paloma: `<circle cx="200" cy="205" r="130" fill="${coral}"/><path d="M92 238q60 62 140 34q52-20 62-82l34-14l-32-14q-22-24-48-2q-14 14-18 38q-56-4-96-72q-30 66 22 104z" fill="${cream}"/><path d="M196 206q-14-74 34-118q30 64-2 116z" fill="${peach}"/><circle cx="276" cy="166" r="5" fill="${ink}"/><path d="M326 178q34 14 42 50" stroke="${lime}" stroke-width="6" fill="none"/><path d="M344 190q20-14 32-2q-14 16-32 2zM358 206q-20 0-22 16q18 4 22-16z" fill="${lime}"/>`,
  edificio: `<circle cx="200" cy="190" r="140" fill="${rose}"/><path d="M80 160L200 85L320 160z" fill="${cream}"/><g fill="${cream}"><path d="M95 172h210v18H95zM80 292h240v24H80z"/>${[108, 158, 210, 260].map(x => `<path d="M${x} 198h32v86h-32z"/>`).join('')}</g><circle cx="200" cy="132" r="13" fill="${lime}"/>`,
  montes: `<circle cx="270" cy="130" r="58" fill="${lime}"/><path d="M-60 330L110 130L230 280L320 170L460 330V400H-60z" fill="${rose}"/><path d="M-60 350q230-90 520 0v60H-60z" fill="${coral}"/><path d="M140 340V200" stroke="${cream}" stroke-width="9"/><path d="M140 200q-50-26-72 14q42-8 72-14q-36-54-72-34q46 6 72 34q50-26 72 14q-42-8-72-14q36-54 72-34q-46 6-72 34" fill="${cream}"/>`,
  espacio: `<circle cx="290" cy="130" r="95" fill="${peach}"/><path d="M-100 350q300-60 600 0v60h-600z" fill="${ink}"/><path d="M96 60h24v300H96z" fill="${ink}"/><path d="M120 150h84M120 182h84" stroke="${ink}" stroke-width="12"/><path d="M200 250V120q0-34 32-58q32 24 32 58v130z" fill="${cream}"/><path d="M232 62q32 24 32 58v130h-32z" fill="#e3c3b8"/><path d="M200 208l-24 46h24zM264 208l24 46h-24z" fill="${wine}"/><path d="M210 254h44l-22 72z" fill="${lime}"/>`,
  animales: `<circle cx="200" cy="205" r="140" fill="${rose}"/><path d="M40 205Q200 30 360 205Q200 380 40 205Z" fill="${cream}"/><circle cx="200" cy="205" r="82" fill="${coral}"/><circle cx="200" cy="205" r="62" fill="${peach}"/><ellipse cx="200" cy="205" rx="18" ry="58" fill="${ink}"/><circle cx="230" cy="168" r="13" fill="#fff"/>`,
  polilla: `<circle cx="200" cy="205" r="178" fill="${peach}"/><use href="#moth" transform="translate(200 220) scale(.85)"/>`,
  ia: `<g stroke="${ink}" stroke-width="5" fill="none">${dots.map(a => mids.map(b => `<path d="M80 ${a}L200 ${b}L320 ${a}"/>`).join('')).join('')}</g><g fill="${ink}">${dots.map(a => `<circle cx="80" cy="${a}" r="21"/><circle cx="320" cy="${a}" r="21"/>`).join('')}</g><g fill="${coral}" stroke="${ink}" stroke-width="5">${mids.map(b => `<circle cx="200" cy="${b}" r="23"/>`).join('')}</g>`,
  robots: `<path d="M-100 340L90 110L210 260L290 90L500 340z" fill="${coral}"/><path d="M290 90l-34 71 30-12 22 18 20-20z" fill="${cream}"/><path d="M-100 330q300-60 600 0v80h-600z" fill="${ink}"/><g transform="translate(-105 45) scale(1.02)" fill="${ink}" stroke="${ink}" stroke-linecap="round" stroke-linejoin="round"><rect x="200" y="140" width="170" height="54" rx="16"/><path d="M360 150l34-30" stroke-width="22"/><rect x="376" y="84" width="76" height="42" rx="12"/><path d="M222 186l-20 36 22 46M250 186l-18 36 22 46M328 186l-16 36 22 46M354 186l-16 36 22 46" stroke-width="14" fill="none"/><circle cx="430" cy="104" r="8" fill="${lime}" stroke="none"/></g>`,
  fin: `<circle cx="200" cy="210" r="130" fill="${coral}"/><path d="M-100 330q300-70 600 0v90h-600z" fill="${ink}"/><path d="M170 420q-10-70 26-112" stroke="${lime}" stroke-width="16" fill="none" stroke-linecap="round" stroke-dasharray="26 26"/><g stroke="${ink}" stroke-width="17" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M200 168l-10 62l-30 34l-10 42M190 230l34 28l4 46M198 178l-34 26l-6 32M200 180l32 22l28-12"/></g><circle cx="206" cy="132" r="21" fill="${ink}"/>`
};
const NAMES = { mundo: 'El mundo', espacio: 'Espacio', animales: 'Animales', ia: 'Inteligencia artificial', robots: 'Robots' };
const pic = k => `<div class="art"><svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${ART[k]}</svg></div>`;
const short = n => n.corto || n.resumen.split(/(?<=\.)\s/)[0];

const pager = $('pager');
let editions = [], ed, at = 0, loaded = 0, speaking = false, turn = 0;

function draw(start = 0) {
  document.querySelectorAll('.card:not(.cover)').forEach(c => c.remove());
  const finished = read('read', []).includes(ed.fecha), n = ed.noticias.length;
  const words = ed.noticias.reduce((a, x) => a + (x.titulo + ' ' + short(x)).split(/\s+/).length, 0);
  const date = day(ed.fecha, { weekday: 'long', day: 'numeric', month: 'long' });
  $('when').textContent = date[0].toUpperCase() + date.slice(1) + '. ' +
    (finished ? 'Ya la leíste: estás al día.' : `${n} noticias, unos ${Math.max(1, Math.round(words / 150))} minutos.`);
  $('go').textContent = finished ? 'Verla otra vez' : 'Empezar';
  $('go').hidden = false;
  pager.insertAdjacentHTML('beforeend', ed.noticias.map((x, i) => {
    const kind = NAMES[x.tema] ? x.tema : 'mundo';
    return `<section class="card ${kind}${x.titulo.length > 55 ? ' long' : ''}">${pic(ART[x.arte] ? x.arte : kind)}<div class="text"><p class="tag">${NAMES[kind]}</p><h2>${esc(x.titulo)}</h2><p class="s">${esc(short(x))}</p><button class="open" data-i="${i}">Saber más</button></div></section>`;
  }).join('') + `<section class="card fin">${pic('fin')}<div class="text"><h2>Ya estás al día</h2><p class="s">No hay más por hoy. Ahora, fuera de la pantalla: <b>${esc(ed.paso.titulo.charAt(0).toLowerCase() + ed.paso.titulo.slice(1))}</b>.</p><button class="open" id="done"></button></div></section>`);
  $('bars').innerHTML = '<i></i>'.repeat(n + 2);
  $('eds').innerHTML = editions.length > 1 ? editions.map((e, i) => `<button data-e="${i}" aria-pressed="${e === ed}">${esc(day(e.fecha, { day: 'numeric', month: 'short' }))}</button>`).join('') : '';
  showDone();
  pager.scrollTo({ left: start * pager.clientWidth, behavior: 'instant' });
  settle();
}

function showDone() {
  const d = read('done', []).includes(ed.fecha);
  $('done').textContent = d ? 'Hecho' : 'Lo hice';
  $('done').classList.toggle('main', d);
  $('done').setAttribute('aria-pressed', d);
}

function settle() {
  const cards = pager.children;
  at = Math.max(0, Math.min(cards.length - 1, Math.round(pager.scrollLeft / pager.clientWidth)));
  [...cards].forEach((c, i) => { c.inert = i !== at; });
  [...$('bars').children].forEach((b, i) => b.classList.toggle('on', i <= at));
  $('bars').hidden = at === 0;
  $('prev').hidden = at === 0;
  $('next').hidden = at === 0 || at === cards.length - 1;
  if (ed && at === cards.length - 1 && cards.length > 1) {
    const seen = read('read', []);
    if (!seen.includes(ed.fecha)) save('read', [...seen, ed.fecha].slice(-30));
  }
}

function go(i) {
  pager.scrollTo({ left: i * pager.clientWidth, behavior: calm.matches ? 'instant' : 'smooth' });
}

pager.addEventListener('scroll', () => { if (ed && Math.round(pager.scrollLeft / pager.clientWidth) !== at) settle(); }, { passive: true });
addEventListener('resize', () => pager.scrollTo({ left: at * pager.clientWidth, behavior: 'instant' }));
addEventListener('keydown', e => {
  if (!ed || document.querySelector('dialog[open]')) return;
  if (e.key === 'ArrowRight') { e.preventDefault(); hush(); go(at + 1); }
  if (e.key === 'ArrowLeft') { e.preventDefault(); hush(); go(at - 1); }
});
$('go').onclick = () => go(1);
$('next').onclick = () => { hush(); go(at + 1); };
$('prev').onclick = () => { hush(); go(at - 1); };
$('more').onclick = () => $('extra').showModal();
$('eds').onclick = e => {
  const b = e.target.closest('[data-e]');
  if (b) { hush(); ed = editions[+b.dataset.e]; $('extra').close(); draw(); }
};
pager.addEventListener('click', e => {
  if (e.target.id === 'done') {
    const d = new Set(read('done', []));
    if (!d.delete(ed.fecha)) d.add(ed.fecha);
    save('done', [...d].slice(-60));
    return showDone();
  }
  const b = e.target.closest('[data-i]');
  if (!b) return;
  hush();
  const n = ed.noticias[+b.dataset.i];
  $('st').textContent = n.titulo;
  $('sx').textContent = n.resumen;
  $('so').textContent = n.ojo ? 'Ojo: ' + n.ojo : '';
  $('so').hidden = !n.ojo;
  $('sl').hidden = !/^https:\/\//.test(n.url);
  $('sl').href = $('sl').hidden ? '#' : n.url;
  $('sl').textContent = n.min ? `Leer en ${n.fuente}, ${n.min} min en ${n.idioma}` : `Leer en ${n.fuente}`;
  $('sheet').showModal();
});
document.querySelectorAll('dialog').forEach(d => d.addEventListener('click', e => {
  if (e.target === d || e.target.closest('.close')) d.close();
}));

// Lectura en voz alta con la voz del propio teléfono: pasa las pantallas sola.
const synth = window.speechSynthesis;
function hush() {
  if (!speaking) return;
  turn++; speaking = false; synth.cancel(); $('hear').textContent = 'Escuchar';
}
$('hear').hidden = !synth;
$('hear').onclick = () => {
  if (!ed) return;
  if (speaking) return hush();
  const mine = ++turn, voice = synth.getVoices().find(v => /^es/i.test(v.lang));
  const lines = [...ed.noticias.map(n => n.titulo + '. ' + short(n)), 'Ya estás al día. Ahora, fuera de la pantalla: ' + ed.paso.titulo + '.'];
  speaking = true; $('hear').textContent = 'Parar la voz';
  const say = i => {
    if (mine !== turn) return;
    if (i === lines.length) return hush();
    go(i + 1);
    const u = new SpeechSynthesisUtterance(lines[i]);
    u.lang = voice?.lang || 'es-ES';
    if (voice) u.voice = voice;
    u.onend = () => say(i + 1);
    u.onerror = () => { if (mine === turn) hush(); };
    synth.speak(u);
  };
  say(0);
};
pager.addEventListener('pointerdown', e => { if (at > 0 && !e.target.closest('button')) hush(); });

async function load() {
  try {
    const r = await fetch('noticias.json', { cache: 'no-cache' });
    if (!r.ok) throw new Error(r.status);
    const next = (await r.json()).sort((a, b) => b.fecha.localeCompare(a.fecha));
    const fresh = !ed || next[0].fecha !== editions[0].fecha;
    loaded = Date.now();
    if (fresh) { editions = next; ed = next[0]; draw(); }
  } catch {
    if (!ed) $('when').textContent = 'No se pudo cargar. Revisa tu conexión y vuelve a abrir.';
  }
}
settle();
load();
document.addEventListener('visibilitychange', () => {
  if (!document.hidden && !speaking && Date.now() - loaded > 18e5) load();
});
navigator.serviceWorker?.register('sw.js').catch(() => {});
