'use strict';
/* ═══════════════════════ Çalışma programı uygulaması ═══════════════════════
   Aynı kod masaüstünde (Electron), Android tablette ve tarayıcıda çalışır.
   Ayarlar → "Yedeği indir" ile düzenli yedek al.                            */

/* ───── İkonlar ve küçük yardımcılar ───── */
const ICONS = {
  home: '<path d="M3 10l9-7 9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  book: '<path d="M4 4h6a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4zM20 4h-6a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h7z"/>',
  list: '<path d="M4 6h16M4 12h16M4 18h10"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1L7 17M17 7l2.1-2.1"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>',
  check: '<path d="M5 12l5 5L20 7"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  back: '<path d="M19 12H5M11 18l-6-6 6-6"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
  play: '<path d="M7 4l13 8-13 8z"/>',
  pause: '<path d="M8 4v16M16 4v16"/>',
  reset: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  alert: '<path d="M12 3l10 18H2zM12 10v5M12 18v.01"/>',
  down: '<path d="M12 3v13M6 11l6 6 6-6M4 21h16"/>',
  up: '<path d="M12 17V4M6 9l6-6 6 6M4 21h16"/>',
  refresh: '<path d="M21 12a9 9 0 0 1-15.5 6.2L3 16M3 12a9 9 0 0 1 15.5-6.2L21 8M21 3v5h-5M3 21v-5h5"/>',
  trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
  plus: '<path d="M12 5v14M5 12h14"/>'
};
const ic = (n, s = 17) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n] || ''}</svg>`;
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const $ = s => document.querySelector(s);
const sum = (a, f) => a.reduce((n, x) => n + (f ? f(x) : x), 0);
const pct = x => '%' + Math.round(x * 100);
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const num = v => Math.max(0, parseInt(v, 10) || 0);

/* ───── Tarih ───── */
const DAYN = ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'];
const DAYS = ['Paz', 'Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt'];
const MON = ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'];
const MONL = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
const D = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const ymd = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const addDays = (s, n) => { const d = D(s); d.setDate(d.getDate() + n); return ymd(d); };
const diff = (a, b) => Math.round((D(b) - D(a)) / 864e5);
const today = () => ymd(new Date());
const fmt = s => { const d = D(s); return `${d.getDate()} ${MON[d.getMonth()]}`; };
const fmtL = s => { const d = D(s); return `${d.getDate()} ${MONL[d.getMonth()]} ${d.getFullYear()}, ${DAYN[d.getDay()]}`; };
const mondayOf = s => { const d = D(s); d.setDate(d.getDate() - (d.getDay() + 6) % 7); return ymd(d); };
const W0 = mondayOf(PLAN.start);
const weekNo = s => Math.floor(diff(W0, s) / 7);
const isDate = s => /^\d{4}-\d\d-\d\d$/.test(s) && !isNaN(D(s));

/* ───── Konular ───── */
const SOS = ['tarih', 'cografya', 'felsefe', 'din'];
const ALL = [], BYID = {};
for (const c of Object.keys(TOPICS)) TOPICS[c].forEach(([name, w], i) => { const t = { id: c + ':' + name, c, name, w, i }; ALL.push(t); BYID[t.id] = t; });
const cname = c => c === 'deneme' ? 'Deneme' : (COURSES[c] ? COURSES[c].name : c);
const tname = id => BYID[id] ? BYID[id].name : String(id).split(':').slice(1).join(':');

/* ───── Durum ───── */
const KEY = 'tyt-ayt-sayisal-program-v1';
const fresh = () => ({ v: 1, status: {}, sdate: {}, logs: [], exams: [], plan: null, done: {}, timer: { start: null, acc: 0 }, goal: PLAN.dailyGoalMin, marks: {}, rev: {} });
/* Masaüstü uygulamasında veriler %APPDATA%\YKS 2027\veriler.json dosyasına, Android'de
   uygulamanın kendi klasörüne yazılır; tarayıcıda açılırsa localStorage kullanılır. */
const AND = window.AndroidBridge || null;
const DESK = window.desktop || (AND ? {
  load: () => AND.load(),
  save: text => AND.save(text),
  exportFile: (text, name) => new Promise(done => { window.androidExportDone = done; AND.exportFile(text, name); })
} : null);
function rawLoad() { try { return DESK ? DESK.load() : localStorage.getItem(KEY); } catch (e) { return null; } }
function load() {
  const raw = rawLoad();
  try { const s = JSON.parse(raw); if (s && s.v === 1) return Object.assign(fresh(), s); } catch (e) {}
  if (raw && !DESK) try { localStorage.setItem(KEY + '-bozuk', raw); } catch (e) {}   // bozuk veriyi ezmeden önce sakla
  return fresh();
}
let S = load();
/* Başarılıysa true döner; msg verilirse yalnızca kayıt gerçekten yazıldığında gösterilir. */
function save(msg) {
  let ok = false;
  try { const text = JSON.stringify(S); ok = DESK ? DESK.save(text) : (localStorage.setItem(KEY, text), true); } catch (e) {}
  if (!ok) snack('Kaydedilemedi: veri dosyasına yazılamadı.');
  else if (msg) snack(msg);
  return ok;
}
const st = id => S.status[id] || 0;
function setStatus(id, v) {
  S.status[id] = v;
  if (v >= 1 && !S.sdate[id]) S.sdate[id] = today();
  if (v === 0) { delete S.status[id]; delete S.sdate[id]; }
}
const ui = { week: null, filter: 'Tümü', examType: 'TYT', focus: null, prefillMin: '' };

/* ───── Dönemler ve haftalık şablon ───── */
const PHN = { pre: 'Başlamadan önce', konu: 'Konu dönemi', tekrar: 'Tekrar dönemi', final: 'Son hafta', tyt: 'TYT günü', ayt: 'AYT günü', post: 'Sınavlar bitti' };
function phase(s) {
  if (s === PLAN.examTYT) return 'tyt';
  if (s === PLAN.examAYT) return 'ayt';
  if (s < PLAN.start) return 'pre';
  if (s <= PLAN.topicsEnd) return 'konu';
  if (s <= PLAN.reviewEnd) return 'tekrar';
  if (s < PLAN.examTYT) return 'final';
  return 'post';
}
function dayCourses(s) {
  const wn = ((weekNo(s) % 4) + 4) % 4;
  return (PLAN.week[D(s).getDay()] || []).map(c => c === 'sosyal' ? SOS[wn] : c);
}
function denemeType(s) {
  const wn = weekNo(s);
  return wn % 2 ? 'AYT' : 'TYT';
}

/* ───── Konuları günlere dağıt ─────
   Her ders için konu dönemindeki blokları sırala, konuları ağırlıklarına
   göre bu bloklara orantılı yerleştir. keepPast: bugünden önceki plan
   ve bugün yapılmış bloklar korunur, sadece başlanmamış konular kalan
   günlere yeniden dağıtılır.                                             */
function buildPlan(from, keepPast) {
  const plan = {};
  if (keepPast && S.plan) for (const d of Object.keys(S.plan)) if (d < from) plan[d] = S.plan[d];
  const old = keepPast && S.plan && S.plan[from], kept = {};
  if (old) blockStates(from).forEach((x, i) => { if (x === 'done' || x === 'auto') kept[i] = old[i]; });
  const slots = {};
  for (let d = from < PLAN.start ? PLAN.start : from; d <= PLAN.topicsEnd; d = addDays(d, 1)) {
    const cs = dayCourses(d);
    const keep = d === from ? kept : {};
    plan[d] = cs.map((c, i) => keep[i] || { c, t: [], e: [] });
    cs.forEach((c, idx) => { if (TOPICS[c] && !keep[idx]) (slots[c] = slots[c] || []).push({ d, idx }); });
  }
  for (const c of Object.keys(slots)) {
    const list = ALL.filter(t => t.c === c && !(keepPast && st(t.id) > 0));
    const W = sum(list, t => t.w), N = slots[c].length;
    if (!W || !N) continue;
    let cum = 0;
    for (const t of list) {
      const a = cum / W * N, b = (cum + t.w) / W * N; cum += t.w;
      const k0 = Math.min(N - 1, Math.floor(a + 1e-9)), k1 = Math.min(N - 1, Math.max(k0, Math.ceil(b - 1e-9) - 1));
      for (let k = k0; k <= k1; k++) {
        const s = slots[c][k], blk = plan[s.d][s.idx];
        blk.t.push(t.id); if (k === k1) blk.e.push(t.id);
      }
    }
  }
  return plan;
}
let WHEN = null;
function when() {
  if (WHEN) return WHEN;
  WHEN = {};
  for (const d of Object.keys(S.plan || {}).sort()) S.plan[d].forEach(b => b.t.forEach(id => {
    const w = WHEN[id] || (WHEN[id] = { first: d, last: d, n: 0 }); w.last = d; w.n++;
  }));
  return WHEN;
}
function ensurePlan() { if (!S.plan) { S.plan = buildPlan(PLAN.start, false); WHEN = null; save(); } }
const canReplan = () => today() <= PLAN.topicsEnd;
function replan() {
  if (!canReplan()) return snack('Konu dönemi bitti: yeniden dağıtılacak gün kalmadı.');
  const T = today();
  S.plan = buildPlan(T < PLAN.start ? PLAN.start : T, true); WHEN = null;
  S.missAck = addDays(T, -1);   // geçmiş eksikler yeni plana taşındı, uyarı sıfırlanır
  const left = overdue().length;
  save(left ? `Yeniden dağıtıldı, ama ${left} konunun dersine gün kalmadı.` : 'Kalan konular yeniden dağıtıldı.');
}

/* ───── İstatistikler ───── */
function topicStats() {
  const m = {};
  for (const l of S.logs) {
    if (!l.t) continue;
    const x = m[l.t] || (m[l.t] = { d: 0, y: 0, b: 0, min: 0, last: '' });
    x.d += l.d; x.y += l.y; x.b += l.b; x.min += l.min; if (l.date > x.last) x.last = l.date;
  }
  return m;
}
const qn = x => x ? x.d + x.y + x.b : 0;
function weakest(c, TS) {
  return ALL.filter(t => t.c === c).map(t => {
    const x = TS[t.id], n = qn(x);
    return { id: t.id, i: t.i, score: (n >= 5 ? x.d / n : 0.5) + st(t.id) * 0.08, last: x ? x.last : '' };
  }).sort((p, q) => p.score - q.score || (p.last < q.last ? -1 : p.last > q.last ? 1 : 0) || p.i - q.i).map(o => o.id);
}
function overdue() { const T = today(), W = when(); return ALL.filter(t => W[t.id] && W[t.id].last < T && st(t.id) === 0); }

/* Blok durumu: 'done' işaretlendi · 'auto' işaretlenmedi ama kayıtlar bitirildiğini gösteriyor
   'miss' geçmiş günde yapılmadı · 'open' bugün/gelecek, henüz yapılmadı · 'na' sınav/mola
   Bir dersin o günkü kayıtları, toplam süresi kadar bloğu karşılar (en az 1 blok). */
function blockStates(s, m) {
  const T = today(), doneArr = S.done[s] || [];
  const dayLogs = S.logs.filter(l => l.date === s && (l.min || qn(l)));
  const logT = new Set(dayLogs.map(l => l.t)), pool = {}, blocks = (m || dayModel(s)).blocks;
  for (const c of new Set(dayLogs.map(l => l.c))) pool[c] = Math.max(1, Math.round(sum(dayLogs.filter(l => l.c === c), l => l.min) / PLAN.blockMin));
  blocks.forEach((b, i) => { if (doneArr[i] && pool[b.c]) pool[b.c]--; });
  return blocks.map((b, i) => {
    if (b.k === 'exam' || b.k === 'rest') return 'na';
    if (doneArr[i]) return 'done';
    if (b.k === 'konu' && b.t.length && b.t.every(id => st(id) >= 1 && !logT.has(id))) return 'auto';
    if (b.k === 'deneme' && S.exams.some(e => e.date === s)) return 'auto';
    if (b.c && pool[b.c]) { pool[b.c]--; return 'auto'; }
    return s < T ? 'miss' : 'open';
  });
}
/* Uyarı için: son "Gördüm"/yeniden dağıtımdan sonra eksik kalan geçmiş bloklar */
function missed() {
  const T = today(), out = [];
  let d = S.missAck && S.missAck >= PLAN.start ? addDays(S.missAck, 1) : PLAN.start;
  for (; d < T; d = addDays(d, 1)) {
    const m = dayModel(d), sts = blockStates(d, m);
    m.blocks.forEach((b, i) => { if (sts[i] === 'miss') out.push({ d, i, b }); });
  }
  return out;
}
/* Eksik bloklardaki ya da planı geçmiş, hiç başlanmamış konular */
function atRisk(ms) {
  const W = when(), ids = new Set(overdue().filter(t => !(S.missAck && W[t.id].last <= S.missAck)).map(t => t.id));
  ms.forEach(x => { if (x.b.k === 'konu') x.b.t.forEach(id => { if (st(id) === 0) ids.add(id); }); });
  return [...ids];
}
function missNote() {
  const ms = missed(), risk = atRisk(ms);
  if (!ms.length && !risk.length) return '';
  const byDay = {};
  ms.forEach(x => { byDay[x.d] = (byDay[x.d] || 0) + 1; });
  const days = Object.keys(byDay).sort();
  const title = ms.length
    ? `${days.length} günde ${ms.length} blok yapılmadan kaldı.`
    : `${risk.length} konunun planlanan günü geçti.`;
  const dayLinks = days.slice(-7).map(d => `<a class="chip" style="text-decoration:none" href="#gun-${d}">${DAYS[D(d).getDay()]} ${fmt(d)} · ${byDay[d]}</a>`).join('');
  return `<div class="note mt">${ic('alert', 18)}<div style="flex:1"><b>${title}</b>
    <span class="muted">${risk.length ? `${risk.length} konu hiç çalışılmamış görünüyor.${canReplan() ? ' Yeniden dağıtırsan bunlar kalan günlere yayılır; tamamlananlar yerinde kalır.' : ''}` : 'Bu günlerin konularını kayıtlardan bitirmiş görünüyorsun; sadece işaretlenmemiş bloklar var.'}
    Bir bloğu yaptıysan o güne gidip işaretle.</span>
    ${days.length ? `<div class="toolbar" style="margin:10px 0 0">${dayLinks}${days.length > 7 ? `<span class="muted" style="font-size:12px;align-self:center">+${days.length - 7} gün</span>` : ''}</div>` : ''}
    <div class="actions" style="margin-top:12px">${risk.length && canReplan() ? `<button class="btn primary sm" data-act="replan">${ic('refresh', 15)} Kalan günlere yeniden dağıt</button>` : ''}<button class="btn ghost sm" data-act="ackmiss">Gördüm, gizle</button></div></div></div>`;
}
function expectedByToday() { const T = today(), W = when(); return ALL.filter(t => W[t.id] && W[t.id].last < T).length; }
const doneCount = () => ALL.filter(t => st(t.id) >= 1).length;
function dayActive(d) { return S.logs.some(l => l.date === d && (l.min || qn(l))) || (S.done[d] || []).some(Boolean); }
function streak() {
  let d = today(), n = 0;
  if (!dayActive(d)) d = addDays(d, -1);
  while (dayActive(d)) { n++; d = addDays(d, -1); }
  return n;
}
const netOf = x => x.d - x.y / 4;
const examTotal = e => sum(Object.values(e.sec), netOf);

/* ───── Günün modeli ───── */
function dayModel(s) {
  const ph = phase(s), T = today();
  if (ph === 'tyt') return { ph, blocks: [{ k: 'exam', title: 'TYT Sınavı', sub: '120 soru, 165 dakika. Kimliğini ve sınav giriş belgeni unutma; saat ve salonu belgeden kontrol et.' }] };
  if (ph === 'ayt') return { ph, blocks: [{ k: 'exam', title: 'AYT Sayısal Sınavı', sub: '80 soru (Matematik 40, Fizik 14, Kimya 13, Biyoloji 13), 180 dakika. Saat ve salon bilgisini sınav giriş belgenden kontrol et.' }] };
  if (ph === 'pre' || ph === 'post') return { ph, blocks: [] };
  if (ph === 'final' && s === addDays(PLAN.examTYT, -1)) return { ph, blocks: [{ k: 'rest', title: 'Dinlenme günü', sub: 'Yeni konu ve deneme yok. Belgelerini hazırla, kısa bir yürüyüş yap, erken uyu.' }] };
  const cs = dayCourses(s);
  if (ph === 'konu') {
    const p = (S.plan || {})[s] || [];
    return { ph, blocks: cs.map((c, i) => c === 'deneme' ? { k: 'deneme', type: denemeType(s) } : { k: 'konu', c, t: p[i] ? p[i].t : [], e: p[i] ? p[i].e : [] }) };
  }
  const TS = topicStats(), occ = {};
  const list = ph === 'final' ? cs.filter(c => c !== 'deneme').slice(0, 2) : cs;
  const fixed = S.rev[s] || [];
  return { ph, blocks: list.map((c, i) => {
    if (c === 'deneme') return { k: 'deneme', type: denemeType(s) };
    const n = occ[c] = (occ[c] || 0) + 1;
    return { k: 'tekrar', c, light: ph === 'final', t: fixed[i] ? fixed[i] : s <= T ? weakest(c, TS).slice((n - 1) * 2, (n - 1) * 2 + 2) : [] };
  }) };
}
/* Tekrar konuları kayıtlara göre seçilir; gün içinde değişmesin diye ilk seçim saklanır. */
function fixReview(s) {
  if (S.rev[s] || s > today() || !['tekrar', 'final'].includes(phase(s))) return false;
  S.rev[s] = dayModel(s).blocks.map(b => b.k === 'tekrar' ? b.t : null);
  return true;
}
function blockInfo(s, b) {
  if (b.k === 'konu') {
    const W = when();
    const sub = b.t.length
      ? b.t.map(id => `<a href="#konular" data-goto="${esc(id)}">${esc(tname(id))}</a>${W[id] && W[id].first < s ? ' <span class="muted">(devam)</span>' : ''}`).join(' · ')
      : 'Bu dersin konuları bitti: soru çözümü ve eksik tekrarı.';
    return { title: cname(b.c), tag: COURSES[b.c].exam, sub };
  }
  if (b.k === 'tekrar') {
    const sub = b.t.length
      ? 'Zayıf konular: ' + b.t.map(id => `<a href="#konular" data-goto="${esc(id)}">${esc(tname(id))}</a>`).join(' · ') + ' — konu özeti + karışık soru.'
      : 'O gün, kayıtlarına göre en zayıf konular seçilecek.';
    return { title: (b.light ? 'Hafif tekrar · ' : 'Tekrar · ') + cname(b.c), tag: COURSES[b.c].exam, sub };
  }
  if (b.k === 'deneme') return { title: `${b.type} denemesi`, tag: 'Deneme', sub: `Süre tutarak çöz (${b.type === 'TYT' ? 165 : 180} dk). Bitince netlerini <a href="#denemeler">Denemeler</a>'e gir, yanlışlarını konu konu kaydet.`, min: b.type === 'TYT' ? 165 : 180 };
  return { title: b.title, tag: b.k === 'exam' ? 'Sınav' : 'Mola', sub: esc(b.sub), min: 0 };
}

