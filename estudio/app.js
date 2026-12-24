'use strict';
// Todo vive en este dispositivo (localStorage). Sin cuentas, sin servidor, sin IA.
const NOMBRE = { de: 'Alemán', le: 'Alemán, lectura', st: 'System Theory 3', ml: 'Machine Learning', en: 'Inglés', te: 'Tesis', tr: 'Trabajo' };
const DIAS = [1, 3, 7, 16, 35]; // caja 0 = mañana; acertar sube de caja
const $ = i => document.getElementById(i);
const esc = s => s.replace(/[&<>"]/g, c => '&#' + c.charCodeAt(0) + ';');
const dia = (n = 0) => { const d = new Date(); d.setDate(d.getDate() + n); return [d.getFullYear(), d.getMonth() + 1, d.getDate()].map(x => String(x).padStart(2, '0')).join('-'); };

const T = {};
const frase = (l, txt) => txt.split('\n').forEach((x, i) => {
  const [f, p, o] = x.split('|'), m = f.match(/^(.*?)\{(.+?)\}(.*)$/), may = m[1] ? s => s : s => s[0].toUpperCase() + s.slice(1);
  T[l + i] = { l, m: l, a: m[1], b: m[3], ok: m[2], mal: o.split(',').map(may), sentido: p };
});
const tecnica = (l, xs) => xs.forEach(([tema, q, ok, mal, p1, p2, por], i) => T[l + i] = { l: 'es', m: l, tema, q, ok, mal, pistas: [p1, p2], por });
frase('de', DE); frase('en', EN); tecnica('st', ST); tecnica('ml', ML);
LE.forEach(([texto, q, ok, mal, p], i) => T['le' + i] = { l: 'de', m: 'le', texto, q, ok, mal, pistas: [p] });

// Cuántas de cada materia, según la época.
const reparto = h => h <= '2027-01-27' ? { de: 3, le: 1, st: 3, ml: 2, en: 1 }
  : h <= '2027-02-24' ? { st: 4, ml: 4, de: 1, en: 1 }
  : h <= '2027-02-26' ? { st: 8, de: 1, en: 1 } : { de: 5, en: 5 };

let E = { t: {}, dias: [], te: 0, tr: 0, hoy: null }, guarda = true;
try { E = Object.assign(E, JSON.parse(localStorage.getItem('estudio1') || '{}')); } catch (e) {}
const salva = () => { try { localStorage.setItem('estudio1', JSON.stringify(E)); guarda = true; } catch (e) { guarda = false; } };

// Primero lo que toca repasar (lo más flojo antes), luego lo nuevo en orden, y al final lo más próximo.
// Si hay sitio para dos o más, una es siempre nueva: así se llega a todos los temas antes del examen.
function elige(m, n, fuera = []) {
  const h = dia(), grupo = x => !x.e ? 1 : x.e.toca <= h ? 0 : 2;
  const orden = Object.keys(T).filter(id => T[id].m === m && !fuera.includes(id)).map((id, i) => ({ id, i, e: E.t[id] }))
    .sort((x, y) => grupo(x) - grupo(y) || (x.e ? (grupo(x) ? 0 : x.e.caja - y.e.caja) || x.e.toca.localeCompare(y.e.toca) : 0) || x.i - y.i);
  const sale = orden.slice(0, n), nuevo = orden.find(x => !x.e);
  if (n > 1 && nuevo && !sale.includes(nuevo)) sale[n - 1] = nuevo;
  return sale.map(x => x.id);
}
function mezcla(r, fuera) {
  const g = Object.entries(r).map(([m, n]) => elige(m, n, fuera)), out = [];
  while (g.some(x => x.length)) g.forEach(x => x.length && out.push(x.shift()));
  return out;
}
const nueva = (ids, tareas) => { E.hoy = { f: dia(), ids: [...ids, ...(tareas ? ['te', 'tr'] : [])], k: 0, r: [] }; salva(); };
const DEL_DIA = () => nueva(mezcla(reparto(dia()), []), true);

let falladas = [], pista = 0, visto = false, ops = [];
function prepara() {
  falladas = []; pista = 0; visto = false;
  const t = T[E.hoy.ids[E.hoy.k]];
  if (t) ops = [t.ok, ...t.mal].map(o => [Math.random(), o]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
}
const cuenta = () => E.hoy.ids.filter((id, i) => T[id] && E.hoy.r[i] === 1).length;

function pinta(foco) {
  const { ids, k, r } = E.hoy;
  $('pasos').hidden = false;
  $('pasos').innerHTML = ids.map((_, i) => `<i class="${i < k || (i === k && visto) ? (r[i] === 0 ? 'no' : 'si') : ''}"></i>`).join('');
  $('pasos').setAttribute('aria-label', `Paso ${Math.min(k + 1, ids.length)} de ${ids.length}`);
  if (k >= ids.length) fin(); else if (T[ids[k]]) pregunta(T[ids[k]]); else tarea(ids[k]);
  if (foco) { scrollTo(0, 0); document.querySelector('h1').focus({ preventScroll: true }); }
}
function pregunta(t) {
  const fr = t.a !== undefined, L = t.l;
  const pistas = (t.pistas || []).slice(0, pista);
  const quedan = t.pistas ? pista < t.pistas.length : falladas.length < 1;
  const titulo = fr ? esc(t.a) + (visto ? `<u>${esc(t.ok)}</u>` : '<span class="hueco">&nbsp;</span>') + esc(t.b) : esc(t.q);
  $('cuerpo').innerHTML = `<p class="tema">${NOMBRE[t.m]}${t.tema ? ' · ' + t.tema : ''}</p>
${t.texto ? `<p class="lee" lang="de">${esc(t.texto)}</p>` : ''}
<h1 tabindex="-1" lang="${L}" class="${titulo.length > 110 && !fr ? 'largo' : ''}">${titulo}</h1>${fr ? `<p>${esc(t.sentido)}</p>` : ''}
<div class="ops">${ops.map((o, i) => `<button data-a="op" data-i="${i}" lang="${L}" ${visto || falladas.includes(o) ? 'disabled' : ''} class="${visto && o === t.ok ? 'bien' : ''}">${esc(o)}</button>`).join('')}</div>
<div aria-live="polite">${visto ? `<div class="nota"><b>${E.hoy.r[E.hoy.k] ? '¡Bien!' : falladas.length > 1 ? 'Era la marcada en verde. Vuelve mañana.' : 'Correcto, con ayuda. Vuelve mañana.'}</b>${t.por ? `<span>${esc(t.por)}</span>` : ''}</div>`
    : pistas.length || falladas.length ? `<div class="nota">${falladas.length ? '<b>Esa no. Prueba otra vez.</b>' : ''}${pistas.map(p => `<span>${esc(p)}</span>`).join('')}</div>` : ''}</div>
<div class="abajo">${visto ? `${L !== 'es' && window.speechSynthesis ? '<button class="t" data-a="voz">Escuchar</button>' : ''}<button class="m" data-a="sig">Siguiente</button>`
    : quedan ? `<button class="t" data-a="pista">${t.pistas ? (pista ? 'Otra pista' : 'Dame una pista') : 'Quitar una opción falsa'}</button>` : ''}</div>`;
}
function tarea(m) {
  const l = TAREAS[m];
  $('cuerpo').innerHTML = `<p class="tema">${NOMBRE[m]} · ${m === 'te' ? '10' : '5'} minutos, con papel o computador</p>
<h1 tabindex="-1">${esc(l[E[m] % l.length])}</h1><p>Si no la haces hoy, mañana te espera la misma.</p>
<div class="abajo"><button class="t" data-a="luego">Hoy no</button><button class="m" data-a="hecha">Ya la hice</button></div>`;
}
function fin() {
  const n = E.hoy.ids.filter(id => T[id]).length, d = E.dias.length;
  $('cuerpo').innerHTML = `<h1 tabindex="-1">Terminaste. ${cuenta()} de ${n} a la primera.</h1>
<p>${guarda ? `Llevas ${d} ${d === 1 ? 'día' : 'días'} de estudio. Mañana vuelve primero lo que te costó.` : 'Este navegador no deja guardar tu avance. Ábrela en Safari, sin modo privado.'}</p>
<div class="abajo"><button class="t" data-a="como">Ver cómo voy</button><button data-a="mas" style="text-align:center">Cinco preguntas más</button></div>`;
}
function como() {
  const temas = {};
  for (const id in T) {
    const t = T[id], m = t.m === 'le' ? 'de' : t.m, x = temas[m] ||= { n: 0, si: 0, floja: {} };
    x.n++; const e = E.t[id];
    if (e && e.caja >= 2) x.si++;
    if (e && e.fallos && e.caja < 2 && t.tema) x.floja[t.tema] = (x.floja[t.tema] || 0) + e.fallos;
  }
  $('pasos').hidden = true;
  $('cuerpo').innerHTML = `<h1 tabindex="-1">Cómo voy</h1><p>Cuenta como sabida cuando la aciertas a la primera en dos días distintos.</p>
<table>${['st', 'ml', 'de', 'en'].map(m => { const x = temas[m], f = Object.entries(x.floja).sort((a, b) => b[1] - a[1])[0];
    return `<tr><td>${NOMBRE[m]}${f ? `<small>Lo que más te cuesta: ${f[0]}</small>` : ''}</td><td>${x.si} de ${x.n}</td></tr>`; }).join('')}
<tr><td>Tareas de tesis hechas</td><td>${E.te}</td></tr><tr><td>Tareas de trabajo hechas</td><td>${E.tr}</td></tr></table>
<div class="abajo"><button class="m" data-a="volver">Volver</button></div>`;
  scrollTo(0, 0); document.querySelector('h1').focus({ preventScroll: true });
}
const marca = () => { if (!E.dias.includes(dia())) E.dias.push(dia()); };
function cierra(limpia) {
  const id = E.hoy.ids[E.hoy.k], v = E.t[id], caja = limpia ? Math.min(v ? v.caja + 1 : 1, 4) : 0;
  E.t[id] = { caja, toca: dia(DIAS[caja]), fallos: (v ? v.fallos : 0) + (limpia ? 0 : 1) };
  E.hoy.r[E.hoy.k] = limpia ? 1 : 0; visto = true;
  if (E.hoy.r.filter(x => x !== undefined).length >= 3) marca();
  salva();
}
const avanza = () => { E.hoy.k++; salva(); prepara(); pinta(true); };

document.addEventListener('click', ev => {
  const b = ev.target.closest('button'); if (!b) return;
  const a = b.dataset.a, t = T[E.hoy.ids[E.hoy.k]];
  if (a === 'op' && !visto) {
    const o = ops[b.dataset.i];
    if (o === t.ok) cierra(!falladas.length && !pista);
    else { falladas.push(o); if (falladas.length >= t.mal.length) cierra(false); else if (t.pistas) pista = Math.max(pista, 1); }
    pinta();
  }
  if (a === 'pista') { if (t.pistas) pista++; else falladas.push(ops.find(o => o !== t.ok)); pinta(); }
  if (a === 'sig') { if (E.hoy.f !== dia()) DEL_DIA(), prepara(), pinta(true); else avanza(); }
  if (a === 'hecha') { E[E.hoy.ids[E.hoy.k]]++; E.hoy.r[E.hoy.k] = 1; marca(); avanza(); }
  if (a === 'luego') avanza();
  if (a === 'mas') {
    const r = reparto(dia()), ya = E.hoy.ids, u = { st: 2, ml: 1, de: 1, en: 1 };
    nueva(mezcla(r.st ? u : { de: 3, en: 2 }, ya), false); prepara(); pinta(true);
  }
  if (a === 'como') como();
  if (a === 'volver') pinta(true);
  if (a === 'voz') try {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(t.a !== undefined ? t.a + t.ok + t.b : t.texto);
    u.lang = t.l === 'de' ? 'de-DE' : 'en-US'; u.rate = .9; speechSynthesis.speak(u);
  } catch (e) {}
});
const abre = () => { if (!E.hoy || E.hoy.f !== dia() || E.hoy.ids.some(id => !T[id] && !TAREAS[id])) DEL_DIA(); else if (visto) return; prepara();
  if (E.hoy.r[E.hoy.k] !== undefined && E.hoy.k < E.hoy.ids.length) E.hoy.k++, prepara(); pinta(); };
document.addEventListener('visibilitychange', () => { if (!document.hidden && E.hoy.f !== dia()) visto = false, abre(); });
abre();
if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
