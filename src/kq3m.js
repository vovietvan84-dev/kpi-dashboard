/* Tab KQ 3 THÁNG — doanh số CT / TH / % / Còn lại theo từng tháng + tổng 3 tháng, 14 ĐDKD + Team.
   Tháng đã khóa: window.KQ_HIST (src/kq-hist.json). Tháng đang theo dõi: KPI_DATA (sheet KPI THÁNG). */
(function(){
'use strict';
if (window.__kqInstalled || (window.__KPI_ARCHIVE && !window.KQ_HIST)) return; var DONE = !!window.__KPI_ARCHIVE; window.__kqInstalled = true;

var CSS = '#kq3m{--g:#0f9d58;--y:#c98a00;--r:#c62828;--ink:#1d1b19;--mut:#6b6560;--line:#e3ddd8;--card:#fff;max-width:1560px;margin:0 auto;padding:4px 0 90px;color:var(--ink)}#kq3m *{box-sizing:border-box}' +
  '#kq3m .hero{background:linear-gradient(120deg,#123a8c,#1f5fd1 60%,#4f8af0);color:#fff;border-radius:20px;padding:20px 24px;display:flex;justify-content:space-between;gap:14px;flex-wrap:wrap;align-items:flex-end;box-shadow:0 10px 28px rgba(18,58,140,.25)}' +
  '#kq3m .hero small{letter-spacing:.12em;font-weight:700;opacity:.85;font-size:11px}#kq3m .hero h2{margin:6px 0 4px;font-size:26px}#kq3m .hero p{margin:0;opacity:.92;font-size:13px;max-width:780px;line-height:1.5}' +
  '#kq3m .cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:12px;margin:16px 0}#kq3m .card{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:14px 16px}' +
  '#kq3m .card span{display:block;font-size:11px;font-weight:800;color:var(--mut);letter-spacing:.06em;text-transform:uppercase}#kq3m .card strong{display:block;font-size:26px;margin:6px 0 2px}#kq3m .card small{color:var(--mut);font-size:12px;line-height:1.5;display:block}' +
  '#kq3m .card.good strong{color:var(--g)}#kq3m .card.watch strong{color:var(--y)}#kq3m .card.bad strong{color:var(--r)}#kq3m .bar{height:7px;border-radius:9px;background:#eee;margin-top:8px;overflow:hidden}#kq3m .bar i{display:block;height:100%;border-radius:9px;background:var(--g)}' +
  '#kq3m .panel{background:var(--card);border:1px solid var(--line);border-radius:18px;padding:16px;margin-bottom:16px}#kq3m .head{display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;align-items:flex-start;margin-bottom:10px}#kq3m .head h3{margin:0;font-size:17px}#kq3m .head p{margin:3px 0 0;color:var(--mut);font-size:12px}' +
  '#kq3m .btn{border:0;background:#123a8c;color:#fff;border-radius:999px;padding:9px 14px;font:600 13px system-ui,Segoe UI,sans-serif;cursor:pointer}' +
  '#kq3m .insight{background:#f1f5ff;border:1px solid #d6e2ff;border-radius:14px;padding:12px 14px;margin:0 0 16px;font-size:13px;line-height:1.65}#kq3m .insight b{color:#123a8c}' +
  '#kq3m .wrap{overflow:auto;-webkit-overflow-scrolling:touch;border:1px solid var(--line);border-radius:12px;max-height:75vh}' +
  '#kq3m table{border-collapse:separate;border-spacing:0;width:100%;font-size:13px;min-width:1100px}#kq3m th,#kq3m td{padding:8px;border-bottom:1px solid #eee7e1;text-align:right;white-space:nowrap}' +
  '#kq3m thead th{position:sticky;background:#f6f3f0;color:#4c4743;font-size:11px;text-transform:uppercase;letter-spacing:.03em;z-index:2}#kq3m thead tr:first-child th{top:0;text-align:center;font-size:12px;border-bottom:2px solid #fff}#kq3m thead tr:nth-child(2) th{top:33px}' +
  '#kq3m th.m0{background:#e8eefc}#kq3m th.m1{background:#e9f6ee}#kq3m th.m2{background:#fff3df}#kq3m th.m3{background:#efe8fb}#kq3m th.m4{background:#e3f4f7}#kq3m .chips{display:flex;gap:6px;flex-wrap:wrap;margin:0 0 10px}#kq3m .chips button{border:1px solid var(--line);background:var(--card);color:var(--ink);border-radius:999px;padding:6px 12px;font:600 12px system-ui,Segoe UI,sans-serif;cursor:pointer}#kq3m .chips button.on{background:#123a8c;border-color:#123a8c;color:#fff}' +
  '#kq3m td:first-child,#kq3m th:first-child{position:sticky;left:0;text-align:left;background:var(--card);z-index:1;font-weight:600}#kq3m thead th:first-child{z-index:3;background:#f6f3f0}' +
  '#kq3m td.sep,#kq3m th.sep{border-left:2px solid #e3ddd8}#kq3m tr.team td{background:#fbf7f3;font-weight:800}#kq3m tr.team td:first-child{background:#fbf7f3}' +
  '#kq3m .p-good{background:#e4f6ea;color:var(--g);font-weight:800}#kq3m .p-watch{background:#fff4d6;color:#9a6a00;font-weight:800}#kq3m .p-bad{background:#fde6e6;color:var(--r);font-weight:800}' +
  '#kq3m .over{color:var(--g);font-weight:700}#kq3m .note{font-size:12px;color:var(--mut);line-height:1.6;margin-top:10px}' +
  '#kq3m .seg{display:inline-flex;gap:4px;background:rgba(255,255,255,.16);border-radius:999px;padding:4px;margin:6px 0 10px;flex-wrap:wrap}#kq3m .seg button{border:0;background:transparent;color:#fff;border-radius:999px;padding:7px 14px;font:700 13px system-ui,Segoe UI,sans-serif;cursor:pointer}#kq3m .seg button.on{background:#fff;color:#123a8c}' +
  '@media(max-width:720px){#kq3m .hero{padding:16px}#kq3m .hero h2{font-size:20px}#kq3m .cards{grid-template-columns:repeat(2,minmax(0,1fr))}#kq3m .card strong{font-size:21px}#kq3m table{font-size:12px}}' +
  'html.tt-dark #kq3m{--ink:#eee;--mut:#b7b0aa;--line:#3a3633;--card:#221f1d}html.tt-dark #kq3m thead th{background:#2b2724;color:#ddd}html.tt-dark #kq3m tr.team td{background:#2b2724}html.tt-dark #kq3m .insight{background:#18213a;border-color:#2a3a66}';

function esc(s){ return String(s == null ? '' : s).replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
function nf(v, d){ return new Intl.NumberFormat('vi-VN', {minimumFractionDigits: d || 0, maximumFractionDigits: d || 0}).format(Number(v) || 0); }
function tr(v){ return nf((Number(v) || 0) / 1e6, 1); }
function pc(v){ return nf((Number(v) || 0) * 100, 1) + '%'; }
function tone(r){ return r >= 1 ? 'good' : r >= 0.8 ? 'watch' : 'bad'; }
function curRep(){ try { return (typeof state !== 'undefined' && state && state.rep) ? state.rep : ''; } catch(e){ return ''; } }
function mLabel(k){ return 'T' + (+k.slice(5)) + '/' + k.slice(0, 4); }

function model(){
  var H = (window.KQ_HIST && window.KQ_HIST.months) || {}, K = window.KPI_DATA || {}, T = window.T11_DATA || {};
  var cur = (T.meta && T.meta.month) || '';
  var keys = Object.keys(H).filter(function(k){ return k < cur; }).sort();
  keys = keys.slice(-2); if (cur) keys.push(cur);
  var prog = (T.meta && T.meta.progress) || 0, el = (T.meta && T.meta.elapsed) || 0, wd = (T.meta && T.meta.workingDays) || 0;
  var reps = (K.kpis || []).map(function(k){ return k.rep; });
  var months = keys.map(function(k){
    var live = k === cur, m = { key: k, label: mLabel(k), live: live, data: {} };
    if (live) (K.kpis || []).forEach(function(x){ m.data[x.rep] = [Number(x.target) || 0, Number(x.actual) || 0]; });
    else { var h = H[k] || {}; Object.keys(h.reps || {}).forEach(function(n){ m.data[n] = h.reps[n]; }); m.days = h.days; }
    return m;
  });
  months.forEach(function(m){ Object.keys(m.data).forEach(function(n){ if (reps.indexOf(n) < 0) reps.push(n); }); });
  var F = (window.KQ_HIST && window.KQ_HIST.fields) || [];
  months.forEach(function(m){
    if (m.live){ var by = {}; (K.kpis || []).forEach(function(x){ by[x.rep] = x; }); m.get = function(n, f){ var x = by[n]; return x ? Number(x[f]) || 0 : 0; }; m.has = !!(K.kpis || []).length; m.focus = (K.meta && K.meta.focusLabels) || {}; }
    else { var h = H[m.key] || {}, kk = h.k || {}; m.get = function(n, f){ var a = kk[n], i = F.indexOf(f); return a && i >= 0 ? Number(a[i]) || 0 : 0; }; m.has = !!h.k; m.focus = h.focus || {}; }
  });
  return { months: months, reps: reps, cur: cur, prog: prog, el: el, wd: wd };
}

function cell(ct, th, live, prog){
  // prog: tỷ lệ cần đạt tới thời điểm này (1 = tháng đã chốt)
  var p = ct ? th / ct : 0, cl = ct - th, t = live && prog ? tone(p / prog) : tone(p);
  return '<td>' + tr(ct) + '</td><td>' + tr(th) + '</td><td class="p-' + (ct ? t : '') + '">' + (ct ? pc(p) : '–') + '</td><td>' + (cl > 0 ? tr(cl) : '<span class="over">Vượt ' + tr(-cl) + '</span>') + '</td>';
}

function render(){
  var root = document.getElementById('content'); if (!root) return;
  if (!document.getElementById('kq-css')){ var st = document.createElement('style'); st.id = 'kq-css'; st.textContent = CSS; document.head.appendChild(st); }
  var M = model(), rep = curRep(), V = window.__kqView || 'ds';
  if (V !== 'ds' && V !== 'ds2' && M.months.length) return renderX(root, M, rep, V);
  if (V === 'ds2') M.months = M.months.slice(-2);
  var TF = V === 'ds2' ? 1.05 : 1, TFL = TF !== 1 ? ' (CT ×' + Math.round(TF * 100) + '%)' : '';
  M.tf = TF; M.tfl = TFL;
  var NT = M.months.length + ' tháng', NTU = NT.toUpperCase();
  if (!M.months.length){ root.innerHTML = '<section id="kq3m"><div class="hero"><div><h2>KQ 3 THÁNG</h2><p>Thiếu dữ liệu.</p></div></div></section>'; return; }
  var reps = rep ? M.reps.filter(function(n){ return n === rep; }) : M.reps;
  var live = M.months.filter(function(m){ return m.live; })[0];
  var pace = function(vals){ var c = 0, e = 0; M.months.forEach(function(m, i){ var z = vals[i] || [0, 0]; c += z[0]; e += z[0] * (m.live ? M.prog : 1); }); return c ? e / c : 1; };
  var sumRep = function(n){ var c = 0, t = 0; M.months.forEach(function(m){ var z = m.data[n] || [0, 0]; c += z[0]; t += z[1]; }); return [c * TF, t]; };
  var team = M.months.map(function(m){ var c = 0, t = 0; M.reps.forEach(function(n){ var z = m.data[n] || [0, 0]; c += z[0]; t += z[1]; }); return [c, t]; });
  var teamTot = team.reduce(function(a, z){ return [a[0] + z[0], a[1] + z[1]]; }, [0, 0]); teamTot[0] *= TF;
  var title = 'KQ ' + M.months.map(function(m){ return 'T' + (+m.key.slice(5)); }).join(', ');
  // thẻ
  var cards = M.months.map(function(m, i){ var z = rep ? (m.data[rep] || [0, 0]) : team[i], p = z[0] ? z[1] / z[0] : 0, t = m.live && M.prog ? tone(p / M.prog) : tone(p);
    return '<div class="card ' + t + '"><span>' + m.label + (m.live && !DONE ? ' · đang chạy' : ' · đã chốt') + '</span><strong>' + pc(p) + '</strong><small>TH ' + tr(z[1]) + ' / CT ' + tr(z[0]) + ' Tr' + (m.live ? '<br>Tiến độ thời gian ' + pc(M.prog) + ' (' + M.el + '/' + M.wd + ' ngày)' : '<br>' + (z[1] >= z[0] ? 'Vượt ' + tr(z[1] - z[0]) + ' Tr' : 'Thiếu ' + tr(z[0] - z[1]) + ' Tr')) + '</small><div class="bar"><i style="width:' + Math.min(100, p * 100).toFixed(1) + '%"></i></div></div>'; }).join('');
  var zt = rep ? sumRep(rep) : teamTot, pt = zt[0] ? zt[1] / zt[0] : 0, pv = pace(rep ? M.months.map(function(m){ return m.data[rep] || [0, 0]; }) : team);
  cards += '<div class="card ' + tone(pv ? pt / pv : pt) + '"><span>Tổng ' + NT + TFL + '</span><strong>' + pc(pt) + '</strong><small>TH ' + tr(zt[1]) + ' / CT ' + tr(zt[0]) + ' Tr<br>Còn lại ' + tr(Math.max(0, zt[0] - zt[1])) + ' Tr' + (live ? ' · cần đạt tới nay ' + pc(pv) : '') + '</small><div class="bar"><i style="width:' + Math.min(100, pt * 100).toFixed(1) + '%"></i></div></div>';
  // nhận định
  var ins = '';
  if (!rep && M.months.length >= 2){
    var done = M.months.filter(function(m){ return !m.live; });
    var miss = M.reps.filter(function(n){ return done.every(function(m){ var z = m.data[n] || [0, 0]; return z[0] && z[1] < z[0]; }); });
    var hit = M.reps.filter(function(n){ return done.every(function(m){ var z = m.data[n] || [0, 0]; return z[0] && z[1] >= z[0]; }); });
    ins = '<div class="insight">💡 ' + done.map(function(m){ var i = M.months.indexOf(m), z = team[i]; return 'Team ' + m.label + ' đạt <b>' + pc(z[0] ? z[1] / z[0] : 0) + '</b>'; }).join(' · ') +
      '. Đạt CT doanh số ' + (done.length > 1 ? 'cả ' + done.length + ' tháng đã chốt' : done[0].label) + ': <b>' + hit.length + '/' + M.reps.length + ' ĐDKD</b>' + (miss.length ? ' · chưa đạt' + (done.length > 1 ? ' cả ' + done.length + ' tháng' : '') + ': <b>' + miss.map(esc).join(', ') + '</b>' : '') + '.</div>';
  }
  // bảng
  var cls = ['m0', 'm1', 'm2'];
  var h1 = '<tr><th rowspan="2">ĐDKD</th>' + M.months.map(function(m, i){ return '<th colspan="4" class="sep ' + cls[i % 3] + '">' + m.label + (m.live && !DONE ? ' (đang chạy · ' + M.el + '/' + M.wd + ' ngày)' : '') + '</th>'; }).join('') + '<th colspan="4" class="sep m3">TỔNG ' + NTU + TFL.toUpperCase() + '</th></tr>';
  var sub = '<th class="sep">CT</th><th>TH</th><th>%</th><th>Còn lại</th>';
  var h2 = '<tr>' + M.months.map(function(m, i){ return sub.replace('<th class="sep">', '<th class="sep ' + cls[i % 3] + '">'); }).join('') + sub.replace('<th class="sep">', '<th class="sep m3">') + '</tr>';
  var row = function(name, vals, tot, isTeam){
    return '<tr' + (isTeam ? ' class="team"' : '') + '><td>' + esc(name) + '</td>' + M.months.map(function(m, i){ var z = vals[i]; return cell(z[0], z[1], m.live, M.prog).replace('<td>', '<td class="sep">'); }).join('') + cell(tot[0], tot[1], !!live, pace(vals)).replace('<td>', '<td class="sep">') + '</tr>';
  };
  var body = (!rep ? row('TEAM SS VĂN (' + M.reps.length + ' ĐDKD)', team, teamTot, true) : '') +
    reps.map(function(n){ return row(n, M.months.map(function(m){ return m.data[n] || [0, 0]; }), sumRep(n), false); }).join('');
  root.innerHTML = '<section id="kq3m"><div class="hero"><div><small>SALES INTELLIGENCE · ' + esc(rep ? rep.toUpperCase() : 'TEAM SS VĂN') + '</small><h2>' + esc(title) + ' · DOANH SỐ</h2>' + seg(V) + '<p>Chỉ tiêu, thực hiện, % đạt và còn lại theo từng tháng và cộng dồn ' + NT + ' (triệu đồng). Tháng đã chốt lấy số khóa từ file Tracking KPI từng tháng; tháng đang chạy cập nhật theo file mới nhất.</p></div></div>' +
    '<div class="cards">' + cards + '</div>' + ins +
    '<div class="panel"><div class="head"><div><h3>KẾT QUẢ THEO ĐDKD</h3><p>Đơn vị: triệu đồng · Còn lại = CT − TH</p></div><button class="btn" type="button" id="kqExport">⇩ Xuất Excel</button></div>' +
    '<div class="wrap"><table><thead>' + h1 + h2 + '</thead><tbody>' + body + '</tbody></table></div>' +
    '<div class="note">Nguồn: sheet KPI THÁNG — cột Doanh số bán ra CT/TH. ' + M.months.map(function(m){ return m.label + (m.live ? ': file đang theo dõi' : ': ' + esc(((window.KQ_HIST.months || {})[m.key] || {}).source || 'đã khóa')); }).join(' · ') +
    '.<br>Màu % tháng đã chốt: xanh ≥100%, vàng 80–99%, đỏ &lt;80%. Tháng đang chạy so với tiến độ thời gian ' + pc(M.prog) + ': xanh ≥ tiến độ, vàng 80–99% tiến độ, đỏ &lt;80% tiến độ. ' + (TF !== 1 ? 'Chỉ tiêu tổng ' + NT + ' = tổng CT các tháng × ' + Math.round(TF * 100) + '%; % và Còn lại của cột tổng tính theo CT này. ' : '') + 'Tổng ' + NT + ' gồm cả tháng đang chạy nên màu so với mức cần đạt tới nay = (CT các tháng đã chốt + CT tháng đang chạy × tiến độ) ÷ tổng CT.</div></div></section>';
  var ex = document.getElementById('kqExport'); if (ex) ex.onclick = function(){ exportXlsx(M, reps, team, teamTot, sumRep, rep, title); };
  bindSeg();
}

var CATS = [['Seasoning','Seasoning'],['Convenience','Convenience Foods'],['HomeCare','Home Care'],['Refreshment','Refreshment Drinks'],['Processed','Processed Meats'],['Nutrition','Nutrition'],['Coffee','Coffee'],['Rice','Rice base'],['Beer','Beer']];
// t: 'cnt' = CT/TH đếm được; 'rate' = TH/Nền (tỷ lệ, không có CT); 'lppc' = dòng/đơn so với CT cố định
var KPIS = [
  { n: 'KH mua hàng / MCP', t: 'rate', b: ['mcpTotal'], a: ['mcpActive'], bl: 'MCP', al: 'KH mua' },
  { n: 'ASO OFF', t: 'rate', b: ['mcpOff'], a: ['mcpActiveOff'], bl: 'MCP OFF', al: 'KH mua' },
  { n: 'ASO ON', t: 'rate', b: ['mcpOn'], a: ['mcpActiveOn'], bl: 'MCP ON', al: 'KH mua' },
  { n: 'ASO ON + OFF', t: 'cnt', b: ['activeTarget'], a: ['activeActual'] },
  { n: 'Tổng PC', t: 'cnt', flow: 1, b: ['pcOffTarget', 'pcOnTarget'], a: ['pcOffActual', 'pcOnActual'] },
  { n: 'PC OFF', t: 'cnt', flow: 1, b: ['pcOffTarget'], a: ['pcOffActual'] },
  { n: 'PC ON', t: 'cnt', flow: 1, b: ['pcOnTarget'], a: ['pcOnActual'] },
  { n: 'LPPC OFF', t: 'lppc', ct: 4.7, b: ['foundationPc'], a: ['foundationLine'] },
  { n: 'LPPC trừ Meat & Bia (ON+OFF)', t: 'lppc', ct: 4.7, b: ['lppcPc'], a: ['lppcLine'] },
  { n: 'LPPC Meat', t: 'lppc', ct: 3.8, b: ['lppcMeatPc'], a: ['lppcMeatLine'] },
  { n: 'Quầy ON mua Tea365', t: 'cnt', b: ['onTeaTarget'], a: ['onTeaActual'] },
  { n: 'Trận Vàng (ASO focus)', t: 'cnt', b: ['homeyYellowTarget'], a: ['homeyYellowActual'], fk: 'vang' },
  { n: 'Trận Xanh (ASO focus)', t: 'cnt', b: ['teaGreenTarget'], a: ['teaGreenActual'], fk: 'xanh' }
];
function seg(v){
  var b = function(k, t){ return '<button type="button" data-kqv="' + k + '" class="' + (v === k ? 'on' : '') + '">' + t + '</button>'; };
  var M2 = model().months.slice(-2).map(function(m){ return 'T' + (+m.key.slice(5)); }).join(',');
  return '<div class="seg">' + b('ds', 'Doanh số') + b('ds2', 'DS ' + M2) + b('nganh', 'Ngành hàng') + b('kpi', 'Chỉ số KPI') + '</div>';
}
function bindSeg(){
  document.querySelectorAll('#kq3m [data-kqv]').forEach(function(x){ x.onclick = function(){ window.__kqView = x.getAttribute('data-kqv'); render(); }; });
}
function nf2(v){ return nf(v, Math.abs(v) < 100 && v % 1 ? 1 : 0); }

function kpiCell(k, z, isLive, prog){
  if (!z) return '<td class="sep" colspan="4" style="text-align:center;color:var(--mut)">Thiếu dữ liệu</td>';
  if (k.t === 'lppc'){ var v = z[0] ? z[1] / z[0] : 0, p = v / k.ct; return '<td class="sep">' + nf(k.ct, 1) + '</td><td>' + (z[0] ? nf(v, 2) : '–') + '</td><td class="p-' + (z[0] ? tone(p) : '') + '">' + (z[0] ? pc(p) : '–') + '</td><td>' + (!z[0] ? '' : v >= k.ct ? '<span class="over">Vượt ' + nf(v - k.ct, 2) + '</span>' : nf(k.ct - v, 2)) + '</td>'; }
  if (k.t === 'rate'){ var r = z[0] ? z[1] / z[0] : 0; return '<td class="sep">' + nf(z[0]) + '</td><td>' + nf(z[1]) + '</td><td><b>' + (z[0] ? pc(r) : '–') + '</b></td><td>' + nf(Math.max(0, z[0] - z[1])) + ' KH chưa mua</td>'; }
  var p2 = z[0] ? z[1] / z[0] : 0, t = isLive && prog ? tone(p2 / prog) : tone(p2), cl = z[0] - z[1];
  return '<td class="sep">' + nf2(z[0]) + '</td><td>' + nf2(z[1]) + '</td><td class="p-' + (z[0] ? t : '') + '">' + (z[0] ? pc(p2) : '–') + '</td><td>' + (!z[0] ? '' : cl > 0 ? nf2(cl) : '<span class="over">Vượt ' + nf2(-cl) + '</span>') + '</td>';
}
function pctTone(k, z, isLive, prog){
  if (!z || !z[0]) return ['–', ''];
  if (k.t === 'lppc'){ var v = z[1] / z[0]; return [nf(v, 2), tone(v / k.ct)]; }
  var p = z[1] / z[0];
  if (k.t === 'rate') return [pc(p), ''];
  return [pc(p), isLive && prog ? tone(p / prog) : tone(p)];
}
function detailHtml(M, rep, V, live, pace){
  window.__kqDet = window.__kqDet || {}; window.__kqHm = window.__kqHm || {};
  var isN = V === 'nganh', NK = { t: 'cnt', flow: 1 };
  var items = isN ? [['ALL', 'Tổng ngành']].concat(CATS).map(function(c){ return { id: c[0], n: c[1], k: NK }; }) : KPIS.map(function(k, i){ return { id: String(i), n: k.n, k: k }; });
  var reps = M.reps;
  var get = function(it, m, names){
    if (!isN && !m.has) return null;
    var s = [0, 0];
    names.forEach(function(n){
      if (isN){ (it.id === 'ALL' ? CATS.map(function(c){ return c[0]; }) : [it.id]).forEach(function(c){ s[0] += m.get(n, 'sellout' + c + 'Target'); s[1] += m.get(n, 'sellout' + c + 'Actual'); }); }
      else { it.k.b.forEach(function(f){ s[0] += m.get(n, f); }); it.k.a.forEach(function(f){ s[1] += m.get(n, f); }); }
    });
    return s;
  };
  items = items.filter(function(it){ return M.months.some(function(m){ var z = get(it, m, reps); return z && (z[0] || z[1]); }); });
  var sel = items.filter(function(it){ return it.id === window.__kqDet[V]; })[0] || items[0];
  var ents = [{ n: 'TEAM SS VĂN (' + reps.length + ' ĐDKD)', r: reps, team: 1 }].concat((rep ? [rep] : reps).map(function(n){ return { n: n, r: [n] }; }));
  var cls = ['m0', 'm1', 'm2'], mn = function(m){ return 'T' + (+m.key.slice(5)); };
  var PR = M.months.slice(1).map(function(m, i){ return [i, i + 1]; });
  var sub = function(c, a){ return '<th class="sep ' + c + '">' + a + '</th><th>TH</th><th>%</th><th>Còn lại</th>'; };
  var ctl = isN ? 'CT' : (sel.k.t === 'rate' ? 'Nền' : 'CT');
  var h1 = '<tr><th rowspan="2">ĐDKD</th>' + M.months.map(function(m, i){ return '<th colspan="4" class="sep ' + cls[i % 3] + '">' + m.label + (m.live && !DONE ? ' (đang chạy)' : '') + '</th>'; }).join('') + '<th colspan="4" class="sep m3">TỔNG 3 THÁNG</th>' + (PR.length ? '<th colspan="' + PR.length + '" class="sep m4">SO SÁNH TH</th>' : '') + '</tr>';
  var h2 = '<tr>' + M.months.map(function(m, i){ return sub(cls[i % 3], ctl); }).join('') + sub('m3', ctl) + PR.map(function(q, j){ return '<th class="' + (j ? '' : 'sep ') + 'm4">TH ' + mn(M.months[q[1]]) + '/' + mn(M.months[q[0]]) + '</th>'; }).join('') + '</tr>';
  var body = ents.map(function(e){
    var vals = M.months.map(function(m){ return get(sel, m, e.r); }), ok = vals.filter(Boolean);
    var tot = ok.reduce(function(a, z){ return [a[0] + z[0], a[1] + z[1]]; }, [0, 0]), tp = pace(M.months.map(function(m, i){ return vals[i] || [0, 0]; }));
    var cells = isN ? M.months.map(function(m, i){ return cell(vals[i][0], vals[i][1], m.live, M.prog).replace('<td>', '<td class="sep">'); }).join('') + cell(tot[0], tot[1], !!live, tp).replace('<td>', '<td class="sep">')
      : M.months.map(function(m, i){ return kpiCell(sel.k, vals[i], m.live, M.prog); }).join('') + kpiCell(sel.k, ok.length ? tot : null, !!live, sel.k.t === 'cnt' ? tp : 0);
    return '<tr' + (e.team ? ' class="team"' : '') + '><td>' + esc(e.n) + '</td>' + cells + PR.map(function(q, j){ return cmpCell(sel.k, vals[q[0]], vals[q[1]], M.months[q[1]].live, M.prog, j); }).join('') + '</tr>';
  }).join('');
  var chips = '<div class="chips">' + items.map(function(it){ return '<button type="button" data-kqd="' + esc(it.id) + '" class="' + (it === sel ? 'on' : '') + '">' + esc(it.n) + '</button>'; }).join('') + '</div>';
  var focusNote = !isN && sel.k.fk ? '<p style="margin:4px 0 0;font-size:12px;color:var(--mut)">' + M.months.map(function(m){ return mn(m) + ': ' + esc(m.focus[sel.k.fk] || '–'); }).join(' · ') + '</p>' : '';
  var p1 = '<div class="panel"><div class="head"><div><h3>CHI TIẾT 14 ĐDKD · ' + esc(sel.n.toUpperCase()) + '</h3><p>Chọn ' + (isN ? 'ngành' : 'chỉ số') + ' bên dưới · ' + (isN ? 'đơn vị triệu đồng' : sel.k.t === 'lppc' ? 'CT ' + nf(sel.k.ct, 1) + ' dòng/đơn, TH = dòng ÷ đơn' : sel.k.t === 'rate' ? 'Nền = ' + sel.k.bl + ', TH = ' + sel.k.al : 'đơn vị KH / đơn') + '</p>' + focusNote + '</div><button class="btn" type="button" id="kqDetEx">⇩ Xuất Excel</button></div>' + chips +
    '<div class="wrap"><table id="kqDetTbl"><thead>' + h1 + h2 + '</thead><tbody>' + body + '</tbody></table></div></div>';
  // ma trận % đạt
  var hmI = window.__kqHm[V]; if (hmI == null || hmI >= M.months.length) hmI = M.months.length - 1;
  var hm = M.months[hmI];
  var mchips = '<div class="chips">' + M.months.map(function(m, i){ return '<button type="button" data-kqh="' + i + '" class="' + (i === hmI ? 'on' : '') + '">' + m.label + (m.live && !DONE ? ' · đang chạy' : '') + '</button>'; }).join('') + '</div>';
  var mh = '<tr><th>ĐDKD</th>' + items.map(function(it){ return '<th style="white-space:normal;min-width:86px;text-align:center">' + esc(it.n) + '</th>'; }).join('') + '</tr>';
  var mb = ents.map(function(e){ return '<tr' + (e.team ? ' class="team"' : '') + '><td>' + esc(e.n) + '</td>' + items.map(function(it){ var r = pctTone(it.k, get(it, hm, e.r), hm.live, M.prog); return '<td style="text-align:center" class="' + (r[1] ? 'p-' + r[1] : '') + '">' + r[0] + '</td>'; }).join('') + '</tr>'; }).join('');
  var p2 = '<div class="panel"><div class="head"><div><h3>BẢNG NHIỆT % ĐẠT · ' + (isN ? 'NGÀNH HÀNG' : 'CHỈ SỐ KPI') + ' · ' + hm.label + '</h3><p>' + (isN ? '% = TH ÷ CT doanh số ngành' : '% = TH ÷ CT; LPPC ghi số dòng/đơn (màu so với CT); KH mua/MCP và ASO OFF/ON là tỷ lệ phủ, không tô màu') + (hm.live ? ' · tháng đang chạy tô màu so với tiến độ ' + pc(M.prog) : '') + '</p></div><button class="btn" type="button" id="kqHmEx">⇩ Xuất Excel</button></div>' + mchips +
    '<div class="wrap"><table id="kqHmTbl" style="min-width:' + (220 + items.length * 92) + 'px"><thead>' + mh + '</thead><tbody>' + mb + '</tbody></table></div></div>';
  return p1 + p2;
}
function bindDet(V, base){
  document.querySelectorAll('#kq3m [data-kqd]').forEach(function(x){ x.onclick = function(){ window.__kqDet[V] = x.getAttribute('data-kqd'); var y = window.scrollY; render(); window.scrollTo(0, y); }; });
  document.querySelectorAll('#kq3m [data-kqh]').forEach(function(x){ x.onclick = function(){ window.__kqHm[V] = +x.getAttribute('data-kqh'); var y = window.scrollY; render(); window.scrollTo(0, y); }; });
  var a = document.getElementById('kqDetEx'); if (a) a.onclick = function(){ exportTable(base + '_Chi_tiet_DDKD', '#kqDetTbl'); };
  var b = document.getElementById('kqHmEx'); if (b) b.onclick = function(){ exportTable(base + '_Bang_nhiet', '#kqHmTbl'); };
}

function cmpCell(k, a, b, isLive, prog, j){
  var sp = j ? '' : ' class="sep"';
  if (!a || !b) return '<td' + sp + ' style="text-align:center;color:var(--mut)">Thiếu dữ liệu</td>';
  var va = k.t === 'lppc' ? (a[0] ? a[1] / a[0] : 0) : a[1], vb = k.t === 'lppc' ? (b[0] ? b[1] / b[0] : 0) : b[1];
  if (!va) return '<td' + sp + '>–</td>';
  var r = vb / va, adj = isLive && prog && k.flow ? vb / (va * prog) : null, t = isLive && k.t !== 'lppc' && !k.flow ? '' : tone(adj != null ? adj : r);
  return '<td class="' + (j ? '' : 'sep ') + (t ? 'p-' + t : '') + '">' + pc(r) + (adj != null ? '<div style="font-weight:600;font-size:11px">theo tiến độ ' + pc(adj) + '</div>' : '') + '</td>';
}
function renderX(root, M, rep, V){
  var scope = rep ? [rep] : M.reps, live = M.months.filter(function(m){ return m.live; })[0];
  var sumF = function(m, fs){ var s = 0; scope.forEach(function(n){ fs.forEach(function(f){ s += m.get(n, f); }); }); return s; };
  var cls = ['m0', 'm1', 'm2'], title = 'KQ ' + M.months.map(function(m){ return 'T' + (+m.key.slice(5)); }).join(', ');
  var miss = M.months.filter(function(m){ return !m.has; }).map(function(m){ return m.label; });
  var pace = function(vals){ var c = 0, e = 0; M.months.forEach(function(m, i){ var z = vals[i]; c += z[0]; e += z[0] * (m.live ? M.prog : 1); }); return c ? e / c : 1; };
  var h1 = '<tr><th rowspan="2">' + (V === 'nganh' ? 'Ngành hàng' : 'Chỉ số') + '</th>' + M.months.map(function(m, i){ return '<th colspan="4" class="sep ' + cls[i % 3] + '">' + m.label + (m.live && !DONE ? ' (đang chạy · ' + M.el + '/' + M.wd + ' ngày)' : '') + '</th>'; }).join('') + '<th colspan="4" class="sep m3">TỔNG 3 THÁNG</th></tr>';
  var sub = function(c, a, b){ return '<th class="sep ' + c + '">' + a + '</th><th>' + b + '</th><th>%</th><th>Còn lại</th>'; };
  var body = '', rows = [], ins = [];
  if (V === 'nganh'){
    var h2 = '<tr>' + M.months.map(function(m, i){ return sub(cls[i % 3], 'CT', 'TH'); }).join('') + sub('m3', 'CT', 'TH') + '</tr>';
    var all = [['ALL', 'TỔNG NGÀNH']].concat(CATS);
    all.forEach(function(c){
      var vals = M.months.map(function(m){ if (c[0] === 'ALL') return CATS.reduce(function(a, k){ return [a[0] + sumF(m, ['sellout' + k[0] + 'Target']), a[1] + sumF(m, ['sellout' + k[0] + 'Actual'])]; }, [0, 0]); return [sumF(m, ['sellout' + c[0] + 'Target']), sumF(m, ['sellout' + c[0] + 'Actual'])]; });
      if (!vals.some(function(z){ return z[0] || z[1]; })) return;
      var tot = vals.reduce(function(a, z){ return [a[0] + z[0], a[1] + z[1]]; }, [0, 0]);
      rows.push({ n: c[1], vals: vals, tot: tot });
      body += '<tr' + (c[0] === 'ALL' ? ' class="team"' : '') + '><td>' + esc(c[1]) + '</td>' + M.months.map(function(m, i){ return cell(vals[i][0], vals[i][1], m.live, M.prog).replace('<td>', '<td class="sep">'); }).join('') + cell(tot[0], tot[1], !!live, pace(vals)).replace('<td>', '<td class="sep">') + '</tr>';
    });
    var cr = rows.filter(function(r){ return r.n !== 'TỔNG NGÀNH'; });
    var done = M.months.filter(function(m){ return !m.live; });
    if (done.length){
      var li = M.months.indexOf(done[done.length - 1]), lm = done[done.length - 1];
      var srt = cr.filter(function(r){ return r.vals[li][0]; }).sort(function(a, b){ return b.vals[li][1] / b.vals[li][0] - a.vals[li][1] / a.vals[li][0]; });
      if (srt.length) ins.push(lm.label + ': ngành cao nhất <b>' + esc(srt[0].n) + ' ' + pc(srt[0].vals[li][1] / srt[0].vals[li][0]) + '</b>, thấp nhất <b>' + esc(srt[srt.length - 1].n) + ' ' + pc(srt[srt.length - 1].vals[li][1] / srt[srt.length - 1].vals[li][0]) + '</b>');
      var both = cr.filter(function(r){ return done.every(function(m){ var z = r.vals[M.months.indexOf(m)]; return z[0] && z[1] < z[0]; }); });
      if (both.length) ins.push('Chưa đạt cả ' + done.length + ' tháng đã chốt: <b>' + both.map(function(r){ return esc(r.n); }).join(', ') + '</b>');
    }
    if (live && M.prog){
      var ix = M.months.indexOf(live), lag = cr.filter(function(r){ var z = r.vals[ix]; return z[0] && z[1] / z[0] < M.prog * 0.8; });
      if (lag.length) ins.push(live.label + ' đang chậm hơn 80% tiến độ (' + pc(M.prog) + '): <b>' + lag.map(function(r){ return esc(r.n) + ' ' + pc(r.vals[ix][1] / r.vals[ix][0]); }).join(', ') + '</b>');
    }
  } else {
    var PR = M.months.slice(1).map(function(m, i){ return [i, i + 1]; });
    var mn = function(m){ return 'T' + (+m.key.slice(5)); };
    var h2 = '<tr>' + M.months.map(function(m, i){ return sub(cls[i % 3], 'CT / Nền', 'TH'); }).join('') + sub('m3', 'CT / Nền', 'TH') + PR.map(function(q, j){ return '<th class="' + (j ? '' : 'sep ') + 'm4">TH ' + mn(M.months[q[1]]) + '/' + mn(M.months[q[0]]) + '</th>'; }).join('') + '</tr>';
    if (PR.length) h1 = h1.replace(/<\/tr>$/, '<th colspan="' + PR.length + '" class="sep m4">SO SÁNH TH</th></tr>');
    h2 = h2.replace(/<th>Còn lại<\/th>/g, '<th>Còn lại</th>');
    KPIS.forEach(function(k){
      var vals = M.months.map(function(m){ return m.has ? [sumF(m, k.b), sumF(m, k.a)] : null; });
      var ok = vals.filter(Boolean), tot = ok.reduce(function(a, z){ return [a[0] + z[0], a[1] + z[1]]; }, [0, 0]);
      var kc = function(z, isLive, prog){ return kpiCell(k, z, isLive, prog); };
      var tp = pace(M.months.map(function(m, i){ return vals[i] || [0, 0]; }));
      var lab = esc(k.n) + (k.fk ? '<div style="font-weight:400;font-size:11px;color:var(--mut);white-space:normal;min-width:180px">' + M.months.map(function(m){ return 'T' + (+m.key.slice(5)) + ': ' + esc(m.focus[k.fk] || '–'); }).join('<br>') + '</div>' : '') + (k.t === 'rate' ? '<div style="font-weight:400;font-size:11px;color:var(--mut)">Nền = ' + k.bl + ' · TH = ' + k.al + '</div>' : k.t === 'lppc' ? '<div style="font-weight:400;font-size:11px;color:var(--mut)">CT ' + nf(k.ct, 1) + ' dòng/đơn</div>' : '');
      body += '<tr><td style="white-space:normal;min-width:180px">' + lab + '</td>' + M.months.map(function(m, i){ return kc(vals[i], m.live, M.prog); }).join('') + kc(ok.length ? tot : null, !!live, k.t === 'cnt' ? tp : 0) + PR.map(function(q, j){ return cmpCell(k, vals[q[0]], vals[q[1]], M.months[q[1]].live, M.prog, j); }).join('') + '</tr>';
      rows.push({ k: k, vals: vals, tot: tot });
    });
    var done = M.months.filter(function(m){ return !m.live && m.has; });
    if (done.length){
      var lm = done[done.length - 1], li = M.months.indexOf(lm);
      var red = rows.filter(function(r){ var z = r.vals[li]; if (!z || !z[0] || r.k.t === 'rate') return false; var p = r.k.t === 'lppc' ? (z[1] / z[0]) / r.k.ct : z[1] / z[0]; return p < 0.8; });
      var grn = rows.filter(function(r){ var z = r.vals[li]; if (!z || !z[0] || r.k.t === 'rate') return false; var p = r.k.t === 'lppc' ? (z[1] / z[0]) / r.k.ct : z[1] / z[0]; return p >= 1; });
      ins.push(lm.label + ': đạt ≥100% <b>' + grn.length + '/' + rows.filter(function(r){ return r.k.t !== 'rate'; }).length + ' chỉ số</b>' + (red.length ? ' · dưới 80%: <b>' + red.map(function(r){ return esc(r.k.n); }).join(', ') + '</b>' : ''));
      var kh = rows[0].vals.map(function(z, i){ return z && z[0] ? M.months[i].label + ' ' + pc(z[1] / z[0]) : null; }).filter(Boolean);
      if (kh.length) ins.push('KH mua / MCP: <b>' + kh.join(' → ') + '</b>');
    }
    if (live && live.has && M.prog){
      var ix = M.months.indexOf(live), lag = rows.filter(function(r){ var z = r.vals[ix]; return r.k.t === 'cnt' && z && z[0] && z[1] / z[0] < M.prog * 0.8; });
      if (lag.length) ins.push(live.label + ' chậm hơn 80% tiến độ (' + pc(M.prog) + '): <b>' + lag.map(function(r){ return esc(r.k.n) + ' ' + pc(r.vals[ix][1] / r.vals[ix][0]); }).join(', ') + '</b>');
    }
  }
  var nm = V === 'nganh' ? 'NGÀNH HÀNG' : 'CHỈ SỐ KPI';
  var det = detailHtml(M, rep, V, live, pace);
  root.innerHTML = '<section id="kq3m"><div class="hero"><div><small>SALES INTELLIGENCE · ' + esc(rep ? rep.toUpperCase() : 'TEAM SS VĂN (' + M.reps.length + ' ĐDKD)') + '</small><h2>' + esc(title) + ' · ' + nm + '</h2>' + seg(V) +
    '<p>' + (V === 'nganh' ? 'Doanh số theo ngành hàng (triệu đồng): CT, TH, % đạt, còn lại từng tháng và cộng 3 tháng.' : 'So sánh các chỉ số KPI theo tháng: ASO, PC, LPPC, Quầy ON Tea365, Trận Vàng, Trận Xanh.') + ' Chọn ĐDKD ở bộ lọc để xem riêng từng người.</p></div></div>' +
    (ins.length ? '<div class="insight">💡 ' + ins.join('<br>') + '</div>' : '') +
    (miss.length ? '<div class="insight" style="background:#fff4d6;border-color:#f1d48a">Thiếu dữ liệu chỉ số cho: ' + miss.join(', ') + '</div>' : '') +
    '<div class="panel"><div class="head"><div><h3>' + nm + ' THEO THÁNG</h3><p>' + (V === 'nganh' ? 'Đơn vị: triệu đồng · Còn lại = CT − TH' : 'Đơn vị: KH / đơn / dòng · Tổng 3 tháng = cộng dồn CT và TH 3 tháng; LPPC = tổng dòng ÷ tổng đơn') + '</p></div><button class="btn" type="button" id="kqExport">⇩ Xuất Excel</button></div>' +
    '<div class="wrap"><table><thead>' + h1 + h2 + '</thead><tbody>' + body + '</tbody></table></div>' +
    '<div class="note">' + (V === 'nganh' ? 'Nguồn: sheet KPI THÁNG — các cột Sell-out theo ngành CT/TH. Tổng ngành = cộng CT/TH các ngành, có thể lệch nhẹ so với CT doanh số tổng ở tab Doanh số.' : 'Công thức: KH mua/MCP = KH có đơn ÷ tổng MCP; ASO OFF/ON = KH OFF/ON có đơn ÷ MCP OFF/ON (tỷ lệ phủ, không tô màu); ASO ON+OFF, PC, Quầy ON Tea365, Trận Vàng/Xanh = TH ÷ CT; LPPC = số dòng ÷ số đơn, % = LPPC ÷ CT (4,7 OFF và trừ Meat & Bia; 3,8 Meat). Trận Vàng/Xanh mỗi tháng là chương trình khác nhau (ghi dưới tên chỉ số). So sánh TH = TH tháng sau ÷ TH tháng trước (LPPC so sánh số dòng/đơn); với tháng đang chạy, PC có thêm dòng "theo tiến độ" = TH tháng này ÷ (TH tháng trước × tiến độ thời gian) và tô màu theo dòng này; các chỉ số đếm KH (ASO, Tea365, Trận Vàng/Xanh) cộng dồn theo KH nên giữa tháng chỉ ghi số thực tế, chưa tô màu. Riêng KH mua/MCP và ASO OFF/ON so sánh số KH mua.') +
    ' Màu: xanh ≥100%, vàng 80–99%, đỏ &lt;80%; tháng đang chạy so với tiến độ thời gian ' + pc(M.prog) + '.</div></div>' + det + '</section>';
  bindSeg(); bindDet(V, title + '_' + (V === 'nganh' ? 'Nganh_hang' : 'Chi_so_KPI'));
  var ex = document.getElementById('kqExport'); if (ex) ex.onclick = function(){ exportTable(title + '_' + (V === 'nganh' ? 'Nganh_hang' : 'Chi_so_KPI') + (rep ? '_' + rep.replace(/\s+/g, '_') : '')); };
}
function exportTable(name, sel){
  var go = function(){ var t = document.querySelector(sel || '#kq3m table'), wb = XLSX.utils.table_to_book(t, { sheet: 'KQ 3 thang', raw: true }); XLSX.writeFile(wb, name.replace(/[ ,]+/g, '_') + '.xlsx'); };
  if (window.XLSX && XLSX.utils) return go();
  var s = document.createElement('script'); s.src = 'xlsx.full.min.js'; s.onload = go; document.head.appendChild(s);
}

function exportXlsx(M, reps, team, teamTot, sumRep, rep, title){
  var go = function(){
    var hdr1 = ['ĐDKD'], hdr2 = [''];
    M.months.forEach(function(m){ hdr1.push(m.label + (m.live && !DONE ? ' (đang chạy)' : ''), '', '', ''); hdr2.push('CT (Tr)', 'TH (Tr)', '%', 'Còn lại (Tr)'); });
    hdr1.push('Tổng ' + M.months.length + ' tháng' + (M.tfl || ''), '', '', ''); hdr2.push('CT (Tr)', 'TH (Tr)', '%', 'Còn lại (Tr)');
    var r = function(z){ return [+(z[0] / 1e6).toFixed(1), +(z[1] / 1e6).toFixed(1), z[0] ? +(z[1] / z[0]).toFixed(4) : 0, +((z[0] - z[1]) / 1e6).toFixed(1)]; };
    var rows = [hdr1, hdr2];
    if (!rep) rows.push(['TEAM SS VĂN'].concat([].concat.apply([], team.map(r))).concat(r(teamTot)));
    reps.forEach(function(n){ rows.push([n].concat([].concat.apply([], M.months.map(function(m){ return r(m.data[n] || [0, 0]); }))).concat(r(sumRep(n)))); });
    var ws = XLSX.utils.aoa_to_sheet(rows), wb = XLSX.utils.book_new();
    ws['!merges'] = M.months.map(function(m, i){ return { s: { r: 0, c: 1 + i * 4 }, e: { r: 0, c: 4 + i * 4 } }; }).concat([{ s: { r: 0, c: 1 + M.months.length * 4 }, e: { r: 0, c: 4 + M.months.length * 4 } }]);
    XLSX.utils.book_append_sheet(wb, ws, 'KQ');
    XLSX.writeFile(wb, 'KQ_' + M.months.map(function(m){ return 'T' + (+m.key.slice(5)); }).join('_') + '_Doanh_so' + (rep ? '_' + rep.replace(/\s+/g, '_') : '') + '.xlsx');
  };
  if (window.XLSX && XLSX.utils) return go();
  var s = document.createElement('script'); s.src = 'xlsx.full.min.js'; s.onload = go; s.onerror = function(){ alert('Không tải được thư viện Excel.'); }; document.head.appendChild(s);
}

function install(){
  var nav = document.getElementById('nav'); if (!nav || !window.KQ_HIST) return;
  var btn = nav.querySelector('[data-view="kq3m"]');
  if (!btn){
    var M = model(); var lbl = 'KQ ' + M.months.map(function(m){ return 'T' + (+m.key.slice(5)); }).join(',').replace(/,T/g, ',');
    btn = document.createElement('button'); btn.className = 'nav-item'; btn.setAttribute('data-view', 'kq3m');
    btn.innerHTML = '<span><svg viewBox="0 0 24 24"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg></span>' + esc(lbl);
    var anchor = nav.querySelector('[data-view="tranxanh"]') || nav.querySelector('[data-view="daily"]');
    if (anchor && anchor.nextSibling) nav.insertBefore(btn, anchor.nextSibling); else nav.appendChild(btn);
  }
  if (btn.dataset.kqBound) return; btn.dataset.kqBound = '1';
  btn.addEventListener('click', function(e){
    e.preventDefault(); e.stopPropagation();
    nav.querySelectorAll('.nav-item').forEach(function(x){ x.classList.remove('active'); }); btn.classList.add('active');
    window.__kqActive = true; var t = document.getElementById('pageTitle'); if (t) t.textContent = btn.textContent.trim();
    render(); try { window.scrollTo(0, 0); } catch(e){}
  });
  nav.addEventListener('click', function(e){ var b = e.target.closest && e.target.closest('.nav-item'); if (b && b !== btn) window.__kqActive = false; }, true);
  var rf = document.getElementById('repFilter'); if (rf) rf.addEventListener('change', function(){ if (window.__kqActive) setTimeout(render, 30); });
  var rs = document.getElementById('resetFilters'); if (rs) rs.addEventListener('click', function(){ if (window.__kqActive) setTimeout(render, 30); });
  if (/#kq/i.test(location.hash)) btn.click();
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', install); else install();
setTimeout(install, 900);
})();