/* ───── Grafikler ───── */
function lineChart(series, max, labels) {
  if (!labels.length) return `<div class="empty">Grafik için en az bir kayıt gerekli.</div>`;
  const Wd = 640, H = 220, P = { l: 34, r: 14, t: 12, b: 26 }, iw = Wd - P.l - P.r, ih = H - P.t - P.b, n = labels.length;
  const X = i => P.l + (n === 1 ? iw / 2 : i * iw / (n - 1)), Y = v => P.t + ih - Math.max(0, Math.min(v, max)) / max * ih;
  let g = '';
  for (let k = 0; k <= 4; k++) { const v = max * k / 4, y = Y(v); g += `<line class="grid-l" x1="${P.l}" x2="${Wd - P.r}" y1="${y}" y2="${y}"/><text x="${P.l - 6}" y="${y + 3}" text-anchor="end">${Math.round(v)}</text>`; }
  const step = Math.max(1, Math.ceil(n / 8));
  labels.forEach((l, i) => { if (i % step === 0 || i === n - 1) g += `<text x="${X(i)}" y="${H - 8}" text-anchor="middle">${esc(l)}</text>`; });
  for (const s of series) {
    const pts = s.vals.map((v, i) => v == null ? null : [X(i), Y(v), v]).filter(Boolean);
    if (!pts.length) continue;
    g += `<path class="${s.cls || 'ln'}" d="${pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ')}"/>`;
    if (!s.cls) g += pts.map(p => `<circle class="pt" cx="${p[0]}" cy="${p[1]}" r="4"><title>${p[2].toFixed(2)}</title></circle>`).join('');
  }
  return `<svg class="chart" viewBox="0 0 ${Wd} ${H}" role="img">${g}</svg>`;
}
function barChart(vals, labels, goal) {
  const Wd = 640, H = 200, P = { l: 34, r: 10, t: 10, b: 26 }, iw = Wd - P.l - P.r, ih = H - P.t - P.b;
  const max = Math.max(goal || 0, ...vals, 1) * 1.1, n = vals.length, bw = iw / n;
  const Y = v => P.t + ih - v / max * ih;
  let g = '';
  for (let k = 0; k <= 4; k++) { const v = max * k / 4, y = Y(v); g += `<line class="grid-l" x1="${P.l}" x2="${Wd - P.r}" y1="${y}" y2="${y}"/><text x="${P.l - 6}" y="${y + 3}" text-anchor="end">${Math.round(v / 60)}s</text>`; }
  vals.forEach((v, i) => {
    const x = P.l + i * bw + bw * .18, w = bw * .64;
    g += `<rect class="bt" x="${x}" y="${P.t}" width="${w}" height="${ih}" rx="5"/><rect class="br" x="${x}" y="${Y(v)}" width="${w}" height="${P.t + ih - Y(v)}" rx="5"><title>${Math.round(v / 60 * 10) / 10} saat</title></rect><text x="${x + w / 2}" y="${H - 8}" text-anchor="middle">${esc(labels[i])}</text>`;
  });
  if (goal) g += `<line class="ln2" x1="${P.l}" x2="${Wd - P.r}" y1="${Y(goal)}" y2="${Y(goal)}"/>`;
  return `<svg class="chart" viewBox="0 0 ${Wd} ${H}" role="img">${g}</svg>`;
}

