(() => {
'use strict';
/* ===== Config ===== */
const CUR = 'EGP', BRAND = 'Banque Misr', LOGO = window.LOGO || 'assets/logo.png';
const NAV = [['index.html#home', 'Home', 'home'], ['overview.html', 'Executive Overview', 'grid'], ['customers.html', 'Customers', 'users'], ['accounts.html', 'Accounts & Branches', 'wallet'], ['loans.html', 'Loans & Risk', 'shield'], ['transactions.html', 'Transactions', 'swap']];
const IC = {
  home: 'M3 10.5 12 3l9 7.5V21H3z M9 21v-6h6v6', grid: 'M3 3h8v8H3z M13 3h8v8h-8z M3 13h8v8H3z M13 13h8v8h-8z',
  users: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2 M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M22 21v-2a4 4 0 0 0-3-3.9 M16 3.1a4 4 0 0 1 0 7.8',
  wallet: 'M3 7h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z M3 7l12-4v4 M17 14h2', shield: 'M12 2 4 5v6c0 5 3.4 9.3 8 11 4.6-1.7 8-6 8-11V5z M9 15l6-6',
  swap: 'M7 4v16 M3 8l4-4 4 4 M17 20V4 M13 16l4 4 4-4', pct: 'M19 5 5 19 M7 8.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z M17 18.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z',
  bank: 'M3 10l9-6 9 6 M5 10v8 M9 10v8 M15 10v8 M19 10v8 M3 21h18', coins: 'M12 6c-4 0-7-1-7-2s3-2 7-2 7 1 7 2-3 2-7 2z M5 4v6c0 1 3 2 7 2s7-1 7-2V4 M5 10v6c0 1 3 2 7 2s7-1 7-2v-6',
  trend: 'M3 17l6-6 4 4 8-8 M15 7h6v6', star: 'M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z', alert: 'M12 3 2 20h20z M12 10v4 M12 17h.01',
  sun: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z M12 2v2 M12 20v2 M4.9 4.9l1.4 1.4 M17.7 17.7l1.4 1.4 M2 12h2 M20 12h2 M4.9 19.1l1.4-1.4 M17.7 6.3l1.4-1.4',
  moon: 'M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z', menu: 'M3 6h18 M3 12h18 M3 18h18', x: 'M6 6l12 12 M18 6 6 18', cal: 'M4 6h16v14H4z M4 10h16 M8 3v4 M16 3v4', pin: 'M12 21s7-6 7-12a7 7 0 1 0-14 0c0 6 7 12 7 12z M12 11.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z'
};
const ico = k => `<svg class="i" viewBox="0 0 24 24"><path d="${IC[k]}"/></svg>`;
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const D = window.DATA, J = window.JOINT;

/* ===== Dimensions ===== */
const CITY = ['Alexandria', 'Assiut', 'Cairo', 'Giza', 'Mansoura', 'Tanta'];
const CL = ['Alexandria', 'Assiut', 'Cairo', 'Giza', 'Dakahlia (Mansoura)', 'Gharbia (Tanta)'];
const GN = ['Al Iskandariyah', 'Asyut', 'Al Qahirah', 'Al Jizah', 'Ad Daqahliyah', 'Al Gharbiyah'];
const MN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const DN = { seg: ['Mass', 'Retail', 'VIP'], age: ['Early Career', 'Established', 'Mid Career', 'Seniors', 'Young Adults'], inc: ['High', 'Low', 'Middle', 'Upper-Middle'], ltype: ['Car', 'Mortgage', 'Personal'], lstat: ['Active', 'Closed', 'Defaulted'], atype: ['Current', 'Fixed', 'Savings'], band: ['High', 'Low', 'Medium', 'Very High'], chan: ['ATM', 'Branch', 'Online'], ttype: ['Deposit', 'Payment', 'Transfer', 'Withdrawal'], city: CL, month: MN };
const OR = { seg: [1, 0, 2], age: [4, 0, 2, 1, 3], inc: [1, 2, 3, 0], ltype: [0, 1, 2], lstat: [0, 1, 2], atype: [0, 1, 2], band: [1, 2, 0, 3], chan: [0, 1, 2], ttype: [0, 1, 2, 3], city: [0, 1, 2, 3, 4, 5], month: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11] };
const DL = { seg: 'Segment', age: 'Age group', inc: 'Income band', ltype: 'Loan type', lstat: 'Loan status', atype: 'Account type', band: 'Balance band', chan: 'Channel', ttype: 'Transaction type', city: 'Governorate', month: 'Month', br: 'Branch' };

/* ===== Data tables (row-level aggregates) ===== */
const P = (s, f) => s.split(';').map(r => { const a = r.split(','); return f(a[0], a.slice(1).map(Number)) });
const BR = D.branch.map(b => ({ id: +b[0].split('_')[1], name: b[0].replace('_', ' '), city: CITY.indexOf(b[1]), emp: b[2] })), brById = {}; BR.forEach(b => brById[b.id] = b);
const T = {
  cust: P(J.cust, (k, v) => ({ city: +k[0], seg: +k[1], age: +k[2], inc: +k[3], n: v[0], s: v[1] })),
  loan: P(J.loan, (k, v) => ({ city: +k[0], seg: +k[1], ltype: +k[2], lstat: +k[3], n: v[0], a: v[1] })),
  acct: P(J.acct, (k, v) => { const br = +k.slice(0, 2); return { br, city: brById[br].city, atype: +k[2], band: +k[3], n: v[0], b: v[1], r: v[2] } }),
  txn: P(J.txn, (k, v) => ({ city: +k[0], chan: +k[1], ttype: +k[2], month: parseInt(k[3], 36) - 1, n: v[0], a: v[1] * 1000 }))
};
const S = (r, k) => r.reduce((a, x) => a + x[k], 0), dv = (a, b) => b ? a / b : 0;
{ const f = D.kpi.txnAmount / S(T.txn, 'a'); T.txn.forEach(r => r.a *= f) }   // txn amounts were stored in thousands: rescale to the exact total
const A = {
  cust: { n: r => S(r, 'n'), avg: r => dv(S(r, 's'), S(r, 'n')) },
  loan: { n: r => S(r, 'n'), a: r => S(r, 'a'), avg: r => dv(S(r, 'a'), S(r, 'n')), dr: r => 100 * dv(S(r.filter(x => x.lstat === 2), 'n'), S(r, 'n')), da: r => S(r.filter(x => x.lstat === 2), 'a'), dn: r => S(r.filter(x => x.lstat === 2), 'n') },
  acct: { b: r => S(r, 'b'), n: r => S(r, 'n'), avg: r => dv(S(r, 'b'), S(r, 'n')), rate: r => dv(S(r, 'r'), S(r, 'n')), bpe: r => r.length ? S(r, 'b') / brById[r[0].br].emp : 0 },
  txn: { n: r => S(r, 'n'), a: r => S(r, 'a'), avg: r => dv(S(r, 'a'), S(r, 'n')) }
};

/* ===== Formatting ===== */
const n = (v, d = 0) => v.toLocaleString('en-US', { maximumFractionDigits: d });
const c = v => { const a = Math.abs(v); return a >= 1e9 ? (v / 1e9).toFixed(2) + 'B' : a >= 1e6 ? (v / 1e6).toFixed(1) + 'M' : a >= 1e3 ? (v / 1e3).toFixed(1) + 'K' : n(v) };
const pc = v => v.toFixed(2) + '%', pc1 = v => v.toFixed(1) + '%', pre = CUR ? CUR + ' ' : '';
const M_ = ['Amount', 'a', c], N_ = ['Count', 'n', n];

/* ===== State: slicer (persistent) + cross-filter selection ===== */
let slicer = -1; try { slicer = +(localStorage.getItem('city') ?? -1) } catch (e) {}
if (!(slicer >= 0 && slicer < 6)) slicer = -1;
let sel = null;                                 // {src, dim, vals:Set}
const pass = (r, withSel) => (slicer < 0 || r.city === slicer) && (!withSel || !sel || !(sel.dim in r) || sel.vals.has(r[sel.dim]));
const R = t => T[t].filter(r => pass(r, true)), RA = t => T[t];
const brSel = () => BR.filter(b => (slicer < 0 || b.city === slicer) && (!sel || (sel.dim === 'city' ? sel.vals.has(b.city) : sel.dim === 'br' ? sel.vals.has(b.id) : true)));
const root = document.documentElement, SP = [], KP = [];
const cssv = k => getComputedStyle(root).getPropertyValue(k).trim();
const PAL = () => [1, 2, 3, 4, 5].map(i => cssv('--c' + i));

/* ===== Theme ===== */
function setTheme(t, animate) {
  if (animate) { root.classList.add('tx'); setTimeout(() => root.classList.remove('tx'), 450); }
  root.dataset.theme = t; try { localStorage.setItem('theme', t) } catch (e) {}
  $('#tt').innerHTML = ico(t === 'dark' ? 'sun' : 'moon');
  if (animate) SP.forEach(sp => { if (sp.chart) { sp.chart.destroy(); mk(sp); upd(sp) } });
}

/* ===== Charts ===== */
const nameOf = (sp, code) => sp.dim === 'br' ? brById[code].name : DN[sp.dim][code];
function cats(sp) {
  if (sp.dim !== 'br') return OR[sp.dim];
  const m = {}; T.acct.filter(r => pass(r, false)).forEach(r => m[r.br] = (m[r.br] || 0) + r.b);
  return Object.keys(m).map(Number).sort((a, b) => m[b] - m[a]).slice(0, sp.top || 7);
}
function series(sp, key) {
  const cs = cats(sp), ag = A[sp.table][key], isSrc = sel && sel.src === sp.id;
  const rows = withSel => T[sp.table].filter(r => pass(r, withSel));
  const tr = rows(false), fr = isSrc ? tr : rows(true);
  const by = (rs, ck) => { const m = {}; rs.forEach(r => (m[r[sp.dim]] ||= []).push(r)); return cs.map(x => ag(m[x] || [])) };
  return { cs, tot: by(tr), flt: isSrc ? by(tr) : by(fr), isSrc };
}
function mk(sp) {
  sp.cur = sp.cur || { cs: [], tot: [], flt: [], fmt: n, isSrc: false };
  const cv = $('canvas', sp.el), pie = sp.type === 'donut', mut = cssv('--mut'), grid = cssv('--bd'), h = sp.type === 'barh';
  sp.chart = new Chart(cv, {
    type: pie ? 'doughnut' : sp.type === 'line' ? 'line' : 'bar',
    data: { labels: [], datasets: pie ? [{ data: [] }] : [{ label: 'Total', data: [], order: 2, grouped: false }, { label: 'Value', data: [], order: 1, grouped: false }] },
    options: {
      indexAxis: h ? 'y' : 'x', responsive: true, maintainAspectRatio: false, cutout: pie ? '66%' : undefined, animation: { duration: 650, easing: 'easeOutQuart' },
      interaction: { mode: pie ? 'nearest' : 'index', intersect: false },
      plugins: {
        legend: { display: pie, position: 'right', labels: { color: mut, usePointStyle: true, boxWidth: 8, padding: 10, font: { size: 11 } } },
        tooltip: { filter: i => pie || i.datasetIndex === 1, backgroundColor: cssv('--bg2'), titleColor: cssv('--tx'), bodyColor: cssv('--tx'), borderColor: cssv('--ac'), borderWidth: 1, padding: 10, cornerRadius: 10,
          callbacks: { label: x => { const q = sp.cur, i = x.dataIndex, v = q.flt[i], t = q.tot[i], f = q.fmt; let s = ' ' + f(v);
            if (pie) s += ` (${(100 * dv(v, q.flt.reduce((a, b) => a + b, 0))).toFixed(1)}%)`; else if (sel && !q.isSrc && sp.additive) s += ` of ${f(t)}`; return s } } }
      },
      scales: pie ? {} : {
        x: { grid: { display: h, color: grid }, ticks: { color: mut, font: { size: 11 }, ...(h ? { callback: v => sp.cur.fmt(v) } : {}) }, border: { display: false } },
        y: { grid: { display: !h, color: grid }, beginAtZero: true, ticks: { color: mut, font: { size: 11 }, ...(h ? {} : { callback: v => sp.cur.fmt(v) }) }, border: { display: false } }
      }
    }
  });
  cv.onclick = e => { const els = sp.chart.getElementsAtEventForMode(e, 'nearest', { intersect: true }, true); if (els.length) pick(sp.id, sp.cur.cs[els[0].index], e.ctrlKey || e.shiftKey || e.metaKey); else if (sel) { sel = null; refresh() } };
  cv.onmousemove = e => { cv.style.cursor = sp.chart.getElementsAtEventForMode(e, 'nearest', { intersect: true }, true).length ? 'pointer' : 'default' };
}
function upd(sp) {
  const [, key, fmt] = sp.modes[sp.mode], q = series(sp, key), pal = PAL(), ch = sp.chart, pie = sp.type === 'donut', card = cssv('--card');
  sp.cur = { ...q, fmt }; sp.additive = key !== 'avg' && key !== 'dr' && key !== 'rate' && key !== 'bpe';
  const hl = i => !q.isSrc || sel.vals.has(q.cs[i]);
  ch.data.labels = q.cs.map(x => nameOf(sp, x));
  if (pie) { const d = ch.data.datasets[0]; d.data = q.isSrc ? q.tot : q.flt; d.backgroundColor = q.cs.map((x, i) => pal[i % 5] + (hl(i) ? '' : '4d')); d.borderColor = card; d.borderWidth = 3 }
  else {
    const [t, f] = ch.data.datasets, line = sp.type === 'line', has = sel && !q.isSrc;
    t.data = has ? q.tot : q.cs.map(() => null); f.data = q.flt;
    t.backgroundColor = pal[0] + '38'; t.borderColor = pal[0] + '70'; t.borderRadius = 7; t.borderDash = [5, 4]; t.borderWidth = line ? 2 : 0; t.pointRadius = 0; t.tension = .38; t.fill = false;
    f.borderRadius = 7; f.tension = .38; f.borderWidth = line ? 2.5 : 0; f.fill = line; f.pointRadius = line ? 3 : 0; f.pointHoverRadius = 6; f.borderColor = pal[0];
    f.backgroundColor = line ? pal[0] + '2e' : q.cs.map((x, i) => pal[0] + (hl(i) ? '' : '4d'));
  }
  ch.update();
}
function pick(id, code, multi) {
  const sp = id === 'map' ? { dim: 'city' } : id === 'tbl' ? { dim: 'br' } : SP.find(s => s.id === id);
  if (sel && sel.src === id) { if (multi) { sel.vals.has(code) ? sel.vals.delete(code) : sel.vals.add(code); if (!sel.vals.size) sel = null } else sel = sel.vals.size === 1 && sel.vals.has(code) ? null : { src: id, dim: sp.dim, vals: new Set([code]) } }
  else sel = { src: id, dim: sp.dim, vals: new Set([code]) };
  refresh();
}

/* ===== Cards ===== */
function chartCard(sp, i) {
  const m = sp.modes && sp.modes.length > 1 ? `<div class="seg">${sp.modes.map((x, j) => `<button data-m="${j}" class="${j ? '' : 'on'}">${x[0]}</button>`).join('')}</div>` : '';
  return `<section class="card reveal c${sp.s}${sp.r2 ? ' r2' : ''}" id="k${i}"><header><h3>${sp.t}</h3>${m}</header>${sp.html ? sp.html() : '<div class="cv"><canvas></canvas></div>'}</section>`;
}
function ring(p) { const r = 19, L = 2 * Math.PI * r; return `<svg viewBox="0 0 48 48" class="ring"><circle cx="24" cy="24" r="${r}" class="rb"/><circle cx="24" cy="24" r="${r}" class="rf" stroke-dasharray="${L * p} ${L}" transform="rotate(-90 24 24)"/><text x="24" y="28" text-anchor="middle">${Math.round(p * 100)}%</text></svg>` }
function kpiHTML(k, i) { return `<div class="kpi reveal" id="p${i}"><div class="kic">${ico(k.ic)}</div><div class="kb"><span class="kl">${k.l}</span><b class="kv">0</b><small class="ks"></small></div><div class="kr"></div><i class="kbar"></i></div>` }
function updK(k, i) {
  const o = k.fn(), el = $('#p' + i), v = $('.kv', el), t0 = performance.now(), from = el._v || 0; el._v = o.v;
  const step = t => { const p = Math.min(1, (t - t0) / 700), e = 1 - Math.pow(1 - p, 3); v.textContent = (k.pre ? pre : '') + o.f(from + (o.v - from) * e); if (p < 1) requestAnimationFrame(step) }; requestAnimationFrame(step);
  $('.ks', el).textContent = o.sub;
  if (o.sh !== undefined) { const p = Math.max(0, Math.min(1, o.sh)); $('.kr', el).innerHTML = `<span class="chip" title="Share of total">${Math.round(p * 100)}%</span>`; el.style.setProperty('--sh', p) }
  else { const d = o.v - o.all, up = d > 0, same = Math.abs(d) < 1e-9; el.style.setProperty('--sh', 0); $('.kr', el).innerHTML = `<span class="chip ${same ? '' : (up === !!k.bad ? 'bad' : 'good')}" title="Difference vs. overall">${same ? 'All' : (up ? '▲' : '▼') + Math.abs(d).toFixed(1)}</span>` }
}
const kp = (ic, l, t, key, f, sub, o = {}) => ({ ic, l, pre: o.pre, bad: o.bad, fn: () => { const v = A[t][key](R(t)), all = A[t][key](RA(t)); return { v, all, f, sub: sub(R(t), v), sh: o.ratio ? undefined : dv(v, all) } } });

/* ===== Map ===== */
function mapSpec() {
  return { id: 'map', t: 'Branch network · Egypt', s: 4, r2: 1, map: 1, html: () => '<div class="cv" id="mapv"></div>' };
}
function drawMap() {
  const E = window.EGYPT, el = $('#mapv'); if (!E) { el.textContent = 'Map data missing'; return }
  const inv = {}; GN.forEach((g, i) => inv[g] = i);
  el.innerHTML = `<div class="mp"><svg class="map" viewBox="0 0 ${E.w} ${E.h}" preserveAspectRatio="xMidYMid meet">${E.g.map(g => `<path class="gv${g.n in inv ? ' br' : ''}" data-k="${g.n in inv ? inv[g.n] : ''}" data-n="${g.n}" d="${g.d}"/>`).join('')}<g id="bubs"></g></svg><div class="tip" id="tip"></div></div><div class="ml">${CITY.map((x, i) => `<button class="chip2" data-c="${i}"><span>${CL[i]}</span><b></b></button>`).join('')}</div>`;
  const bubs = $('#bubs', el), tip = $('#tip', el);
  $$('.gv', el).forEach(p => { const k = p.dataset.k; if (k === '') { p.onmousemove = e => tipAt(e, `${p.dataset.n}<br><span style="color:var(--mut)">No branches</span>`); p.onmouseleave = () => tip.style.opacity = 0; return }
    try { const b = p.getBBox(); bubs.insertAdjacentHTML('beforeend', `<circle class="bub" data-k="${k}" cx="${b.x + b.width / 2}" cy="${b.y + b.height / 2}" r="${9 + BR.filter(x => x.city == k).length * 1.6}"/><text class="bt" data-k="${k}" x="${b.x + b.width / 2}" y="${b.y + b.height / 2 + 5}">${BR.filter(x => x.city == k).length}</text>`) } catch (e) {}
    p.onmousemove = e => { const a = T.acct.filter(r => r.city == k && pass({ ...r, city: slicer < 0 ? r.city : r.city }, false)), bs = BR.filter(x => x.city == k); tipAt(e, `<b>${CL[k]}</b><br>${bs.length} branches · ${S(bs, 'emp')} staff<br>${n(S(a, 'n'))} accounts · ${pre}${c(S(a, 'b'))}`) }; p.onmouseleave = () => tip.style.opacity = 0; p.onclick = e => pick('map', +k, e.ctrlKey || e.shiftKey || e.metaKey) });
  $$('.chip2', el).forEach(b => b.onclick = e => pick('map', +b.dataset.c, e.ctrlKey || e.shiftKey || e.metaKey));
  function tipAt(e, h) { const r = el.getBoundingClientRect(); tip.style.opacity = 1; tip.style.left = Math.min(e.clientX - r.left + 14, r.width - 180) + 'px'; tip.style.top = Math.max(e.clientY - r.top - 10, 0) + 'px'; tip.innerHTML = h }
  el.onclick = e => { if (!e.target.closest('.gv.br,.chip2') && sel) { sel = null; refresh() } };
}
function updMap() {
  const el = $('#mapv'); if (!el) return; const isSrc = sel && sel.src === 'map';
  const bal = CITY.map((x, i) => S(T.acct.filter(r => r.city === i && pass(r, !isSrc) ), 'b')), mx = Math.max(...bal, 1);
  $$('.gv.br', el).forEach(p => { const k = +p.dataset.k, on = isSrc && sel.vals.has(k); p.style.fillOpacity = (0.35 + 0.65 * bal[k] / mx).toFixed(2); p.classList.toggle('sel', on); p.classList.toggle('dim', isSrc && !on) });
  $$('.bub,.bt', el).forEach(b => b.style.opacity = isSrc && !sel.vals.has(+b.dataset.k) ? .35 : 1);
  $$('.chip2', el).forEach(b => { const k = +b.dataset.c; $('b', b).textContent = c(bal[k]); b.classList.toggle('on', isSrc && sel.vals.has(k)) });
}

/* ===== Branch table ===== */
function tableSpec() {
  return { id: 'tbl', t: 'Top branches · click a row to filter', s: 4, table: 'acct', dim: 'br', html: () => '<div class="cv"><table><thead><tr><th>Branch</th><th>City</th><th class="r">Staff</th><th class="r">Balance</th></tr></thead><tbody id="tb"></tbody></table></div>' };
}
function updTbl() {
  const tb = $('#tb'); if (!tb) return; const isSrc = sel && sel.src === 'tbl', ids = cats({ dim: 'br', top: 5 }), by = (ws, id) => S(T.acct.filter(r => pass(r, ws) && r.br === id), 'b');
  const vals = ids.map(id => by(isSrc ? false : true, id)), mx = Math.max(...ids.map(id => by(false, id)), 1);
  tb.innerHTML = ids.map((id, i) => `<tr data-id="${id}" class="${isSrc && !sel.vals.has(id) ? 'fade' : ''}${isSrc && sel.vals.has(id) ? ' on' : ''}"><td><b>${brById[id].name}</b></td><td>${CL[brById[id].city]}</td><td class="r">${brById[id].emp}</td><td class="r">${c(vals[i])}<span class="bar" style="width:${Math.round(40 * vals[i] / mx)}px"></span></td></tr>`).join('');
  $$('tr', tb).forEach(r => r.onclick = e => pick('tbl', +r.dataset.id, e.ctrlKey || e.shiftKey || e.metaKey));
}

/* ===== Pages ===== */
const ch = (t, s, table, dim, type, modes, o = {}) => ({ t, s, table, dim, type, modes, ...o });
const SEGM = [['Customers', 'n', n], ['Avg income', 'avg', c]], AMB = [['Balance', 'b', c], ['Accounts', 'n', n]], AMT = [M_, N_];
const emp = () => S(brSel(), 'emp');
const PAGES = {
  overview: { title: 'Executive Overview', sub: 'Click any chart element to filter the whole page · Ctrl+click to multi-select',
    kpis: [kp('bank', 'Total balance', 'acct', 'b', c, (r) => `${n(S(r, 'n'))} accounts`, { pre: 1 }), kp('users', 'Customers', 'cust', 'n', n, () => slicer < 0 ? 'across 6 governorates' : CL[slicer]),
      kp('coins', 'Loan portfolio', 'loan', 'a', c, r => `${n(S(r, 'n'))} loans`, { pre: 1 }), kp('swap', 'Transactions', 'txn', 'n', n, r => `${c(S(r, 'a'))} moved in 2024`),
      kp('alert', 'Default rate', 'loan', 'dr', pc, r => `${S(r.filter(x => x.lstat === 2), 'n')} defaulted loans`, { ratio: 1, bad: 1 }), kp('pct', 'Avg rate', 'acct', 'rate', pc, () => 'across all accounts', { ratio: 1 })],
    cards: [mapSpec(), ch('Monthly transactions · 2024', 5, 'txn', 'month', 'line', AMT), ch('Loans by status', 3, 'loan', 'lstat', 'donut', AMT), ch('Balance by account type', 3, 'acct', 'atype', 'donut', AMB), ch('Top branches by balance', 5, 'acct', 'br', 'barh', [['Balance', 'b', c]])] },
  customers: { title: 'Customers', sub: 'Segments, age, income and geography · click to filter',
    kpis: [kp('users', 'Customers', 'cust', 'n', n, () => slicer < 0 ? 'all governorates' : CL[slicer]), kp('coins', 'Avg income', 'cust', 'avg', c, () => 'weighted average', { pre: 1, ratio: 1 }),
      { ic: 'star', l: 'VIP share', fn: () => { const r = R('cust'), v = 100 * dv(S(r.filter(x => x.seg === 2), 'n'), S(r, 'n')), all = 100 * dv(S(T.cust.filter(x => x.seg === 2), 'n'), S(T.cust, 'n')); return { v, all, f: pc1, sub: `${S(r.filter(x => x.seg === 2), 'n')} VIP customers` } } },
      { ic: 'users', l: 'Retail share', fn: () => { const r = R('cust'), v = 100 * dv(S(r.filter(x => x.seg === 1), 'n'), S(r, 'n')), all = 100 * dv(S(T.cust.filter(x => x.seg === 1), 'n'), S(T.cust, 'n')); return { v, all, f: pc1, sub: `${S(r.filter(x => x.seg === 1), 'n')} retail customers` } } },
      { ic: 'trend', l: 'High income', fn: () => { const r = R('cust'), v = 100 * dv(S(r.filter(x => x.inc === 0), 'n'), S(r, 'n')), all = 100 * dv(S(T.cust.filter(x => x.inc === 0), 'n'), S(T.cust, 'n')); return { v, all, f: pc1, sub: `${S(r.filter(x => x.inc === 0), 'n')} high-income customers` } } },
      { ic: 'pin', l: 'Top governorate', fn: () => { const m = CITY.map((x, i) => S(R('cust').filter(r => r.city === i), 'n')), i = m.indexOf(Math.max(...m)); return { v: m[i], all: 0, f: n, sub: CL[i], sh: dv(m[i], S(R('cust'), 'n')) } } }],
    cards: [ch('Segment mix', 4, 'cust', 'seg', 'donut', [['Customers', 'n', n]]), ch('Age groups', 4, 'cust', 'age', 'bar', SEGM), ch('Income bands', 4, 'cust', 'inc', 'bar', SEGM), ch('Governorates', 6, 'cust', 'city', 'barh', SEGM), ch('Avg monthly income by segment', 6, 'cust', 'seg', 'bar', [['Avg income', 'avg', c]])] },
  accounts: { title: 'Accounts & Branches', sub: 'Balances, interest and the branch network · click to filter',
    kpis: [kp('bank', 'Total balance', 'acct', 'b', c, () => 'all accounts', { pre: 1 }), kp('wallet', 'Accounts', 'acct', 'n', n, r => `${(S(r, 'n') / Math.max(1, S(R('cust'), 'n'))).toFixed(2)} per customer`), kp('coins', 'Avg balance', 'acct', 'avg', c, () => 'per account', { pre: 1, ratio: 1 }),
      kp('pct', 'Avg rate', 'acct', 'rate', pc, () => 'across account types', { ratio: 1 }),
      { ic: 'users', l: 'Employees', fn: () => ({ v: emp(), all: S(BR, 'emp'), f: n, sub: `${brSel().length} branches`, sh: dv(emp(), S(BR, 'emp')) }) },
      { ic: 'trend', l: 'Per employee', pre: 1, fn: () => { const v = dv(A.acct.b(R('acct')), emp()), all = dv(A.acct.b(RA('acct')), S(BR, 'emp')); return { v, all, f: c, sub: 'productivity proxy', sh: undefined } } }],
    cards: [ch('By account type', 4, 'acct', 'atype', 'bar', AMB), ch('Balance by band', 4, 'acct', 'band', 'donut', AMB), ch('Avg interest rate by type', 4, 'acct', 'atype', 'bar', [['Rate', 'rate', pc]]), ch('Governorates', 4, 'acct', 'city', 'barh', AMB), ch('Balance per employee', 4, 'acct', 'br', 'barh', [['Balance / employee', 'bpe', c]], { top: 6 }), tableSpec()] },
  loans: { title: 'Loans & Risk', sub: 'Portfolio mix, defaults and exposure · click to filter',
    kpis: [kp('shield', 'Loans', 'loan', 'n', n, () => 'in portfolio'), kp('coins', 'Loan amount', 'loan', 'a', c, () => 'total issued', { pre: 1 }), kp('wallet', 'Avg loan', 'loan', 'avg', c, () => 'per loan', { pre: 1, ratio: 1 }),
      kp('alert', 'Defaulted loans', 'loan', 'dn', n, r => `of ${n(S(r, 'n'))} loans`, { }), kp('alert', 'Default rate', 'loan', 'dr', pc, () => 'by loan count', { ratio: 1, bad: 1 }), kp('coins', 'Defaulted amt', 'loan', 'da', c, (r, v) => `${(100 * dv(v, S(r, 'a'))).toFixed(1)}% of portfolio`, { pre: 1 })],
    cards: [ch('Loan types', 4, 'loan', 'ltype', 'bar', AMT), ch('Portfolio by status', 4, 'loan', 'lstat', 'donut', AMT), ch('Default rate by loan type', 4, 'loan', 'ltype', 'bar', [['Default rate', 'dr', pc]]), ch('Default rate by segment', 4, 'loan', 'seg', 'bar', [['Default rate', 'dr', pc]]), ch('Loans by governorate', 4, 'loan', 'city', 'barh', AMT), ch('Exposure by segment', 4, 'loan', 'seg', 'barh', AMT)] },
  transactions: { title: 'Transactions', sub: 'Activity, channels and timing · 2024 · click to filter',
    kpis: [kp('swap', 'Transactions', 'txn', 'n', n, () => '2024'), kp('coins', 'Amount moved', 'txn', 'a', c, () => 'total value', { pre: 1 }), kp('wallet', 'Avg transaction', 'txn', 'avg', c, () => 'per transaction', { pre: 1, ratio: 1 }),
      { ic: 'star', l: 'Top channel', fn: () => { const m = [0, 1, 2].map(i => S(R('txn').filter(r => r.chan === i), 'n')), i = m.indexOf(Math.max(...m)); return { v: m[i], all: 0, f: n, sub: DN.chan[i] + ' by volume', sh: dv(m[i], S(R('txn'), 'n')) } } },
      { ic: 'cal', l: 'Peak month', fn: () => { const m = MN.map((x, i) => S(R('txn').filter(r => r.month === i), 'a')), i = m.indexOf(Math.max(...m)); return { v: m[i], all: 0, f: c, sub: MN[i] + ' by amount', sh: dv(m[i], S(R('txn'), 'a')) } }, pre: 1 },
      { ic: 'trend', l: 'Online share', fn: () => { const r = R('txn'), v = 100 * dv(S(r.filter(x => x.chan === 2), 'n'), S(r, 'n')), all = 100 * dv(S(T.txn.filter(x => x.chan === 2), 'n'), S(T.txn, 'n')); return { v, all, f: pc1, sub: 'of transactions' } } }],
    cards: [ch('Monthly activity', 8, 'txn', 'month', 'bar', AMT), ch('Channel mix', 4, 'txn', 'chan', 'donut', AMT), ch('Transaction types', 4, 'txn', 'ttype', 'barh', AMT), ch('Governorates', 4, 'txn', 'city', 'barh', AMT), ch('Avg transaction by channel', 4, 'txn', 'chan', 'bar', [['Avg', 'avg', c]])] }
};

/* ===== Render ===== */
const key = document.body.dataset.page;
function reveal() { const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }), { threshold: .05 }); $$('.reveal').forEach((el, i) => { el.style.transitionDelay = Math.min(i, 6) * 60 + 'ms'; io.observe(el) }) }
const PNAME = () => sel ? (sel.dim === 'br' ? [...sel.vals].map(v => brById[v].name) : [...sel.vals].map(v => DN[sel.dim][v])).join(', ') : '';
function refresh() {
  SP.forEach(sp => { if (sp.chart) upd(sp) }); KP.forEach(updK); updMap(); updTbl();
  const fp = $('#fp'); fp.style.display = sel ? 'inline-flex' : 'none'; if (sel) $('span', fp).textContent = `${DL[sel.dim]}: ${PNAME()}`;
}
function build() {
  const P_ = PAGES[key]; $('#h1').textContent = P_.title; $('#sub').textContent = P_.sub;
  $('#app').innerHTML = `<div class="kpis">${P_.kpis.map(kpiHTML).join('')}</div><div class="grid">${P_.cards.map(chartCard).join('')}</div>`;
  P_.kpis.forEach(k => KP.push(k));
  P_.cards.forEach((sp, i) => { sp.id = sp.id || 'c' + i; sp.el = $('#k' + i); sp.mode = 0; if (!sp.html) { SP.push(sp); mk(sp);
    $$('.seg button', sp.el).forEach(b => b.onclick = () => { $$('.seg button', sp.el).forEach(x => x.classList.toggle('on', x === b)); sp.mode = +b.dataset.m; upd(sp) }) } });
  if ($('#mapv')) drawMap();
  reveal(); refresh();
}
function boot() {
  $('#side').innerHTML = `<a class="brand" href="overview.html"><img src="${LOGO}" alt="Banque Misr logo"><span>${BRAND}<small>Analytics · بنك مصر</small></span></a>` + NAV.map(x => `<a class="nav ${x[0].startsWith(key) ? 'on' : ''}" href="${x[0]}">${ico(x[2])}<span>${x[1]}</span></a>`).join('');
  $('#top').innerHTML = `<header class="top"><button class="ic" id="mb" aria-label="Menu">${ico('menu')}</button><div><h1 id="h1"></h1><p id="sub"></p></div><div class="sp"></div>
    <button class="fp" id="fp" title="Clear filter"><span></span>${ico('x')}</button>
    <label class="flt"><span>Governorate</span><select id="cf"><option value="-1">All governorates</option>${CL.map((x, i) => `<option value="${i}">${x}</option>`).join('')}</select></label>
    <button class="ic" id="tt" aria-label="Toggle theme" title="Toggle theme"></button></header>`;
  $('#cf').value = slicer; $('#cf').onchange = e => { slicer = +e.target.value; sel = null; try { localStorage.setItem('city', slicer) } catch (x) {} refresh() };
  $('#fp').onclick = () => { sel = null; refresh() };
  $('#mb').onclick = () => document.body.classList.toggle('open'); $('#shade').onclick = () => document.body.classList.remove('open');
  $('#tt').onclick = () => setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark', true); setTheme(root.dataset.theme || 'dark', false);
  $$('a[href$=".html"]').forEach(a => a.addEventListener('click', e => { if (e.metaKey || e.ctrlKey) return; e.preventDefault(); document.body.classList.add('leaving'); setTimeout(() => location.href = a.href, 200) }));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && sel) { sel = null; refresh() } });
  build();
}
document.addEventListener('DOMContentLoaded', boot);
})();
