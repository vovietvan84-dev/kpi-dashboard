/* Tab KQ 3 THÁNG — doanh số CT / TH / % / Còn lại theo từng tháng + tổng 3 tháng, 14 ĐDKD + Team.
   Tháng đã khóa: window.KQ_HIST (src/kq-hist.json). Tháng đang theo dõi: KPI_DATA (sheet KPI THÁNG). */
(function(){
'use strict';
if (window.__kqInstalled || window.__KPI_ARCHIVE) return; window.__kqInstalled = true;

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
  '#kq3m th.m0{background:#e8eefc}#kq3m th.m1{background:#e9f6ee}#kq3m th.m2{background:#fff3df}#kq3m th.m3{background:#efe8fb}' +
  '#kq3m td:first-child,#kq3m th:first-child{position:sticky;left:0;text-align:left;background:var(--card);z-index:1;font-weight:600}#kq3m thead th:first-child{z-index:3;background:#f6f3f0}' +
  '#kq3m td.sep,#kq3m th.sep{border-left:2px solid #e3ddd8}#kq3m tr.team td{background:#fbf7f3;font-weight:800}#kq3m tr.team td:first-child{background:#fbf7f3}' +
  '#kq3m .p-good{background:#e4f6ea;color:var(--g);font-weight:800}#kq3m .p-watch{background:#fff4d6;color:#9a6a00;font-weight:800}#kq3m .p-bad{background:#fde6e6;color:var(--r);font-weight:800}' +
  '#kq3m .over{color:var(--g);font-weight:700}#kq3m .note{font-size:12px;color:var(--mut);line-height:1.6;margin-top:10px}' +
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
  var M = model(), rep = curRep();
  if (!M.months.length){ root.innerHTML = '<section id="kq3m"><div class="hero"><div><h2>KQ 3 THÁNG</h2><p>Thiếu dữ liệu.</p></div></div></section>'; return; }
  var reps = rep ? M.reps.filter(function(n){ return n === rep; }) : M.reps;
  var live = M.months.filter(function(m){ return m.live; })[0];
  var pace = function(vals){ var c = 0, e = 0; M.months.forEach(function(m, i){ var z = vals[i] || [0, 0]; c += z[0]; e += z[0] * (m.live ? M.prog : 1); }); return c ? e / c : 1; };
  var sumRep = function(n){ var c = 0, t = 0; M.months.forEach(function(m){ var z = m.data[n] || [0, 0]; c += z[0]; t += z[1]; }); return [c, t]; };
  var team = M.months.map(function(m){ var c = 0, t = 0; M.reps.forEach(function(n){ var z = m.data[n] || [0, 0]; c += z[0]; t += z[1]; }); return [c, t]; });
  var teamTot = team.reduce(function(a, z){ return [a[0] + z[0], a[1] + z[1]]; }, [0, 0]);
  var title = 'KQ ' + M.months.map(function(m){ return 'T' + (+m.key.slice(5)); }).join(', ');
  // thẻ
  var cards = M.months.map(function(m, i){ var z = rep ? (m.data[rep] || [0, 0]) : team[i], p = z[0] ? z[1] / z[0] : 0, t = m.live && M.prog ? tone(p / M.prog) : tone(p);
    return '<div class="card ' + t + '"><span>' + m.label + (m.live ? ' · đang chạy' : ' · đã chốt') + '</span><strong>' + pc(p) + '</strong><small>TH ' + tr(z[1]) + ' / CT ' + tr(z[0]) + ' Tr' + (m.live ? '<br>Tiến độ thời gian ' + pc(M.prog) + ' (' + M.el + '/' + M.wd + ' ngày)' : '<br>' + (z[1] >= z[0] ? 'Vượt ' + tr(z[1] - z[0]) + ' Tr' : 'Thiếu ' + tr(z[0] - z[1]) + ' Tr')) + '</small><div class="bar"><i style="width:' + Math.min(100, p * 100).toFixed(1) + '%"></i></div></div>'; }).join('');
  var zt = rep ? sumRep(rep) : teamTot, pt = zt[0] ? zt[1] / zt[0] : 0, pv = pace(rep ? M.months.map(function(m){ return m.data[rep] || [0, 0]; }) : team);
  cards += '<div class="card ' + tone(pv ? pt / pv : pt) + '"><span>Tổng 3 tháng</span><strong>' + pc(pt) + '</strong><small>TH ' + tr(zt[1]) + ' / CT ' + tr(zt[0]) + ' Tr<br>Còn lại ' + tr(Math.max(0, zt[0] - zt[1])) + ' Tr' + (live ? ' · cần đạt tới nay ' + pc(pv) : '') + '</small><div class="bar"><i style="width:' + Math.min(100, pt * 100).toFixed(1) + '%"></i></div></div>';
  // nhận định
  var ins = '';
  if (!rep && M.months.length >= 2){
    var done = M.months.filter(function(m){ return !m.live; });
    var miss = M.reps.filter(function(n){ return done.every(function(m){ var z = m.data[n] || [0, 0]; return z[0] && z[1] < z[0]; }); });
    var hit = M.reps.filter(function(n){ return done.every(function(m){ var z = m.data[n] || [0, 0]; return z[0] && z[1] >= z[0]; }); });
    ins = '<div class="insight">💡 ' + done.map(function(m){ var i = M.months.indexOf(m), z = team[i]; return 'Team ' + m.label + ' đạt <b>' + pc(z[0] ? z[1] / z[0] : 0) + '</b>'; }).join(' · ') +
      '. Đạt CT doanh số cả ' + done.length + ' tháng đã chốt: <b>' + hit.length + '/' + M.reps.length + ' ĐDKD</b>' + (miss.length ? ' · chưa đạt cả ' + done.length + ' tháng: <b>' + miss.map(esc).join(', ') + '</b>' : '') + '.</div>';
  }
  // bảng
  var cls = ['m0', 'm1', 'm2'];
  var h1 = '<tr><th rowspan="2">ĐDKD</th>' + M.months.map(function(m, i){ return '<th colspan="4" class="sep ' + cls[i % 3] + '">' + m.label + (m.live ? ' (đang chạy · ' + M.el + '/' + M.wd + ' ngày)' : '') + '</th>'; }).join('') + '<th colspan="4" class="sep m3">TỔNG 3 THÁNG</th></tr>';
  var sub = '<th class="sep">CT</th><th>TH</th><th>%</th><th>Còn lại</th>';
  var h2 = '<tr>' + M.months.map(function(m, i){ return sub.replace('<th class="sep">', '<th class="sep ' + cls[i % 3] + '">'); }).join('') + sub.replace('<th class="sep">', '<th class="sep m3">') + '</tr>';
  var row = function(name, vals, tot, isTeam){
    return '<tr' + (isTeam ? ' class="team"' : '') + '><td>' + esc(name) + '</td>' + M.months.map(function(m, i){ var z = vals[i]; return cell(z[0], z[1], m.live, M.prog).replace('<td>', '<td class="sep">'); }).join('') + cell(tot[0], tot[1], !!live, pace(vals)).replace('<td>', '<td class="sep">') + '</tr>';
  };
  var body = (!rep ? row('TEAM SS VĂN (' + M.reps.length + ' ĐDKD)', team, teamTot, true) : '') +
    reps.map(function(n){ return row(n, M.months.map(function(m){ return m.data[n] || [0, 0]; }), sumRep(n), false); }).join('');
  root.innerHTML = '<section id="kq3m"><div class="hero"><div><small>SALES INTELLIGENCE · ' + esc(rep ? rep.toUpperCase() : 'TEAM SS VĂN') + '</small><h2>' + esc(title) + ' · DOANH SỐ</h2><p>Chỉ tiêu, thực hiện, % đạt và còn lại theo từng tháng và cộng dồn 3 tháng (triệu đồng). Tháng đã chốt lấy số khóa từ file Tracking KPI từng tháng; tháng đang chạy cập nhật theo file mới nhất.</p></div></div>' +
    '<div class="cards">' + cards + '</div>' + ins +
    '<div class="panel"><div class="head"><div><h3>KẾT QUẢ THEO ĐDKD</h3><p>Đơn vị: triệu đồng · Còn lại = CT − TH</p></div><button class="btn" type="button" id="kqExport">⇩ Xuất Excel</button></div>' +
    '<div class="wrap"><table><thead>' + h1 + h2 + '</thead><tbody>' + body + '</tbody></table></div>' +
    '<div class="note">Nguồn: sheet KPI THÁNG — cột Doanh số bán ra CT/TH. ' + M.months.map(function(m){ return m.label + (m.live ? ': file đang theo dõi' : ': ' + esc(((window.KQ_HIST.months || {})[m.key] || {}).source || 'đã khóa')); }).join(' · ') +
    '.<br>Màu % tháng đã chốt: xanh ≥100%, vàng 80–99%, đỏ &lt;80%. Tháng đang chạy so với tiến độ thời gian ' + pc(M.prog) + ': xanh ≥ tiến độ, vàng 80–99% tiến độ, đỏ &lt;80% tiến độ. Tổng 3 tháng gồm cả tháng đang chạy nên màu so với mức cần đạt tới nay = (CT các tháng đã chốt + CT tháng đang chạy × tiến độ) ÷ tổng CT.</div></div></section>';
  var ex = document.getElementById('kqExport'); if (ex) ex.onclick = function(){ exportXlsx(M, reps, team, teamTot, sumRep, rep, title); };
}

function exportXlsx(M, reps, team, teamTot, sumRep, rep, title){
  var go = function(){
    var hdr1 = ['ĐDKD'], hdr2 = [''];
    M.months.forEach(function(m){ hdr1.push(m.label + (m.live ? ' (đang chạy)' : ''), '', '', ''); hdr2.push('CT (Tr)', 'TH (Tr)', '%', 'Còn lại (Tr)'); });
    hdr1.push('Tổng 3 tháng', '', '', ''); hdr2.push('CT (Tr)', 'TH (Tr)', '%', 'Còn lại (Tr)');
    var r = function(z){ return [+(z[0] / 1e6).toFixed(1), +(z[1] / 1e6).toFixed(1), z[0] ? +(z[1] / z[0]).toFixed(4) : 0, +((z[0] - z[1]) / 1e6).toFixed(1)]; };
    var rows = [hdr1, hdr2];
    if (!rep) rows.push(['TEAM SS VĂN'].concat([].concat.apply([], team.map(r))).concat(r(teamTot)));
    reps.forEach(function(n){ rows.push([n].concat([].concat.apply([], M.months.map(function(m){ return r(m.data[n] || [0, 0]); }))).concat(r(sumRep(n)))); });
    var ws = XLSX.utils.aoa_to_sheet(rows), wb = XLSX.utils.book_new();
    ws['!merges'] = M.months.map(function(m, i){ return { s: { r: 0, c: 1 + i * 4 }, e: { r: 0, c: 4 + i * 4 } }; }).concat([{ s: { r: 0, c: 1 + M.months.length * 4 }, e: { r: 0, c: 4 + M.months.length * 4 } }]);
    XLSX.utils.book_append_sheet(wb, ws, 'KQ 3 thang');
    XLSX.writeFile(wb, title.replace(/[ ,]+/g, '_') + '_Doanh_so' + (rep ? '_' + rep.replace(/\s+/g, '_') : '') + '.xlsx');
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
