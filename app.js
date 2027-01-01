{
const $ = i => document.getElementById(i), KEY = 'tabigo1', BY = Object.fromEntries(CARDS.map(c => [c.id, c]));
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const day = (d = new Date()) => Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);
// c: id -> [fällig (Tag), Intervall, Leichtigkeit, zuletzt (ms)]; k: Kana -> [Serie, ms]; log: Tag -> [neu, gesamt]
const mk = (name, lv) => ({name, lv, neu: 8, up: 0, reset: 0, c: {}, k: {}, log: {}});
let S = {cur: 'p1', rt: .85, p: {p1: mk('Profil 1', 3), p2: mk('Profil 2', 2), p3: mk('Profil 3', 1)}};
try { const s = JSON.parse(localStorage.getItem(KEY)); if (s?.p?.p1) S = s; } catch {}
let tt, warned;
const toast = t => { $('toast').textContent = t; clearTimeout(tt); tt = setTimeout(() => $('toast').textContent = '', 3500); };
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { if (!warned) toast('Dieser Browser speichert den Lernstand nicht.'); warned = 1; } };
const P = () => S.p[S.cur];

// Sprachausgabe
const voice = () => speechSynthesis.getVoices().find(v => /^ja/i.test(v.lang));
if (self.speechSynthesis) speechSynthesis.getVoices();
function say(c, sentence) {
  if (!self.speechSynthesis) return toast('Dieser Browser hat keine Sprachausgabe.');
  // Einzelwörter aus der Lesung, damit Kanji nicht falsch gelesen werden
  const u = new SpeechSynthesisUtterance(sentence ? c.s : c.deck === 'satz' ? c.jp : c.kana.replace(/ /g, ''));
  const v = voice(); u.lang = 'ja-JP'; u.rate = +S.rt; if (v) u.voice = v;
  else if (speechSynthesis.getVoices().length) toast('Keine japanische Stimme gefunden. Bitte in den Geräteeinstellungen laden.');
  speechSynthesis.cancel(); speechSynthesis.speak(u);
}
const SPK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l6 5V4L7 9zm13-1v8a5 5 0 0 0 0-8zm0-4v2a7 7 0 0 1 0 12v2a9 9 0 0 0 0-16z"/></svg>';
const spk = (c, s) => `<button class="ic" data-say="${esc(c.id)}" ${s ? 'data-s="1"' : ''} aria-label="Anhören">${SPK}</button>`;
document.addEventListener('click', e => {
  const b = e.target.closest('[data-say]'); if (b) say(BY[b.dataset.say], b.dataset.s);
  const z = e.target.closest('[data-show]'); if (z) { const c = BY[z.dataset.show], p = $('show').children; p[0].textContent = c.jp; p[1].textContent = c.de; $('show').showModal(); }
});
$('show').lastElementChild.onclick = () => $('show').close();