/* ───── Parçalar ───── */
function topicOpts(c, sel) {
  return `<option value="">Genel / karışık</option>` + ALL.filter(t => t.c === c).map(t => `<option value="${esc(t.id)}"${t.id === sel ? ' selected' : ''}>${esc(t.name)}</option>`).join('');
}
function logForm(date, defC, defT) {
  const opts = Object.keys(COURSES).map(c => `<option value="${c}"${c === defC ? ' selected' : ''}>${esc(cname(c))}</option>`).join('');
  return `<form class="form" id="logf">
    <div class="fr"><label>Tarih<input type="date" name="date" value="${date}" required></label><label>Ders<select name="c" id="lf-c">${opts}</select></label></div>
    <label>Konu<select name="t" id="lf-t">${topicOpts(defC, defT)}</select></label>
    <div class="fr">
      <label>Süre (dk)<input type="number" name="min" id="lf-min" min="0" max="900" inputmode="numeric" value="${esc(ui.prefillMin)}"></label>
      <label>Doğru<input type="number" name="d" min="0" max="999" inputmode="numeric"></label>
      <label>Yanlış<input type="number" name="y" min="0" max="999" inputmode="numeric"></label>
      <label>Boş<input type="number" name="b" min="0" max="999" inputmode="numeric"></label>
    </div>
    <label>Not<input name="note" maxlength="200" placeholder="Zorlandığın yer, kaynak, sayfa…"></label>
    <div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap"><button class="btn primary sm" type="submit">${ic('plus', 15)} Kaydet</button><span class="hint">Süre ya da soru sayısından biri yeterli.</span></div>
  </form>`;
}
function logRows(list, withDate) {
  if (!list.length) return `<div class="empty">Henüz kayıt yok.</div>`;
  return `<div class="feed">${list.map(l => {
    const n = qn(l);
    return `<div class="row"><span class="tile">${esc(cname(l.c).slice(0, 2))}</span><span class="t"><b>${esc(l.t ? tname(l.t) : cname(l.c) + ' (genel)')}</b><br><span class="muted" style="font-size:12px">${withDate ? fmt(l.date) + ' · ' : ''}${l.min ? l.min + ' dk' : ''}${l.min && n ? ' · ' : ''}${n ? `${l.d}D ${l.y}Y ${l.b}B · ${pct(l.d / n)}` : ''}${l.note ? ' · ' + esc(l.note) : ''}</span></span><button class="del" data-dellog="${l.id}" aria-label="Kaydı sil">${ic('trash', 15)}</button></div>`;
  }).join('')}</div>`;
}
function hbars(rows) {
  if (!rows.length) return `<div class="empty">Veri yok.</div>`;
  return `<div class="hbars">${rows.map(r => `<div class="hbar"><span>${esc(r.label)}</span><div class="bar"><i style="width:${Math.max(0, Math.min(1, r.v)) * 100}%"></i></div><span class="num">${esc(r.text)}</span></div>`).join('')}</div>`;
}

/* ───── Sayfalar ───── */
function viewDay(s, isToday) {
  const m = dayModel(s), T = today();
  const doneArr = S.done[s] || [];
  const sts = blockStates(s, m);
  const nDone = sts.filter(x => x === 'done' || x === 'auto').length;
  const dayLogs = S.logs.filter(l => l.date === s).sort((a, b) => b.ts - a.ts);
  const dayMin = sum(dayLogs, l => l.min);
  const next = m.blocks.find((b, i) => !doneArr[i] && b.c) || m.blocks.find(b => b.c);
  const defC = next ? next.c : 'turkce', defT = next && next.t ? next.t[0] : '';
  const dT = diff(T, PLAN.examTYT), dA = diff(T, PLAN.examAYT);
  let head;
  if (isToday) {
    const big = dT > 0 ? `Sınava <span class="hl">${dT} gün</span>` : dT === 0 ? `Bugün <span class="hl">TYT</span>` : dA === 0 ? `Bugün <span class="hl">AYT</span>` : `Sınavlar <span class="hl">bitti</span>`;
    head = `<p class="eyebrow"><span class="dot"></span>${fmtL(s)} · ${PHN[m.ph]}</p>
      <h1 class="hero">${big}</h1>
      <div class="countdown">
        <div><b>${Math.max(0, dT)}</b><span>gün · TYT</span></div>
        <div><b>${Math.max(0, dA)}</b><span>gün · AYT</span></div>
        <div><b>${Math.max(0, Math.ceil(dT / 7))}</b><span>hafta</span></div>
        <div><b>${Math.round(doneCount() / ALL.length * 100)}%</b><span>konu çalışıldı</span></div>
      </div>`;
    head += missNote();
  } else {
    head = `<a class="back" href="#program">${ic('back', 15)} Program</a>
      <p class="eyebrow" style="margin-top:14px"><span class="dot"></span>${PHN[m.ph]}</p>
      <h1 class="page">${fmtL(s)}</h1>
      <div class="actions"><a class="btn ghost sm" href="#gun-${addDays(s, -1)}">${ic('back', 15)} Önceki gün</a><a class="btn ghost sm" href="#bugun">Bugün</a><a class="btn ghost sm" href="#gun-${addDays(s, 1)}">Sonraki gün ${ic('arrow', 15)}</a></div>`;
  }
  const blocks = m.blocks.length ? `<div class="blocks">${m.blocks.map((b, i) => {
    const inf = blockInfo(s, b), done = !!doneArr[i], bs = sts[i];
    if (bs === 'miss') inf.title += ' · eksik kaldı';
    if (bs === 'auto') inf.title += ' · kayıtlara göre yapıldı';
    return `<div class="block${done ? ' done' : ''}"${bs === 'miss' ? ' style="border-style:dashed;border-color:var(--active-b)"' : ''}><button class="check" data-check="${s}|${i}" aria-pressed="${done}" aria-label="${esc(inf.title)}: ${done ? 'tamamlandı, geri al' : 'tamamlandı olarak işaretle'}">${done ? ic('check', 16) : ''}</button><div><div class="bt">${esc(inf.title)} <span class="subj">${esc(inf.tag)}</span></div><div class="bs">${inf.sub}</div></div><span class="muted mono" style="font-size:12px;padding-top:3px">${inf.min === 0 ? '' : (inf.min || PLAN.blockMin) + ' dk'}</span></div>`;
  }).join('')}</div>` : `<div class="empty">${m.ph === 'pre' ? 'Program ' + fmt(PLAN.start) + ' tarihinde başlıyor.' : 'Bu gün için plan yok.'}</div>`;
  return `${head}
    <div class="sechead"><h2 class="sec">Günün programı</h2><span class="muted mono" style="font-size:12px">${nDone}/${m.blocks.length} blok · ${dayMin} / ${S.goal} dk</span></div>
    <div class="bar" style="margin-bottom:16px"><i style="width:${Math.min(100, dayMin / S.goal * 100)}%"></i></div>
    ${blocks}
    <div class="grid g2 mt">
      <div class="panel"><h3>${ic('plus', 15)} Çalışma kaydı</h3>${logForm(s, defC, defT)}</div>
      <div class="panel"><h3>${ic('list', 15)} ${isToday ? 'Bugünün' : 'Günün'} kayıtları<span class="r">${dayLogs.length} kayıt</span></h3>${logRows(dayLogs, false)}</div>
    </div>`;
}

