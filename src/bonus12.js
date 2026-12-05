/* Tab BONUS ĐDKD dạng chung — đọc nguyên khối sheet Bonus (T11_DATA.bonus2) nên tự theo chương trình từng tháng. */
(function(){
'use strict';
var CSS = '#bn12{--g:#0f9d58;--y:#c98a00;--r:#c62828;--ink:#1d1b19;--mut:#6b6560;--line:#e3ddd8;--card:#fff;max-width:1560px;margin:0 auto;padding:4px 0 90px;color:var(--ink)}#bn12 *{box-sizing:border-box}' +
  '#bn12 .hero{background:linear-gradient(120deg,#7a2e00,#c2410c 55%,#f97316);color:#fff;border-radius:20px;padding:20px 24px;box-shadow:0 10px 28px rgba(194,65,12,.25)}#bn12 .hero small{letter-spacing:.12em;font-weight:700;opacity:.85;font-size:11px}#bn12 .hero h2{margin:6px 0 4px;font-size:26px;color:#fff}#bn12 .hero p{margin:0;opacity:.92;font-size:13px;line-height:1.5;color:#fff}' +
  '#bn12 .stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:10px;margin-top:14px}#bn12 .stats div{background:rgba(255,255,255,.14);border-radius:14px;padding:10px 14px}#bn12 .stats span{display:block;font-size:11px;font-weight:700;opacity:.9}#bn12 .stats b{display:block;font-size:22px;margin-top:4px;color:#fff}' +
  '#bn12 .cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:12px;margin:16px 0}#bn12 .card{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:13px 15px;cursor:pointer;text-align:left;font:inherit;color:inherit}#bn12 .card.on{border:2px solid #c2410c;box-shadow:0 6px 18px rgba(194,65,12,.15)}' +
  '#bn12 .card span{display:block;font-size:11px;font-weight:800;color:var(--mut);text-transform:uppercase;line-height:1.35;min-height:30px}#bn12 .card strong{display:block;font-size:24px;margin:6px 0 2px}#bn12 .card small{display:block;color:var(--mut);font-size:12px;line-height:1.5}#bn12 .card.good strong{color:var(--g)}#bn12 .card.watch strong{color:var(--y)}#bn12 .card.bad strong{color:var(--r)}' +
  '#bn12 .bar{height:6px;border-radius:9px;background:#eee;margin-top:8px;overflow:hidden}#bn12 .bar i{display:block;height:100%;background:#c2410c}' +
  '#bn12 .panel{background:var(--card);border:1px solid var(--line);border-radius:18px;padding:16px;margin-bottom:16px}#bn12 .head{display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;align-items:flex-start;margin-bottom:10px}#bn12 .head h3{margin:0;font-size:17px}#bn12 .head p{margin:3px 0 0;color:var(--mut);font-size:12px;line-height:1.5}' +
  '#bn12 .btn{border:0;background:#c2410c;color:#fff;border-radius:999px;padding:9px 14px;font:600 13px system-ui,Segoe UI,sans-serif;cursor:pointer}' +
  '#bn12 .rule{background:#fff7ed;border:1px solid #fed7aa;border-radius:12px;padding:10px 12px;font-size:13px;line-height:1.6;margin-bottom:10px}#bn12 .insight{background:#fff7ed;border:1px solid #fed7aa;border-radius:14px;padding:12px 14px;margin:0 0 16px;font-size:13px;line-height:1.65}#bn12 .insight b{color:#9a3412}' +
  '#bn12 .wrap{overflow:auto;-webkit-overflow-scrolling:touch;border:1px solid var(--line);border-radius:12px;max-height:75vh}' +
  '#bn12 table{border-collapse:separate;border-spacing:0;width:100%;font-size:13px}#bn12 th,#bn12 td{padding:8px;border-bottom:1px solid #eee7e1;text-align:right;white-space:nowrap}' +
  '#bn12 thead th{position:sticky;top:0;background:#fbeee4!important;color:#7a2e00!important;font-size:11px;text-transform:uppercase;z-index:2;white-space:normal;min-width:84px}' +
  '#bn12 td:first-child,#bn12 th:first-child{position:sticky;left:0;text-align:left;background:var(--card);z-index:1;font-weight:600;min-width:170px}#bn12 thead th:first-child{z-index:3}' +
  '#bn12 tr.team td{background:#fbf7f3;font-weight:800}#bn12 td.rw{background:#ecf8f0;font-weight:800;color:#0b6b3a}#bn12 td.tot{background:#fff1e6;font-weight:900;color:#9a3412}' +
  '#bn12 .p-good{background:#e4f6ea;color:var(--g);font-weight:800}#bn12 .p-watch{background:#fff4d6;color:#9a6a00;font-weight:800}#bn12 .p-bad{background:#fde6e6;color:var(--r);font-weight:800}' +
  '#bn12 .note{font-size:12px;color:var(--mut);line-height:1.6;margin-top:10px}' +
  '@media(max-width:720px){#bn12 .stats{grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}#bn12 .stats div{padding:8px}#bn12 .stats b{font-size:15px}#bn12 .stats span{font-size:10px}#bn12 .hero{padding:16px}#bn12 .hero h2{font-size:20px}#bn12 .cards{grid-template-columns:repeat(2,minmax(0,1fr))}#bn12 .card strong{font-size:19px}#bn12 table{font-size:12px}#bn12 td:first-child,#bn12 th:first-child{min-width:130px}}';

function esc(s){ return String(s == null ? '' : s).replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
function nf(v, d){ return new Intl.NumberFormat('vi-VN', {minimumFractionDigits: d || 0, maximumFractionDigits: d || 0}).format(Number(v) || 0); }
function pc(v){ return nf((Number(v) || 0) * 100, 1) + '%'; }
function tone(r){ return r >= 1 ? 'good' : r >= 0.8 ? 'watch' : 'bad'; }
function curRep(){ try { return (typeof state !== 'undefined' && state && state.rep) ? state.rep : ''; } catch(e){ return ''; } }
function isPct(l){ return /^%/.test(String(l).trim()); }
function isRw(l){ return /TH[ƯU]ỞNG|Thưởng/i.test(l) && !/ĐƠN GIÁ/i.test(l); }
function fmt(l, v){
  if (v == null || v === '') return '';
  if (typeof v !== 'number') return esc(v);
  if (isPct(l)) return pc(v);
  return nf(v, Math.abs(v) < 1000 && v % 1 ? 2 : 0);
}

function model(){
  var D = window.T11_DATA || {}, B = D.bonus2, M = D.meta || {};
  if (!B) return null;
  var mon = +(String(M.month || '').slice(5)) || 0;
  var progs = B.programs.map(function(p, i){
    var ct = -1, th = -1, pct = -1, rw = [];
    p.cols.forEach(function(l, j){ if (ct < 0 && /^CT/i.test(l)) ct = j; else if (th < 0 && ct >= 0 && /^TH/i.test(l)) th = j; if (pct < 0 && isPct(l)) pct = j; if (isRw(l)) rw.push(j); });
    var mm = /T(\d{1,2})\.\d{4}/.exec(p.name), old = mm && mon && +mm[1] !== mon;
    var total = /^TỔNG THƯỞNG/i.test(p.name);
    return { i: i, name: p.name, cols: p.cols, rule: p.rule, ct: ct, th: th, pct: pct, rw: rw, old: !!old, total: total };
  });
  return { B: B, progs: progs, prog: M.progress || 0, el: M.elapsed || 0, wd: M.workingDays || 0, label: M.label || '' };
}
function rwOf(P, v){ var s = 0; P.rw.forEach(function(j){ s += Number(v[P.i] && v[P.i][j]) || 0; }); return s; }

function render(){
  var root = document.getElementById('content'); if (!root) return;
  if (!document.getElementById('bn12-css')){ var st = document.createElement('style'); st.id = 'bn12-css'; st.textContent = CSS; document.head.appendChild(st); }
  var Mo = model(); if (!Mo) return;
  var rep = curRep(), rows = Mo.B.rows.filter(function(r){ return !rep || r.rep === rep; });
  var show = Mo.progs.filter(function(p){ return !p.old && !p.total; });
  var sheetTot = Mo.progs.filter(function(p){ return p.total; })[0], hidden = Mo.progs.filter(function(p){ return p.old; });
  var team = Mo.B.ss || { rep: 'SS', v: [] };
  var scopeV = rep ? (rows[0] || { v: [] }).v : team.v;
  var totalOf = function(v){ return show.reduce(function(a, p){ return a + rwOf(p, v); }, 0); };
  if (window.__bnSel == null || !show[window.__bnSel]) window.__bnSel = 0;
  var sel = show[window.__bnSel];
  // tổng quan
  var teamTot = totalOf(scopeV), nRw = Mo.B.rows.filter(function(r){ return totalOf(r.v) > 0; }).length;
  var cards = show.map(function(p, k){
    var v = scopeV[p.i] || [], ct = p.ct >= 0 ? Number(v[p.ct]) || 0 : 0, th = p.th >= 0 ? Number(v[p.th]) || 0 : 0, r = ct ? th / ct : (p.pct >= 0 ? Number(v[p.pct]) || 0 : 0);
    var t = Mo.prog ? tone(r / Mo.prog) : tone(r), rw = rwOf(p, v);
    return '<button type="button" class="card ' + (ct || p.pct >= 0 ? t : '') + (k === window.__bnSel ? ' on' : '') + '" data-bn="' + k + '"><span>' + esc(p.name) + '</span><strong>' + (ct || p.pct >= 0 ? pc(r) : '–') + '</strong><small>' +
      (ct ? 'TH ' + fmt('', th) + ' / CT ' + fmt('', ct) + '<br>' : '') + (p.rw.length ? 'Thưởng: <b>' + nf(rw) + ' đ</b>' : 'Không có cột thưởng') + '</small><div class="bar"><i style="width:' + Math.min(100, r * 100).toFixed(1) + '%"></i></div></button>';
  }).join('');
  // nhận định
  var ins = [];
  if (!rep){
    var lag = show.filter(function(p){ var v = team.v[p.i] || [], ct = p.ct >= 0 ? Number(v[p.ct]) || 0 : 0, th = p.th >= 0 ? Number(v[p.th]) || 0 : 0; return ct && Mo.prog && th / ct < Mo.prog * 0.8; });
    if (lag.length) ins.push('Chậm hơn 80% tiến độ (' + pc(Mo.prog) + '): <b>' + lag.map(function(p){ var v = team.v[p.i]; return esc(p.name.replace(/\s*-\s*T\d+\.\d{4}/, '')) + ' ' + pc((Number(v[p.th]) || 0) / (Number(v[p.ct]) || 1)); }).join(', ') + '</b>');
    var rk = Mo.B.rows.map(function(r){ return { r: r.rep, t: totalOf(r.v) }; }).sort(function(a, b){ return b.t - a.t; });
    ins.push(nRw + '/' + Mo.B.rows.length + ' ĐDKD đã có thưởng' + (rk[0] && rk[0].t ? ' · cao nhất <b>' + esc(rk[0].r) + ' ' + nf(rk[0].t) + ' đ</b>' : ''));
  }
  // bảng chi tiết chương trình
  var dh = '<tr><th>ĐDKD</th>' + sel.cols.map(function(l){ return '<th>' + esc(l) + '</th>'; }).join('') + '</tr>';
  var drow = function(name, v, isTeam){
    var a = v[sel.i] || [];
    return '<tr' + (isTeam ? ' class="team"' : '') + '><td>' + esc(name) + '</td>' + sel.cols.map(function(l, j){
      var x = a[j], c = '';
      if (j === sel.pct && typeof x === 'number'){ c = 'p-' + (Mo.prog ? tone(x / Mo.prog) : tone(x)); }
      else if (sel.rw.indexOf(j) >= 0) c = 'rw';
      return '<td class="' + c + '">' + fmt(l, x) + '</td>'; }).join('') + '</tr>';
  };
  var dbody = (!rep ? drow(team.rep + ' (' + Mo.B.rows.length + ' ĐDKD)', team.v, true) : '') + rows.map(function(r){ return drow(r.rep, r.v, false); }).join('');
  // bảng tổng hợp thưởng
  var rwProgs = show.filter(function(p){ return p.rw.length; });
  var sh = '<tr><th>ĐDKD</th>' + rwProgs.map(function(p){ return '<th>' + esc(p.name.replace(/^THƯỞNG\s*/i, '').replace(/\s*-\s*T\d+\.\d{4}/, '')) + '</th>'; }).join('') + (sheetTot ? '<th>' + esc(sheetTot.cols[0] || sheetTot.name) + ' (sheet)</th>' : '') + '<th>TỔNG CỘNG</th></tr>';
  var srow = function(name, v, isTeam){ return '<tr' + (isTeam ? ' class="team"' : '') + '><td>' + esc(name) + '</td>' + rwProgs.map(function(p){ var x = rwOf(p, v); return '<td class="' + (x ? 'rw' : '') + '">' + nf(x) + '</td>'; }).join('') + (sheetTot ? '<td>' + nf((v[sheetTot.i] || [])[0]) + '</td>' : '') + '<td class="tot">' + nf(totalOf(v)) + '</td></tr>'; };
  var sorted = rows.slice().sort(function(a, b){ return totalOf(b.v) - totalOf(a.v); });
  var sbody = (!rep ? srow(team.rep, team.v, true) : '') + sorted.map(function(r){ return srow(r.rep, r.v, false); }).join('');
  root.innerHTML = '<section id="bn12"><div class="hero"><small>BONUS ĐDKD · ' + esc(rep ? rep.toUpperCase() : 'TEAM SS VĂN') + '</small><h2>Bonus ' + esc(Mo.label) + '</h2><p>Lấy trực tiếp từ sheet Bonus của file Tracking KPI · ngày ' + Mo.el + '/' + Mo.wd + ' (tiến độ thời gian ' + pc(Mo.prog) + ').</p>' +
    '<div class="stats"><div><span>Tổng thưởng tạm tính</span><b>' + nf(teamTot) + ' đ</b></div><div><span>Chương trình tháng</span><b>' + show.length + '</b></div>' + (!rep ? '<div><span>ĐDKD đã có thưởng</span><b>' + nRw + '/' + Mo.B.rows.length + '</b></div>' : '') + '</div></div>' +
    '<div class="cards">' + cards + '</div>' + (ins.length ? '<div class="insight">💡 ' + ins.join('<br>') + '</div>' : '') +
    '<div class="panel"><div class="head"><div><h3>' + esc(sel.name) + '</h3><p>Chi tiết Team + ' + (rep ? esc(rep) : Mo.B.rows.length + ' ĐDKD') + ' · bấm thẻ chương trình ở trên để đổi</p></div><button class="btn" type="button" id="bnEx1">⇩ Xuất Excel</button></div>' +
    (sel.rule ? '<div class="rule"><b>Điều kiện:</b> ' + esc(sel.rule) + '</div>' : '') +
    '<div class="wrap"><table id="bnT1"><thead>' + dh + '</thead><tbody>' + dbody + '</tbody></table></div></div>' +
    '<div class="panel"><div class="head"><div><h3>TỔNG HỢP THƯỞNG THEO ĐDKD</h3><p>Đơn vị: đồng · xếp theo tổng cộng giảm dần</p></div><button class="btn" type="button" id="bnEx2">⇩ Xuất Excel</button></div>' +
    '<div class="wrap"><table id="bnT2"><thead>' + sh + '</thead><tbody>' + sbody + '</tbody></table></div>' +
    '<div class="note">TỔNG CỘNG = cộng các cột thưởng của từng chương trình trong sheet Bonus.' + (sheetTot ? ' Cột "' + esc(sheetTot.cols[0] || sheetTot.name) + ' (sheet)" giữ nguyên số trong file (' + esc(sheetTot.name) + ').' : '') +
    (hidden.length ? ' Ẩn chương trình của tháng khác còn trong sheet: ' + hidden.map(function(p){ return esc(p.name); }).join(', ') + '.' : '') +
    ' Màu cột %: so với tiến độ thời gian — xanh ≥ tiến độ, vàng 80–99% tiến độ, đỏ &lt;80% tiến độ. Thưởng là số tạm tính theo file, chốt theo kết quả cuối tháng.</div></div></section>';
  root.querySelectorAll('[data-bn]').forEach(function(b){ b.onclick = function(){ window.__bnSel = +b.getAttribute('data-bn'); var y = window.scrollY; render(); window.scrollTo(0, y); }; });
  var ex = function(id, nm){ var go = function(){ var wb = XLSX.utils.table_to_book(document.getElementById(id), { sheet: 'Bonus', raw: true }); XLSX.writeFile(wb, nm + '.xlsx'); };
    if (window.XLSX && XLSX.utils) return go(); var s = document.createElement('script'); s.src = 'xlsx.full.min.js'; s.onload = go; document.head.appendChild(s); };
  document.getElementById('bnEx1').onclick = function(){ ex('bnT1', 'Bonus_' + sel.name.replace(/[^\wÀ-ỹ]+/g, '_').slice(0, 40)); };
  document.getElementById('bnEx2').onclick = function(){ ex('bnT2', 'Bonus_Tong_hop'); };
}
window.renderBonus2 = render;
})();