// Lernplan
const due = d => { const t = day(); return CARDS.filter(c => (!d || c.deck === d) && P().c[c.id]?.[0] <= t).sort((a, b) => P().c[a.id][0] - P().c[b.id][0]); };
const fresh = d => { // je Stufe reihum durch die Themen
  const n = {}, l = CARDS.filter(c => !P().c[c.id] && (!d || c.deck === d)).map(c => [c.lv, n[c.deck + c.lv] = (n[c.deck + c.lv] || 0) + 1, c]);
  return l.sort((a, b) => a[0] - b[0] || a[1] - b[1]).map(x => x[2]);
};
const newLeft = () => Math.max(0, P().neu - (P().log[day()]?.[0] || 0));
let queue = [], open = false, hint = false, hist = [], extra = 0;
function build() { const d = $('ldeck').value; queue = [...due(d), ...fresh(d).slice(0, newLeft() + extra)]; open = hint = false; }
const next = (o, g) => { // g: 0 nochmal, 1 schwer, 2 gut, 3 leicht, 4 kenne ich
  let [, iv, ef] = o || [0, 0, 2.5];
  if (g === 4) return [60, 2.5];
  if (g === 0) return [0, Math.max(1.3, ef - .2)];
  if (!iv) return [[0, 1, 1, 4][g] + (o && g === 2 ? 1 : 0), ef];
  ef = Math.max(1.3, ef + [0, -.15, 0, .15][g]);
  return [Math.min(365, Math.max(iv + 1, Math.round(iv * (g === 1 ? 1.2 : g === 2 ? ef : ef * 1.3)))), ef];
};
const span = n => n === 0 ? 'gleich' : n === 1 ? '1 Tag' : n < 31 ? n + ' Tage' : Math.round(n / 30) + ' Mon.';
function grade(g) {
  const c = queue.shift(), p = P(), o = p.c[c.id], t = day(), [iv, ef] = next(o, g), l = p.log[t] || [0, 0];
  hist.push({c, o, l: [...l], cur: S.cur, q: [c, ...queue]});
  p.c[c.id] = [t + iv, iv, +ef.toFixed(2), Date.now()]; p.log[t] = [l[0] + (o ? 0 : 1), l[1] + 1];
  if (!o && extra && l[0] >= p.neu) extra--;
  if (g === 0) queue.splice(Math.min(4, queue.length), 0, c);
  open = hint = false; save(); learn();
}
$('undo').onclick = () => { const h = hist.pop(); if (!h) return; const p = P(); if (h.o) p.c[h.c.id] = h.o; else delete p.c[h.c.id]; p.log[day()] = h.l; queue = h.q; open = true; save(); learn(); };
const reading = (c, lv) => `<p class="kana" lang="ja">${esc(c.kana)}</p>` + (lv === 1 || open ? `<p class="soft">${esc(romaji(c.kana))}</p>` : '');
function learn() {
  const c = queue[0], lv = +P().lv, dir = $('dir').value; $('undo').hidden = !hist.length;
  $('left').textContent = c ? `Noch ${queue.length} ${queue.length === 1 ? 'Karte' : 'Karten'}` : '';
  if (!c) {
    const d = $('ldeck').value, more = fresh(d).length;
    $('card').innerHTML = `<h2>${more ? 'Für heute geschafft' : 'Alle neuen Karten hier gesehen'}</h2><p class="soft">${more ? 'Morgen warten die nächsten Karten. Du kannst auch gleich weitermachen.' : 'Die Wiederholungen erscheinen, sobald sie fällig sind.'}</p>`;
    $('acts').innerHTML = more ? '<button class="go" id="more">5 weitere Karten</button>' : ''; if (more) $('more').onclick = () => { extra = 5; build(); learn(); };
    return;
  }
  const jp = `<p class="jp ${c.jp.length > 9 ? 'long' : ''}" lang="ja">${esc(c.jp)}</p>`, same = c.jp === c.kana, de = `<p class="de">${esc(c.de)}</p>`;
  const read = !same || lv === 1 || open;
  let h;
  if (open) h = jp + (read ? reading(c, lv) : '') + `<div class="row" style="justify-content:center">${spk(c)}</div>` + de +
    (c.note ? `<p class="soft">${esc(c.note)}</p>` : '') +
    (c.s ? `<hr><p class="ex" lang="ja">${esc(c.s)}</p><p class="soft" lang="ja">${esc(c.sk)}</p>${lv === 1 ? `<p class="soft">${esc(romaji(c.sk))}</p>` : ''}<p>${esc(c.sd)}</p><div class="row" style="justify-content:center">${spk(c, 1)}</div>` : '');
  else if (dir === 'dj') h = de;
  else if (dir === 'h') h = `<div class="row" style="justify-content:center">${spk(c)}</div><p class="soft">Was hörst du?</p>`;
  else h = jp + (lv < 3 || hint ? (read ? reading(c, lv) : '') : same ? '' : '<div><button id="hint">Lesung zeigen</button></div>');
  $('card').innerHTML = `<p class="soft">${esc(DECKS.find(d => d.id === c.deck).name)}${P().c[c.id] ? '' : ', neu'}</p>` + h;
  if ($('hint')) $('hint').onclick = () => { hint = true; learn(); };
  if (!open) {
    $('acts').innerHTML = '<div class="row"><button class="go" id="flip" style="flex:1">Antwort zeigen</button>' + (P().c[c.id] ? '' : '<button id="know">Kenne ich schon</button>') + '</div>';
    $('flip').onclick = () => { open = true; learn(); }; if ($('know')) $('know').onclick = () => grade(4);
  } else {
    $('acts').innerHTML = '<div id="rate">' + ['Nochmal', 'Schwer', 'Gut', 'Leicht'].map((t, g) => `<button data-g="${g}">${t}<small>${span(next(P().c[c.id], g)[0])}</small></button>`).join('') + '</div>';
    $('rate').onclick = e => { const b = e.target.closest('[data-g]'); if (b) grade(+b.dataset.g); };
  }
}
addEventListener('keydown', e => {
  if (view !== 'lernen' || /INPUT|SELECT|TEXTAREA/.test(e.target.tagName) || !queue[0] || e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.key === ' ' && !open && e.target.tagName !== 'BUTTON') { e.preventDefault(); open = true; learn(); } else if (open && '1234'.includes(e.key)) grade(e.key - 1);
});
// Nach Mausbedienung den Fokus lösen, damit die Tasten gleich wieder wirken. Wer mit Tab navigiert, behält ihn.
let mouse = false;
addEventListener('pointerdown', () => mouse = true, true); addEventListener('keydown', () => mouse = false, true);
$('v-lernen').addEventListener('click', e => { if (mouse) e.target.closest('button')?.blur(); });
$('v-lernen').addEventListener('change', e => { if (mouse) e.target.blur(); });
const opts = '<option value="">Alle Themen</option>' + DECKS.map(d => `<option value="${d.id}">${d.name}</option>`).join('');
$('ldeck').innerHTML = $('wdeck').innerHTML = opts;
$('ldeck').onchange = () => { extra = 0; build(); learn(); }; $('dir').onchange = () => { open = hint = false; learn(); };