function viewProgram() {
  const ws = ui.week || mondayOf(today()), T = today();
  const days = Array.from({ length: 7 }, (_, i) => addDays(ws, i));
  const total = diff(PLAN.start, PLAN.examAYT);
  const pos = d => Math.max(0, Math.min(100, diff(PLAN.start, d) / total * 100));
  const seg = (a, b, label, op) => `<div title="${label}" style="position:absolute;top:0;bottom:0;left:${pos(a)}%;width:${pos(b) - pos(a)}%;background:var(--gold);opacity:${op}"></div>`;
  const timeline = `<div class="panel mt"><h3>Dönemler<span class="r">${fmt(PLAN.start)} → ${fmt(PLAN.examAYT)}</span></h3>
    <div style="position:relative;height:12px;border-radius:99px;background:var(--line);overflow:hidden">${seg(PLAN.start, PLAN.topicsEnd, 'Konu', .9)}${seg(PLAN.topicsEnd, PLAN.reviewEnd, 'Tekrar', .5)}${seg(PLAN.reviewEnd, PLAN.examAYT, 'Son hafta', .22)}
    <div style="position:absolute;top:-2px;bottom:-2px;width:3px;border-radius:2px;background:var(--text);left:calc(${pos(T)}% - 1px)" title="Bugün"></div></div>
    <div class="legend"><span><i></i>Konu dönemi · ${fmt(PLAN.start)} – ${fmt(PLAN.topicsEnd)}</span><span><i style="opacity:.5"></i>Tekrar + yoğun deneme · ${fmt(addDays(PLAN.topicsEnd, 1))} – ${fmt(PLAN.reviewEnd)}</span><span><i style="opacity:.25"></i>Son hafta · ${fmt(addDays(PLAN.reviewEnd, 1))} – ${fmt(PLAN.examAYT)}</span></div></div>`;
  const cards = days.map(d => {
    const m = dayModel(d), sts = blockStates(d, m), dd = D(d);
    const items = m.blocks.map((b, i) => {
      const ok = sts[i] === 'done' || sts[i] === 'auto' ? ' ok' : sts[i] === 'miss' ? ' miss' : '';
      if (b.k === 'konu') return `<div class="it${ok}"><b>${esc(cname(b.c))}</b>${b.t.length ? b.t.map(id => esc(tname(id))).join(', ') : 'Soru çözümü'}</div>`;
      if (b.k === 'tekrar') return `<div class="it${ok}"><b>${b.light ? 'Hafif tekrar' : 'Tekrar'}</b>${esc(cname(b.c))}</div>`;
      if (b.k === 'deneme') return `<div class="it${ok}"><b>Deneme</b>${b.type} denemesi</div>`;
      return `<div class="it ${b.k === 'exam' ? 'exam' : ''}${ok}"><b>${b.k === 'exam' ? 'Sınav' : 'Mola'}</b>${esc(b.title)}</div>`;
    }).join('');
    return `<a class="day${d === T ? ' today' : ''}${d < T ? ' past' : ''}" href="#gun-${d}"><div class="dh"><span>${DAYS[dd.getDay()]}</span><b>${dd.getDate()} ${MON[dd.getMonth()]}</b></div>${items || '<span class="muted" style="font-size:12px">Plan yok</span>'}</a>`;
  }).join('');
  const tmpl = [1, 2, 3, 4, 5, 6, 0].map(wd => `<div><span>${DAYN[wd]}</span><b style="text-align:right;font-weight:500">${PLAN.week[wd].map(c => c === 'sosyal' ? 'Sosyal (sırayla)' : cname(c)).join(' · ')}</b></div>`).join('');
  return `<p class="eyebrow"><span class="dot"></span>haftalık plan</p>
    <h1 class="page">Program</h1>
    <p class="lead">Tüm TYT ve AYT Sayısal konuları ${fmt(PLAN.topicsEnd)}'e kadar haftalık şablona göre dağıtıldı. Sonrası tekrar ve deneme dönemi. Bir güne tıklayıp detayını aç.</p>
    ${timeline}
    <div class="sechead"><div class="actions" style="margin:0"><button class="btn ghost sm" data-week="-1">${ic('back', 15)}</button><button class="btn ghost sm" data-week="0">Bu hafta</button><button class="btn ghost sm" data-week="1">${ic('arrow', 15)}</button></div><span class="muted mono" style="font-size:13px">${fmt(days[0])} – ${fmt(days[6])} ${D(days[6]).getFullYear()} · ${PHN[phase(days[6])]}</span></div>
    <div class="week">${cards}</div>
    <div class="panel mt"><h3>Haftalık şablon<span class="r">${PLAN.blockMin} dk / blok</span></h3><div class="stats">${tmpl}</div></div>`;
}

function viewTopics() {
  const TS = topicStats(), W = when(), T = today();
  const courses = Object.keys(TOPICS).filter(c => ui.filter === 'Tümü' || c === ui.filter);
  const cnt = v => ALL.filter(t => st(t.id) === v).length;
  const STN = ['Yok', 'Çalışıldı', 'Tekrar', 'Tamam'];
  const groups = courses.map(c => {
    const list = ALL.filter(t => t.c === c), dn = list.filter(t => st(t.id) >= 1).length;
    return `<div class="course-h"><h2>${esc(cname(c))}</h2><span class="subj">${COURSES[c].exam}</span><div class="bar thin"><i style="width:${dn / list.length * 100}%"></i></div><span>${dn}/${list.length}</span></div>
    <div>${list.map(t => {
      const w = W[t.id], x = TS[t.id], n = qn(x), late = w && w.last < T && st(t.id) === 0;
      return `<div class="trow" data-tid="${esc(t.id)}"><div class="tn">${esc(t.name)}<small>${w ? `Plan: ${fmt(w.first)}${w.first !== w.last ? ' – ' + fmt(w.last) : ''}` : 'Planda yok'}${late ? ' · <b>gecikti</b>' : ''}</small></div>
        <span class="acc">${n ? `${pct(x.d / n)} · ${n} soru` : '—'}</span>
        <span class="acc when">${x ? 'Son: ' + fmt(x.last) + ' · ' + x.min + ' dk' : ''}</span>
        <div class="seg" role="group" aria-label="${esc(t.name)} durumu">${STN.map((s, v) => `<button data-st="${esc(t.id)}" data-v="${v}" aria-pressed="${st(t.id) === v}">${s}</button>`).join('')}</div></div>`;
    }).join('')}</div>`;
  }).join('');
  return `<p class="eyebrow"><span class="dot"></span>${ALL.length} konu</p>
    <h1 class="page">Konular</h1>
    <p class="lead">Her konunun planlanan tarihi, çözdüğün soru ve başarı oranı. Durumu buradan güncelle: Çalışıldı → Tekrar → Tamam.</p>
    <div class="grid g4 mt">
      <div class="stat"><span>Başlanmadı</span><b>${cnt(0)}</b></div>
      <div class="stat"><span>Çalışıldı</span><b>${cnt(1)}</b></div>
      <div class="stat"><span>Tekrar edildi</span><b>${cnt(2)}</b></div>
      <div class="stat"><span>Tamam</span><b>${cnt(3)}</b></div>
    </div>
    <div class="toolbar" role="group" aria-label="Derse göre filtrele">${['Tümü', ...Object.keys(TOPICS)].map(k => `<button class="chip" data-filter="${k}" aria-pressed="${ui.filter === k}">${esc(k === 'Tümü' ? k : cname(k))}</button>`).join('')}</div>
    ${groups}`;
}

function viewLogs() {
  const logs = [...S.logs].sort((a, b) => b.date.localeCompare(a.date) || b.ts - a.ts);
  const totMin = sum(logs, l => l.min), totQ = sum(logs, qn), totD = sum(logs, l => l.d);
  const rows = logs.slice(0, 300).map(l => { const n = qn(l); return `<tr><td class="mono">${fmt(l.date)}</td><td>${esc(cname(l.c))}</td><td>${esc(l.t ? tname(l.t) : 'Genel')}</td><td class="num">${l.min || '–'}</td><td class="num">${n ? `${l.d}/${l.y}/${l.b}` : '–'}</td><td class="num">${n ? pct(l.d / n) : '–'}</td><td class="muted">${esc(l.note || '')}</td><td><button class="del" data-dellog="${l.id}" aria-label="Kaydı sil">${ic('trash', 15)}</button></td></tr>`; }).join('');
  return `<p class="eyebrow"><span class="dot"></span>günlük</p>
    <h1 class="page">Çalışma kayıtları</h1>
    <p class="lead">Her oturumdan sonra süreyi ve çözdüğün soruları gir. Analizler bu kayıtlardan hesaplanır.</p>
    <div class="grid g4 mt">
      <div class="stat"><span>Toplam süre</span><b>${Math.round(totMin / 6) / 10} sa</b></div>
      <div class="stat"><span>Toplam soru</span><b>${totQ}</b></div>
      <div class="stat"><span>Genel başarı</span><b>${totQ ? pct(totD / totQ) : '—'}</b></div>
      <div class="stat"><span>Seri</span><b>${streak()} gün</b></div>
    </div>
    <div class="panel mt"><h3>${ic('plus', 15)} Yeni kayıt</h3>${logForm(today(), 'turkce', '')}</div>
    <div class="panel mt"><h3>Tüm kayıtlar<span class="r">${logs.length}</span></h3>${logs.length ? `<div class="tblwrap"><table class="tbl"><thead><tr><th>Tarih</th><th>Ders</th><th>Konu</th><th class="num">Dk</th><th class="num">D/Y/B</th><th class="num">Başarı</th><th>Not</th><th></th></tr></thead><tbody>${rows}</tbody></table></div>` : '<div class="empty">Henüz kayıt yok.</div>'}</div>`;
}