// Start
function start() {
  $('prof').innerHTML = Object.entries(S.p).map(([i, p]) => `<option value="${i}" ${i === S.cur ? 'selected' : ''}>${esc(p.name)}</option>`).join('');
  const d = due().length, n = Math.min(newLeft(), fresh().length), seen = Object.keys(P().c).filter(i => BY[i]).length;
  $('due').textContent = d + n ? `${d} zu wiederholen, ${n} neu` : 'Für heute ist alles erledigt';
  $('stat').textContent = `${seen} von ${CARDS.length} Karten begonnen`;
  $('decks').innerHTML = DECKS.map(k => { const a = CARDS.filter(c => c.deck === k.id), s = a.filter(c => P().c[c.id]).length;
    return `<button class="deck ${k.c}" data-d="${k.id}"><span lang="ja">${k.k}</span><span>${k.name}<small>${k.src}</small><small>${s} von ${a.length} begonnen</small><i><b style="width:${s / a.length * 100}%"></b></i></span></button>`; }).join('');
}
const learnDeck = d => { $('ldeck').value = d; extra = 0; build(); if (view === 'lernen') learn(); else location.hash = 'lernen'; };
$('decks').onclick = e => { const b = e.target.closest('[data-d]'); if (b) learnDeck(b.dataset.d); };
$('go').onclick = () => learnDeck('');
$('prof').onchange = e => { S.cur = e.target.value; hist = []; extra = 0; kcur = null; save(); build(); start(); };