function viewExams() {
  const type = ui.examType, secs = SECTIONS[type];
  const list = S.exams.filter(e => e.type === type).sort((a, b) => a.date.localeCompare(b.date) || a.ts - b.ts);
  const maxQ = sum(secs, s => s.q);
  const chart = lineChart([{ vals: list.map(examTotal) }], maxQ, list.map(e => fmt(e.date)));
  const last3 = list.slice(-3);
  const avg = k => last3.length ? sum(last3, e => netOf(e.sec[k])) / last3.length : null;
  const secRows = secs.map(s => { const a = avg(s.key); return { label: s.name, v: a == null ? 0 : a / s.q, text: a == null ? '—' : a.toFixed(1) + '/' + s.q }; });
  const rows = [...list].reverse().map(e => `<tr><td class="mono">${fmt(e.date)}</td><td>${esc(e.name || '—')}</td>${secs.map(s => `<td class="num">${netOf(e.sec[s.key]).toFixed(2)}</td>`).join('')}<td class="num"><b>${examTotal(e).toFixed(2)}</b></td><td><button class="del" data-delexam="${e.id}" aria-label="Denemeyi sil">${ic('trash', 15)}</button></td></tr>`).join('');
  const best = list.length ? Math.max(...list.map(examTotal)) : null;
  return `<p class="eyebrow"><span class="dot"></span>deneme takibi</p>
    <h1 class="page">Denemeler</h1>
    <p class="lead">Cumartesi denemelerinin netleri. Net = doğru − yanlış ÷ 4.</p>
    <div class="tabs" role="tablist" aria-label="Sınav türü">${['TYT', 'AYT'].map(t => `<button role="tab" aria-selected="${type === t}" data-etype="${t}">${t}</button>`).join('')}</div>
    <div class="grid g3">
      <div class="stat"><span>Deneme sayısı</span><b>${list.length}</b></div>
      <div class="stat"><span>Son net</span><b>${list.length ? examTotal(list[list.length - 1]).toFixed(2) : '—'}</b><small>/ ${maxQ}</small></div>
      <div class="stat"><span>En iyi net</span><b>${best == null ? '—' : best.toFixed(2)}</b></div>
    </div>
    <div class="grid g2 mt">
      <div class="panel"><h3>${type} toplam net</h3>${chart}</div>
      <div class="panel"><h3>Bölüm ortalaması<span class="r">son ${last3.length} deneme</span></h3>${hbars(secRows)}</div>
    </div>
    <div class="panel mt"><h3>${ic('plus', 15)} ${type} denemesi ekle</h3>
      <form class="form" id="examf">
        <div class="fr"><label>Tarih<input type="date" name="date" value="${today()}" required></label><label>Yayın / ad<input name="name" maxlength="80" placeholder="Örn. Türkiye geneli 3"></label></div>
        ${secs.map(s => `<div class="fr"><label>${s.name} doğru<input type="number" name="${s.key}_d" min="0" max="${s.q}" required inputmode="numeric"></label><label>${s.name} yanlış<input type="number" name="${s.key}_y" min="0" max="${s.q}" required inputmode="numeric"></label><label>${s.name} net (${s.q} soru)<input readonly tabindex="-1" data-net="${s.key}" value="–"></label></div>`).join('')}
        <div style="display:flex;gap:14px;align-items:center;flex-wrap:wrap"><button class="btn primary sm" type="submit">Denemeyi kaydet</button><span class="hint">Toplam net: <b id="ex-total">–</b></span></div>
      </form></div>
    <div class="panel mt"><h3>Geçmiş</h3>${list.length ? `<div class="tblwrap"><table class="tbl"><thead><tr><th>Tarih</th><th>Ad</th>${secs.map(s => `<th class="num">${s.name}</th>`).join('')}<th class="num">Toplam</th><th></th></tr></thead><tbody>${rows}</tbody></table></div>` : '<div class="empty">Henüz deneme yok.</div>'}</div>`;
}

function viewAnalysis() {
  const T = today(), TS = topicStats();
  const totMin = sum(S.logs, l => l.min), totQ = sum(S.logs, qn), totD = sum(S.logs, l => l.d);
  const done = doneCount(), exp = expectedByToday(), gap = done - exp;
  const recent = Object.values(S.sdate).filter(d => diff(d, T) < 14).length / 2;
  const remain = ALL.length - done;
  const firstS = Object.values(S.sdate).sort()[0];
  const enough = firstS && diff(firstS, T) >= 7;   // tahmin için en az 1 haftalık veri
  const projDate = recent > 0 && enough ? addDays(T, Math.ceil(remain / recent * 7)) : null;
  // haftalık süre (son 12 hafta)
  const wk = Array.from({ length: 12 }, (_, i) => addDays(mondayOf(T), -7 * (11 - i)));
  const wMin = wk.map(w => sum(S.logs.filter(l => l.date >= w && l.date < addDays(w, 7)), l => l.min));
  // ders bazında
  const byC = Object.keys(COURSES).map(c => { const ls = S.logs.filter(l => l.c === c); return { c, d: sum(ls, l => l.d), n: sum(ls, qn), min: sum(ls, l => l.min) }; });
  const accRows = byC.filter(x => x.n).sort((a, b) => a.d / a.n - b.d / b.n).map(x => ({ label: cname(x.c), v: x.d / x.n, text: pct(x.d / x.n) }));
  const maxMin = Math.max(1, ...byC.map(x => x.min));
  const minRows = byC.filter(x => x.min).sort((a, b) => b.min - a.min).map(x => ({ label: cname(x.c), v: x.min / maxMin, text: Math.round(x.min / 6) / 10 + ' sa' }));
  const weak = Object.entries(TS).filter(([, x]) => qn(x) >= 10).sort((a, b) => a[1].d / qn(a[1]) - b[1].d / qn(b[1])).slice(0, 5);
  const od = overdue();
  const tyt = S.exams.filter(e => e.type === 'TYT').sort((a, b) => a.date.localeCompare(b.date));
  const ayt = S.exams.filter(e => e.type === 'AYT').sort((a, b) => a.date.localeCompare(b.date));
  const trend = l => l.length >= 2 ? examTotal(l[l.length - 1]) - examTotal(l[l.length - 2]) : null;
  const tr = v => v == null ? '' : `<small>${v >= 0 ? '▲' : '▼'} ${Math.abs(v).toFixed(2)} önceki denemeye göre</small>`;
  return `<p class="eyebrow"><span class="dot"></span>analiz</p>
    <h1 class="page">Analiz</h1>
    <p class="lead">Plana göre neredesin, nerede zayıfsın, zamanın nereye gidiyor.</p>
    <div class="grid g4 mt">
      <div class="stat"><span>Toplam süre</span><b>${Math.round(totMin / 6) / 10} sa</b><small>${S.logs.length} kayıt</small></div>
      <div class="stat"><span>Genel başarı</span><b>${totQ ? pct(totD / totQ) : '—'}</b><small>${totQ} soru</small></div>
      <div class="stat"><span>Son TYT neti</span><b>${tyt.length ? examTotal(tyt[tyt.length - 1]).toFixed(1) : '—'}</b>${tr(trend(tyt))}</div>
      <div class="stat"><span>Son AYT neti</span><b>${ayt.length ? examTotal(ayt[ayt.length - 1]).toFixed(1) : '—'}</b>${tr(trend(ayt))}</div>
    </div>
    <div class="grid g2 mt">
      <div class="panel"><h3>Plan temposu<span class="r">${done}/${ALL.length} konu</span></h3>
        <div class="bar"><i style="width:${done / ALL.length * 100}%"></i></div>
        <div class="stats mt-s">
          <div><span>Bugüne kadar bitmesi gereken</span><b>${exp} konu</b></div>
          <div><span>Durum</span><b>${gap === 0 ? 'Tam planda' : gap > 0 ? `${gap} konu öndesin` : `${-gap} konu geridesin`}</b></div>
          <div><span>Son 14 gün hızı</span><b>${recent ? recent.toFixed(1) + ' konu / hafta' : '—'}</b></div>
          <div><span>Bu hızla konular biter</span><b>${remain === 0 ? 'Bitti' : projDate ? fmt(projDate) + ' ' + D(projDate).getFullYear() + (projDate > PLAN.topicsEnd ? ' (geç)' : '') : '—'}</b></div>
          <div><span>Hedef bitiş</span><b>${fmt(PLAN.topicsEnd)} ${D(PLAN.topicsEnd).getFullYear()}</b></div>
        </div></div>
      <div class="panel"><h3>Haftalık çalışma süresi<span class="r">hedef ${Math.round(S.goal * 7 / 60)} sa</span></h3>${barChart(wMin, wk.map(fmt), S.goal * 7)}<div class="legend"><span><i></i>çalışılan</span><span><i class="d"></i>haftalık hedef</span></div></div>
    </div>
    <div class="grid g2 mt">
      <div class="panel"><h3>Ders bazında başarı<span class="r">en zayıf üstte</span></h3>${hbars(accRows)}</div>
      <div class="panel"><h3>Süre dağılımı</h3>${hbars(minRows)}</div>
    </div>
    <div class="grid g2 mt">
      <div class="panel"><h3>En zayıf 5 konu<span class="r">en az 10 soru</span></h3>${weak.length ? `<div class="feed">${weak.map(([id, x]) => `<a class="row" href="#konular" data-goto="${esc(id)}"><span class="tile">${esc(cname(id.split(':')[0]).slice(0, 2))}</span><span class="t"><b>${esc(tname(id))}</b></span><span class="meta">${pct(x.d / qn(x))} · ${qn(x)} soru</span></a>`).join('')}</div>` : '<div class="empty">Konu bazında soru kaydı girdikçe burada görünecek.</div>'}</div>
      <div class="panel"><h3>Geciken konular<span class="r">${od.length}</span></h3>${od.length ? `<div class="feed">${od.slice(0, 5).map(t => `<a class="row" href="#konular" data-goto="${esc(t.id)}"><span class="tile">${esc(cname(t.c).slice(0, 2))}</span><span class="t"><b>${esc(t.name)}</b></span><span class="meta">plan: ${fmt(when()[t.id].last)}</span></a>`).join('')}</div>${od.length > 5 ? `<p class="muted" style="font-size:13px">+${od.length - 5} konu daha</p>` : ''}${canReplan() ? `<div class="actions"><button class="btn primary sm" data-act="replan">${ic('refresh', 15)} Kalan günlere yeniden dağıt</button></div>` : ''}` : '<div class="empty">Geciken konu yok.</div>'}</div>
    </div>`;
}