// Kana
let km = 'h', rows = new Set(['a', 'ka', 'sa']), kcur = null, kn = 0, kok = 0;
const kch = () => KANA_ROWS.filter(r => rows.has(r[0])).flatMap(r => [...r[1]]).map(c => km === 'k' ? toKata(c) : c);
function kana(again) {
  $('kmode').innerHTML = [['h', 'Hiragana'], ['k', 'Katakana']].map(([i, t]) => `<button data-m="${i}" aria-pressed="${km === i}">${t}</button>`).join('');
  $('rows').innerHTML = KANA_ROWS.map(r => `<button data-r="${r[0]}" aria-pressed="${rows.has(r[0])}"><span lang="ja">${km === 'k' ? toKata(r[1][0]) : r[1][0]}</span> ${r[0]}</button>`).join('');
  if (!kcur || again) { // schwächste zuerst, mit etwas Zufall
    const l = kch(), old = kcur; kcur = l.filter(c => c !== old).map(c => [(P().k[c]?.[0] || 0) + Math.random() * 3, c]).sort((a, b) => a[0] - b[0])[0][1];
    const all = l.map(c => ROM[toHira(c)]), r = ROM[toHira(kcur)], w = [...new Set([...all, 'a', 'i', 'u', 'e', 'o'])].filter(x => x !== r).sort(() => Math.random() - .5).slice(0, 3);
    $('ks').innerHTML = [r, ...w].sort(() => Math.random() - .5).map(x => `<button data-k="${x}">${x}</button>`).join('');
  }
  $('kq').textContent = kcur; const l = kch();
  $('kstat').textContent = `${kok} von ${kn} richtig. ${l.filter(c => P().k[c]?.[0] >= 3).length} von ${l.length} gewählten Zeichen sitzen.`;
}
$('kmode').onclick = e => { const b = e.target.closest('[data-m]'); if (b) { km = b.dataset.m; kana(1); } };
$('rows').onclick = e => { const r = e.target.closest('[data-r]')?.dataset.r; if (!r) return; if (rows.has(r)) { if (rows.size > 1) rows.delete(r); } else rows.add(r); kana(1); };
let lock = false;
$('ks').onclick = e => { const b = e.target.closest('[data-k]'); if (!b || lock) return; const r = ROM[toHira(kcur)], ok = b.dataset.k === r; lock = true; kn++; if (ok) kok++;
  P().k[kcur] = [ok ? (P().k[kcur]?.[0] || 0) + 1 : 0, Date.now()]; save(); if (!ok) b.className = 'no'; $('ks').querySelector(`[data-k="${r}"]`).className = 'ok';
  setTimeout(() => { lock = false; kana(1); }, ok ? 450 : 1500); };

// Listen
const item = (c, z) => `<div class="item"><div><p lang="ja">${esc(c.jp)}</p>${c.jp === c.kana ? '' : `<p class="soft"><span lang="ja" style="font-size:16px">${esc(c.kana)}</span></p>`}<p class="soft">${esc(romaji(c.kana))}</p><p><b>${esc(c.de)}</b></p>${c.note ? `<p class="soft note">${esc(c.note)}</p>` : ''}</div><div class="row" style="justify-content:flex-end">${spk(c)}${z ? `<button data-show="${esc(c.id)}">Zeigen</button>` : ''}</div></div>`;
$('pchips').innerHTML = PHRASES.map(([g], i) => `<a href="#saetze" data-g="${i}">${g}</a>`).join('');
$('plist').innerHTML = PHRASES.map(([g], i) => `<h3 id="g${i}" style="margin-top:26px">${g}</h3>` + CARDS.filter(c => c.group === g).map(c => item(c, 1)).join('')).join('');
$('pchips').onclick = e => { const a = e.target.closest('[data-g]'); if (a) { e.preventDefault(); $('g' + a.dataset.g).scrollIntoView(); } };
function words() {
  const q = $('q').value.trim().toLowerCase(), h = toHira(q), d = $('wdeck').value;
  const l = CARDS.filter(c => (!d || c.deck === d) && (!q || c.de.toLowerCase().includes(q) || c.jp.toLowerCase().includes(q) || toHira(c.kana.replace(/ /g, '')).includes(h) || romaji(c.kana).replace(/ /g, '').includes(q.replace(/ /g, ''))));
  $('wn').textContent = l.length ? `${l.length} Einträge` : 'Nichts gefunden. Versuch ein kürzeres Wort.'; $('wlist').innerHTML = l.map(c => item(c, 1)).join('');
}
$('q').oninput = $('wdeck').onchange = words;