function viewSettings() {
  const used = Math.round(JSON.stringify(S).length / 1024);
  return `<p class="eyebrow"><span class="dot"></span>ayarlar</p>
    <h1 class="page">Ayarlar</h1>
    <p class="lead">${DESK ? `Veriler ${AND ? 'bu tablette' : 'bilgisayarında bir dosyada'} saklanıyor (${used} KB). Uygulama her gün açılışta otomatik yedek alır (son 30 gün).` : `Veriler sadece bu tarayıcıda saklanıyor (${used} KB): haftada bir yedek indir.`}</p>
    ${DESK && DESK.openFolder ? `<div class="actions"><button class="btn ghost sm" data-act="folder">${ic('book', 15)} Veri klasörünü aç</button></div>` : ''}
    <div class="grid g2 mt">
      <div class="panel"><h3>Hedef</h3><form class="form" id="setf"><label>Günlük çalışma hedefi (dakika)<input type="number" name="goal" min="30" max="900" value="${S.goal}" required></label><button class="btn primary sm" type="submit" style="justify-self:start">Kaydet</button></form></div>
      <div class="panel"><h3>Yedek</h3><p class="muted" style="font-size:14px;margin:0 0 14px">Tüm kayıtlar, konular, denemeler ve plan tek bir JSON dosyasında.</p><div class="actions" style="margin:0"><button class="btn primary sm" data-act="export">${ic('down', 15)} Yedeği indir</button><button class="btn ghost sm" data-act="import">${ic('up', 15)} Yedekten yükle</button></div></div>
      <div class="panel"><h3>Planı yeniden dağıt</h3><p class="muted" style="font-size:14px;margin:0 0 14px">Başlanmamış konuları bugünden ${fmt(PLAN.topicsEnd)}'e kadar kalan günlere yeniden yayar. Geçmiş günler ve tamamlanan konular değişmez.${DESK ? '' : ` <span class="mono">konular.js</span>'yi düzenlediysen de bunu kullan.`}</p><button class="btn ghost sm" data-act="replan"${canReplan() ? '' : ' disabled'}>${ic('refresh', 15)} Yeniden dağıt</button></div>
      <div class="panel"><h3>Sıfırla</h3><p class="muted" style="font-size:14px;margin:0 0 14px">Bütün kayıtları, denemeleri ve konu durumlarını siler. Geri alınamaz; önce yedek indir.</p><button class="btn ghost sm" data-act="reset">${ic('trash', 15)} Her şeyi sil</button></div>
    </div>`;
}

function viewNotFound() { return `<p class="eyebrow"><span class="dot"></span>404</p><h1 class="page">Sayfa bulunamadı</h1><div class="actions"><a class="btn primary" href="#bugun">Bugüne dön</a></div>`; }

/* ───── Sağ ray ───── */
const mmss = s => `${String(Math.floor(s / 3600)).padStart(2, '0')}:${String(Math.floor(s / 60) % 60).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
const timerSec = () => S.timer.acc + (S.timer.start ? Math.floor((Date.now() - S.timer.start) / 1000) : 0);
function renderRail() {
  const T = today(), ws = mondayOf(T);
  const wl = S.logs.filter(l => l.date >= ws && l.date <= T);
  let bt = 0, bd = 0;
  for (let d = ws; d <= T; d = addDays(d, 1)) { const sts = blockStates(d).filter(x => x !== 'na'); bt += sts.length; bd += sts.filter(x => x === 'done' || x === 'auto').length; }
  const m = dayModel(T), doneArr = S.done[T] || [];
  const ni = m.blocks.findIndex((b, i) => !doneArr[i]);
  const nb = ni >= 0 ? m.blocks[ni] : null, inf = nb ? blockInfo(T, nb) : null;
  const run = !!S.timer.start;
  $('#rail').innerHTML = `
  <div class="card glass">
    <div class="who"><span class="tile xl">TYT</span><div><b>${fmt(PLAN.examTYT)} ${D(PLAN.examTYT).getFullYear()}</b><small>AYT: ${fmt(PLAN.examAYT)}</small></div><span class="badge">${Math.max(0, diff(T, PLAN.examTYT))} gün</span></div>
    <div class="stats">
      <div><span>Bu hafta süre</span><b>${Math.round(sum(wl, l => l.min) / 6) / 10} sa</b></div>
      <div><span>Bu hafta soru</span><b>${sum(wl, qn)}</b></div>
      <div><span>Bu hafta blok</span><b>${bd}/${bt}</b></div>
      <div><span>Seri</span><b>${streak()} gün</b></div>
    </div>
  </div>
  <div class="card glass">
    <div class="who"><span class="tile lg">${ic('clock', 16)}</span><div><b>Kronometre</b><small>${run ? 'Çalışıyor' : S.timer.acc ? 'Duraklatıldı' : 'Hazır'}</small></div></div>
    <div id="tm" class="mono" style="font-size:38px;font-weight:500;letter-spacing:-1px;text-align:center;font-variant-numeric:tabular-nums" aria-live="off">${mmss(timerSec())}</div>
    <div class="grid2">
      <button class="btn primary sm" data-act="${run ? 'tm-pause' : 'tm-start'}">${ic(run ? 'pause' : 'play', 14)} ${run ? 'Duraklat' : 'Başlat'}</button>
      <button class="btn ghost sm" data-act="tm-save" ${timerSec() < 60 ? 'disabled' : ''}>Kayda aktar</button>
    </div>
    ${timerSec() ? `<button class="btn ghost sm" data-act="tm-reset">${ic('reset', 14)} Sıfırla</button>` : ''}
  </div>
  ${inf ? `<div class="feat">
    <span class="kicker">Sıradaki blok</span>
    <div style="display:flex;flex-direction:column;gap:8px">
      <h3>${esc(inf.title)}</h3>
      <p>${inf.sub.replace(/<[^>]+>/g, '')}</p>
      <button class="btn" data-check="${T}|${ni}" style="margin-top:8px">${ic('check', 15)} Bitirdim</button>
    </div>
  </div>` : m.blocks.length ? `<div class="feat"><span class="kicker">Bugün</span><div><h3>Günün tüm blokları bitti.</h3><p>Kayıtlarını girdiysen yarına hazırsın.</p></div></div>` : ''}`;
}
setInterval(() => { const el = $('#tm'); if (el && S.timer.start) el.textContent = mmss(timerSec()); }, 1000);

/* ───── Kabuk ───── */
const PAGES = [
  { path: 'bugun', label: 'Bugün', icon: 'home' },
  { path: 'program', label: 'Program', icon: 'cal' },
  { path: 'konular', label: 'Konular', icon: 'book' },
  { path: 'kayit', label: 'Kayıtlar', icon: 'list' },
  { path: 'denemeler', label: 'Denemeler', icon: 'target' },
  { path: 'analiz', label: 'Analiz', icon: 'chart' },
  { path: 'ayarlar', label: 'Ayarlar', icon: 'gear' }
];
function renderChrome() {
  $('[data-brand]').innerHTML = `<span class="tile lg">YKS</span>`;
  $('#nav-items').innerHTML = PAGES.map(p => `<a href="#${p.path}" data-path="${p.path}" title="${esc(p.label)}"><span class="i">${ic(p.icon, 22)}</span><span class="l">${esc(p.label)}</span></a>`).join('');
  document.querySelectorAll('[data-ic]').forEach(el => el.outerHTML = ic(el.dataset.ic, 16));
  syncThemeBtn();
}
function renderStatus() {
  const d = doneCount();
  $('#status').innerHTML = `<div class="bar thin"><i style="width:${d / ALL.length * 100}%"></i></div><span>${d}/${ALL.length} konu</span>`;
}
function syncThemeBtn() {
  const dark = document.documentElement.dataset.theme === 'dark', b = $('#theme-btn');
  b.innerHTML = ic(dark ? 'sun' : 'moon', 17);
  b.setAttribute('aria-label', dark ? 'Açık temaya geç' : 'Koyu temaya geç');
  document.querySelector('meta[name="theme-color"]').content = dark ? '#120c02' : '#fefae0';
  if (AND) AND.setDark(dark);
}

/* ───── Yönlendirme ───── */
let curPath = 'bugun';
function route(keep) {
  if (fixReview(today())) save();
  const path = decodeURIComponent(location.hash.replace(/^#/, '')) || 'bugun';
  curPath = path;
  const main = $('#main'), sc = main.scrollTop;
  let html, title, crumb, rail = false, top = path;
  if (path === 'bugun') { html = viewDay(today(), true); title = 'Bugün'; rail = true; }
  else if (path.startsWith('gun-') && isDate(path.slice(4))) {
    const d = path.slice(4); html = viewDay(d, d === today()); title = fmt(d); rail = true; top = 'program';
    crumb = `<a href="#program" style="text-decoration:none">Program</a> <span>/</span> <b>${fmtL(d)}</b>`;
  }
  else if (path === 'program') { html = viewProgram(); title = 'Program'; }
  else if (path === 'konular') { html = viewTopics(); title = 'Konular'; }
  else if (path === 'kayit') { html = viewLogs(); title = 'Kayıtlar'; }
  else if (path === 'denemeler') { html = viewExams(); title = 'Denemeler'; }
  else if (path === 'analiz') { html = viewAnalysis(); title = 'Analiz'; }
  else if (path === 'ayarlar') { html = viewSettings(); title = 'Ayarlar'; }
  else { html = viewNotFound(); title = 'Bulunamadı'; }
  main.innerHTML = `<div class="${keep ? '' : 'view'}">${html}</div>`;
  main.scrollTop = keep ? sc : 0;
  if (!keep) window.scrollTo(0, 0);        // dar ekranda sayfanın kendisi kayar
  $('#crumb').innerHTML = `<span>yks-2027-sayisal</span><span>/</span>${crumb || `<b>${esc(title)}</b>`}`;
  document.title = `${title} — YKS 2027 Sayısal`;
  document.querySelectorAll('#nav-main a').forEach(a => a.dataset.path === top ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  $('#rail').hidden = !rail;
  if (rail) renderRail();
  renderStatus();
  moveNav(top);
  if (ui.focus) {
    const el = document.querySelector(`[data-tid="${CSS.escape(ui.focus)}"]`);
    ui.focus = null;
    if (el) { el.scrollIntoView({ block: 'center' }); el.style.background = 'var(--active-bg)'; el.style.borderRadius = '10px'; setTimeout(() => { el.style.background = ''; }, 1800); }
  }
}
const rerender = () => route(true);
let firstRoute = true;
window.addEventListener('hashchange', () => { route(); if (!firstRoute) $('#main').focus({ preventScroll: true }); });

/* ───── Olaylar ───── */
let snT;
function snack(m) {
  let el = $('#snack');
  if (!el) { el = document.createElement('div'); el.id = 'snack'; el.className = 'snack'; el.setAttribute('role', 'status'); document.body.appendChild(el); }
  el.textContent = m; clearTimeout(snT); snT = setTimeout(() => el.remove(), 2600);
}
function toggleBlock(s, i) {
  fixReview(s);
  const arr = S.done[s] || (S.done[s] = []), key = s + '|' + i;
  arr[i] = !arr[i];
  if (arr[i]) {
    const b = dayModel(s).blocks[i], v = b && b.k === 'tekrar' ? 2 : 1, was = {};
    const ids = !b ? [] : b.k === 'konu' ? b.e : b.k === 'tekrar' ? b.t : [];
    ids.forEach(id => { if (st(id) < v) { was[id] = st(id); setStatus(id, v); } });
    S.marks[key] = { v, was };             // geri alınırsa konular eski durumuna dönsün
  } else if (S.marks[key]) {
    const { v, was } = S.marks[key];
    for (const id of Object.keys(was)) if (st(id) === v) setStatus(id, was[id] || (S.logs.some(l => l.t === id) ? 1 : 0));
    delete S.marks[key];
  }
  save(); rerender();
}
function download(name, text) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([text], { type: 'application/json' }));
  a.download = name; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
document.addEventListener('click', e => {
  const t = e.target.closest('[data-check],[data-goto],[data-filter],[data-week],[data-etype],[data-dellog],[data-delexam],[data-st],[data-act]');
  if (!t) return;
  const ds = t.dataset;
  if (ds.check) { const [s, i] = ds.check.split('|'); toggleBlock(s, +i); return; }
  if (ds.goto) { const id = ds.goto; ui.filter = id.split(':')[0]; ui.focus = id; if (location.hash === '#konular') { e.preventDefault(); route(); } return; }
  if (ds.filter) { ui.filter = ds.filter; rerender(); return; }
  if (ds.week) { ui.week = ds.week === '0' ? null : addDays(ui.week || mondayOf(today()), 7 * +ds.week); rerender(); return; }
  if (ds.etype) { ui.examType = ds.etype; rerender(); return; }
  if (ds.dellog) { if (confirm('Bu kayıt silinsin mi?')) { S.logs = S.logs.filter(l => l.id !== ds.dellog); save(); rerender(); } return; }
  if (ds.delexam) { if (confirm('Bu deneme silinsin mi?')) { S.exams = S.exams.filter(x => x.id !== ds.delexam); save(); rerender(); } return; }
  if (ds.st) { setStatus(ds.st, +ds.v); if (canReplan()) { const T = today(); S.plan = buildPlan(T < PLAN.start ? PLAN.start : T, true); WHEN = null; } save(); rerender(); return; }
  const a = ds.act;
  if (a === 'ackmiss') { S.missAck = addDays(today(), -1); save(); rerender(); }
  if (a === 'replan') { replan(); rerender(); }
  if (a === 'export') {
    const name = `yks-yedek-${today()}.json`, text = JSON.stringify(S, null, 1);
    if (DESK) DESK.exportFile(text, name).then(ok => { if (ok) snack('Yedek kaydedildi.'); }).catch(() => snack('Yedek kaydedilemedi: dosyaya yazılamadı.'));
    else download(name, text);
  }
  if (a === 'folder' && DESK && DESK.openFolder) DESK.openFolder();
  if (a === 'import') $('#importfile').click();
  if (a === 'reset') { if (confirm('Bütün kayıtlar, denemeler ve konu durumları silinecek. Geri alınamaz. Devam edilsin mi?')) { const g = S.goal; S = fresh(); S.goal = g; WHEN = null; S.plan = buildPlan(PLAN.start, false); save('Her şey sıfırlandı.'); rerender(); } }
  if (a === 'tm-start') { S.timer.start = Date.now(); save(); renderRail(); }
  if (a === 'tm-pause') { S.timer.acc = timerSec(); S.timer.start = null; save(); renderRail(); }
  if (a === 'tm-reset') { S.timer = { start: null, acc: 0 }; save(); renderRail(); }
  if (a === 'tm-save') {
    ui.prefillMin = String(Math.round(timerSec() / 60));
    S.timer = { start: null, acc: 0 }; save();
    if (location.hash === '' || location.hash === '#bugun' || location.hash.startsWith('#gun-')) rerender(); else location.hash = '#bugun';
    setTimeout(() => { const f = $('#lf-min'); if (f) { f.scrollIntoView({ block: 'center' }); f.focus(); } }, 50);
    snack('Süre forma aktarıldı: ders ve soruları ekleyip kaydet.');
  }
});
document.addEventListener('change', e => {
  if (e.target.id === 'lf-c') $('#lf-t').innerHTML = topicOpts(e.target.value, '');
});
document.addEventListener('input', e => {
  const f = e.target.form;
  if (!f || f.id !== 'examf') return;
  let tot = 0, ok = true;
  for (const s of SECTIONS[ui.examType]) {
    const d = f.elements[s.key + '_d'].value, y = f.elements[s.key + '_y'].value, out = f.querySelector(`[data-net="${s.key}"]`);
    if (d === '' && y === '') { out.value = '–'; ok = false; continue; }
    const n = num(d) - num(y) / 4; tot += n; out.value = (num(d) + num(y) > s.q ? '⚠ ' : '') + n.toFixed(2);
  }
  $('#ex-total').textContent = ok ? tot.toFixed(2) : tot ? tot.toFixed(2) + ' (eksik)' : '–';
});
document.addEventListener('submit', e => {
  const f = e.target, fd = new FormData(f);
  if (f.id === 'logf') {
    e.preventDefault();
    const l = { id: uid(), ts: Date.now(), date: fd.get('date'), c: fd.get('c'), t: fd.get('t') || '', min: num(fd.get('min')), d: num(fd.get('d')), y: num(fd.get('y')), b: num(fd.get('b')), note: String(fd.get('note') || '').trim() };
    if (!isDate(l.date)) return snack('Geçerli bir tarih seç.');
    if (!l.min && !qn(l)) return snack('Süre ya da soru sayısı gir.');
    S.logs.push(l);
    if (l.t && st(l.t) < 1) { setStatus(l.t, 1); if (canReplan()) { const T = today(); S.plan = buildPlan(T < PLAN.start ? PLAN.start : T, true); WHEN = null; } }
    ui.prefillMin = '';
    save('Kayıt eklendi.'); rerender();
  }
  if (f.id === 'examf') {
    e.preventDefault();
    const sec = {};
    for (const s of SECTIONS[ui.examType]) {
      const d = num(fd.get(s.key + '_d')), y = num(fd.get(s.key + '_y'));
      if (d + y > s.q) return snack(`${s.name}: doğru + yanlış ${s.q}'i geçemez.`);
      sec[s.key] = { d, y };
    }
    S.exams.push({ id: uid(), ts: Date.now(), date: fd.get('date'), type: ui.examType, name: String(fd.get('name') || '').trim(), sec });
    save('Deneme kaydedildi.'); rerender();
  }
  if (f.id === 'setf') { e.preventDefault(); S.goal = Math.min(900, Math.max(30, num(fd.get('goal')))); save('Hedef güncellendi.'); rerender(); }
});
$('#importfile').addEventListener('change', async e => {
  const file = e.target.files[0]; e.target.value = '';
  if (!file) return;
  try {
    const data = JSON.parse(await file.text());
    if (!data || data.v !== 1 || !Array.isArray(data.logs) || !data.status || typeof data.status !== 'object') throw new Error('biçim');
    if (!confirm(`Yedek yüklenecek (${data.logs.length} kayıt, ${(data.exams || []).length} deneme). Şu anki veriler bununla değiştirilecek. Devam edilsin mi?`)) return;
    S = Object.assign(fresh(), data); WHEN = null; if (!S.plan) S.plan = buildPlan(PLAN.start, false); save('Yedek yüklendi.'); rerender();
  } catch (err) { snack('Dosya okunamadı: geçerli bir yedek değil.'); }
});

/* Tema */
$('#theme-btn').addEventListener('click', () => {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = next;
  try { localStorage.setItem('studio-theme', next); } catch (e) {}
  syncThemeBtn();
});

/* ───── Alt menü hareketi ─────
   Yuvarlak yaylı hareketle yeni sekmeye gider; hızlandıkça oyuk sığlaşır ve
   yuvarlak zıplar. Oyuğa yaklaşan simgeler yukarı kayıp yuvarlağa karışır. */
const NAV = { x: 0, v: 0, to: 0, raf: 0, last: 0, path: null, w: 0, items: [] };
const calm = matchMedia('(prefers-reduced-motion: reduce)');
function navMeasure() {
  NAV.w = $('#nav-main').clientWidth;
  NAV.items = [...document.querySelectorAll('#nav-items a')].map(a => ({ a, i: a.firstElementChild, x: a.offsetLeft + a.offsetWidth / 2 }));
}
function navDraw() {
  const { x: c, w: W, items } = NAV, H = 64, first = items.length ? items[0].x : 80;
  const f = Math.min(1, (first - 8) / 48);             // çok dar ekranda oyuk küçülür
  const k = 1 - Math.min(.7, Math.abs(NAV.v) / 2600);  // 1: durgun, küçüldükçe hızlı
  const r = Math.max(8, Math.min(H / 2, first - 48 * f)), X = n => (c + n * f).toFixed(2), Y = n => (n * k).toFixed(2);
  $('#nav-path').setAttribute('d', `M${r} 0H${X(-48)}C${X(-38)} 0 ${X(-34.2)} ${Y(3)} ${X(-32)} ${Y(12)}A${32.98 * f} ${33 * k} 0 0 0 ${X(32)} ${Y(12)}C${X(34.2)} ${Y(3)} ${X(38)} 0 ${X(48)} 0H${W - r}A${r} ${H / 2} 0 0 1 ${W - r} ${H}H${r}A${r} ${H / 2} 0 0 1 ${r} 0Z`);
  const s = (1 - k) * .16;
  $('#nav-ball').style.transform = `translate(${c.toFixed(2)}px,${(3 - (1 - k) * 34).toFixed(2)}px) scale(${((1 + s) * f).toFixed(3)},${((1 - s) * f).toFixed(3)})`;
  for (const o of items) {
    const near = Math.max(0, 1 - Math.abs(o.x - c) / 46);
    o.i.style.transform = near ? `translateY(${(-22 * near).toFixed(1)}px) scale(${(1 - near * .4).toFixed(2)})` : '';
    o.i.style.opacity = near ? Math.max(0, 1 - near * 1.5).toFixed(2) : '';
  }
}
function navStep(t) {
  let dt = Math.min(.05, (t - NAV.last) / 1000 || .016); NAV.last = t;
  for (; dt > 0; dt -= .004) { const h = Math.min(dt, .004); NAV.v += ((NAV.to - NAV.x) * 190 - NAV.v * 20) * h; NAV.x += NAV.v * h; }
  if (Math.abs(NAV.to - NAV.x) < .2 && Math.abs(NAV.v) < 4) { NAV.x = NAV.to; NAV.v = 0; NAV.raf = 0; navDraw(); return; }
  navDraw(); NAV.raf = requestAnimationFrame(navStep);
}
function navSnap() {
  navMeasure();
  const o = NAV.items.find(o => o.a.dataset.path === NAV.path); if (!o) return;
  cancelAnimationFrame(NAV.raf); NAV.raf = 0; NAV.x = NAV.to = o.x; NAV.v = 0; navDraw();
}
function moveNav(path) {
  const page = PAGES.find(p => p.path === path);
  if (!page || path === NAV.path) return;
  const first = NAV.path === null, ball = $('#nav-ball');
  NAV.path = path;
  ball.querySelectorAll('svg').forEach(el => { if (el.classList.contains('out')) el.remove(); else { el.classList.add('out'); setTimeout(() => el.remove(), 180); } });
  ball.insertAdjacentHTML('beforeend', ic(page.icon, 23));
  if (first || calm.matches) return navSnap();
  NAV.to = NAV.items.find(o => o.a.dataset.path === path).x;
  if (!NAV.raf) { NAV.last = performance.now(); NAV.raf = requestAnimationFrame(navStep); }
}
new ResizeObserver(navSnap).observe($('#nav-main'));

/* Dokunmatikte klavye açılınca alt menü çekilir */
const coarse = matchMedia('(pointer: coarse)');
const typesText = el => !!el && el.matches && el.matches('input:not([type=date]):not([type=file]):not([readonly]), textarea');
/* Klavye geri tuşuyla kapanınca alan seçili kalır; bu yüzden odağa değil ekran yüksekliğine de bakılır */
const kb = { w: innerWidth, full: innerHeight };
function syncTyping() {
  if (innerWidth !== kb.w) { kb.w = innerWidth; kb.full = innerHeight; }
  kb.full = Math.max(kb.full, innerHeight);
  document.documentElement.classList.toggle('typing', coarse.matches && typesText(document.activeElement) && innerHeight < kb.full - 120);
}
window.addEventListener('resize', syncTyping);
document.addEventListener('focusin', e => {
  document.documentElement.classList.toggle('typing', coarse.matches && typesText(e.target));
  setTimeout(syncTyping, 800);             // klavye hiç açılmadıysa menü geri gelsin
});
document.addEventListener('focusout', () => document.documentElement.classList.remove('typing'));

/* Android geri tuşu: açık aramayı kapattıysa true döner */
window.appBack = () => {
  if (!pal.hidden) { closePalette(); return true; }
  return false;
};

/* Arama paleti */
const pal = $('#palette'), pin = $('#pinput'), plist = $('#plist');
let pItems = [], pSel = 0, lastFocus = null;
function searchIndex() {
  return [
    ...PAGES.map(p => ({ label: p.label, hint: 'Sayfa', icon: p.icon, go: '#' + p.path })),
    ...Object.keys(TOPICS).map(c => ({ label: cname(c), hint: 'Ders · ' + COURSES[c].exam, icon: 'book', go: '#konular', filter: c })),
    ...ALL.map(t => ({ label: t.name, hint: cname(t.c), icon: 'list', go: '#konular', topic: t.id }))
  ];
}
const norm = s => s.toLocaleLowerCase('tr-TR').normalize('NFD').replace(/[̀-ͯ]/g, '');
function renderPalette() {
  const q = norm(pin.value.trim());
  pItems = searchIndex().filter(i => !q || norm(i.label + ' ' + i.hint).includes(q)).slice(0, 12);
  pSel = Math.min(pSel, Math.max(pItems.length - 1, 0));
  plist.innerHTML = pItems.length
    ? pItems.map((i, n) => `<li role="option" id="opt-${n}" aria-selected="${n === pSel}" data-i="${n}">${ic(i.icon, 16)}<span>${esc(i.label)}</span><small>${esc(i.hint)}</small></li>`).join('')
    : `<li class="none">Sonuç yok</li>`;
  pin.setAttribute('aria-activedescendant', pItems.length ? 'opt-' + pSel : '');
  const sel = plist.querySelector('[aria-selected="true"]'); if (sel) sel.scrollIntoView({ block: 'nearest' });
}
function openPalette() { lastFocus = document.activeElement; pal.hidden = false; pin.value = ''; pSel = 0; renderPalette(); pin.focus(); }
function closePalette() { pal.hidden = true; if (lastFocus) lastFocus.focus(); }
function choose(i) {
  const it = pItems[i]; if (!it) return;
  closePalette();
  if (it.filter) ui.filter = it.filter;
  if (it.topic) { ui.filter = it.topic.split(':')[0]; ui.focus = it.topic; }
  if (location.hash === it.go) route(); else location.hash = it.go;
}
$('#search-btn').addEventListener('click', openPalette);
pin.addEventListener('input', () => { pSel = 0; renderPalette(); });
pin.addEventListener('keydown', e => {
  if (e.key === 'ArrowDown') { e.preventDefault(); pSel = (pSel + 1) % Math.max(pItems.length, 1); renderPalette(); }
  if (e.key === 'ArrowUp') { e.preventDefault(); pSel = (pSel - 1 + pItems.length) % Math.max(pItems.length, 1); renderPalette(); }
  if (e.key === 'Enter') { e.preventDefault(); choose(pSel); }
});
plist.addEventListener('click', e => { const li = e.target.closest('[data-i]'); if (li) choose(+li.dataset.i); });
pal.addEventListener('click', e => { if (e.target === pal) closePalette(); });
document.addEventListener('keydown', e => {
  const ae = document.activeElement;
  const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(ae.tagName) || ae.isContentEditable;
  if (e.key === 'Escape') { if (!pal.hidden) closePalette(); }
  if (pal.hidden && !typing && (e.key === '/' || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k'))) { e.preventDefault(); openPalette(); }
});

/* Gün değişince (sayfa açık kalırsa) yenile */
let lastDay = today();
setInterval(() => { if (today() !== lastDay) { lastDay = today(); if (curPath === 'bugun') rerender(); } }, 60000);

/* Başlat */
if (AND) document.documentElement.classList.add('android');
ensurePlan();
renderChrome();
route();
firstRoute = false;