// Profil
function profil() { const p = P(); $('name').value = p.name; $('lv').value = p.lv; $('neu').value = p.neu; $('rt').value = S.rt; plan(); }
const plan = () => { const n = fresh().length; $('plan').textContent = n ? `So hast du alle übrigen ${n} Karten in ${Math.ceil(n / P().neu)} Tagen einmal gesehen.` : 'Du hast alle Karten schon einmal gesehen.'; };
const set = (k, f) => e => { P()[k] = f(e.target.value); P().up = Date.now(); save(); build(); plan(); };
$('name').onchange = set('name', v => v.trim() || 'Profil'); $('lv').onchange = set('lv', Number); $('neu').onchange = set('neu', Number);
$('rt').onchange = e => { S.rt = e.target.value; save(); };
// Kürzere Codes: Kartennummern statt IDs wären nicht stabil, daher JSON
$('exp').onclick = async () => { const t = 'TABIGO1' + JSON.stringify({[S.cur]: P()}); $('code').value = t; try { await navigator.clipboard.writeText(t); toast('Code kopiert'); } catch { $('code').select(); toast('Bitte den markierten Code kopieren'); } };
const num = (a, n) => Array.isArray(a) && a.length === n && a.every(Number.isFinite);
function merge(a, b) {
  const r = Math.max(a.reset || 0, +b.reset || 0), o = (+b.up || 0) > a.up ? {name: String(b.name).slice(0, 24), lv: [1, 2, 3].includes(b.lv) ? b.lv : a.lv, neu: [5, 8, 10, 15, 20].includes(b.neu) ? b.neu : a.neu, up: +b.up} : {};
  const pick = (x, y, n) => { const m = {}; for (const s of [x, y || {}]) for (const [k, v] of Object.entries(s)) if (num(v, n) && v[n - 1] > r && !(m[k]?.[n - 1] >= v[n - 1])) m[k] = v; return m; };
  const log = {...a.log}; for (const [k, v] of Object.entries(b.log || {})) if (num(v, 2)) log[k] = log[k] ? [Math.max(log[k][0], v[0]), Math.max(log[k][1], v[1])] : v;
  return {...a, ...o, reset: r, c: pick(a.c, b.c, 4), k: pick(a.k, b.k, 2), log};
}
$('imp').onclick = () => { try { const t = $('code').value.trim(); if (!t.startsWith('TABIGO1')) throw 0; const d = JSON.parse(t.slice(7)), k = Object.keys(d).filter(i => Object.hasOwn(S.p, i) && d[i]?.c); if (!k.length) throw 0;
  for (const i of k) S.p[i] = merge(S.p[i], d[i]); S.cur = k[0]; hist = []; save(); build(); profil(); $('code').value = ''; toast('Lernstand von ' + P().name + ' zusammengeführt'); } catch { toast('Das ist kein gültiger Tabigo-Code.'); } };
let arm = 0;
$('reset').onclick = e => { if (Date.now() - arm > 5000) { arm = Date.now(); e.target.textContent = 'Wirklich löschen? Noch einmal tippen'; setTimeout(() => e.target.textContent = 'Lernstand dieses Profils löschen', 5000); return; }
  arm = 0; Object.assign(P(), {c: {}, k: {}, log: {}, reset: Date.now()}); hist = []; save(); build(); profil(); toast('Lernstand gelöscht'); };

// Navigation
const V = [['start', '山', 'Start', start], ['lernen', '学', 'Lernen', learn], ['kana', 'あ', 'Kana', kana], ['saetze', '話', 'Sätze', () => {}], ['woerter', '字', 'Wörter', words], ['profil', '人', 'Profil', profil]];
let view;
$('nav').innerHTML = V.map(([i, k, t]) => `<a href="#${i}"><b lang="ja" aria-hidden="true">${k}</b>${t}</a>`).join('');
function route() { const v = V.find(x => '#' + x[0] === location.hash) || V[0]; view = v[0]; for (const [i] of V) $('v-' + i).classList.toggle('on', i === view);
  [...$('nav').children].forEach((a, i) => V[i] === v ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')); if (view === 'lernen' && !queue.length) build(); v[3](); scrollTo(0, 0); }
addEventListener('hashchange', route); build(); route();
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => {});
navigator.storage?.persist?.().catch(() => {});
}
