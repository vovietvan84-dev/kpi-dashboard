/* Tab TRAFFIC theo tuần — window.TRAFFIC (từ file Tracking KPI) + window.TRAFFIC_PLAN (file TRAFFIC_Txx.xlsx). */
(function(){
'use strict';
var CSS = '#tf{--g:#0f9d58;--y:#c98a00;--r:#c62828;--ink:#1d1b19;--mut:#6b6560;--line:#e3ddd8;--card:#fff;max-width:1560px;margin:0 auto;padding:4px 0 90px;color:var(--ink)}#tf *{box-sizing:border-box}' +
  '#tf .hero{background:linear-gradient(120deg,#0b3954,#087e8b 60%,#3fb8af);color:#fff;border-radius:20px;padding:20px 24px;box-shadow:0 10px 28px rgba(8,126,139,.25)}#tf .hero small{letter-spacing:.12em;font-weight:700;opacity:.85;font-size:11px}#tf .hero h2{margin:6px 0 4px;font-size:26px;color:#fff}#tf .hero p{margin:0;opacity:.92;font-size:13px;line-height:1.5;color:#fff}' +
  '#tf .wks{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px;margin-top:14px}#tf .wks div{background:rgba(255,255,255,.14);border-radius:12px;padding:8px 10px;font-size:12px;line-height:1.4}#tf .wks div.on{background:#fff;color:#0b3954}#tf .wks b{display:block;font-size:14px}' +
  '#tf .panel{background:var(--card);border:1px solid var(--line);border-radius:18px;padding:16px;margin:16px 0}#tf .head{display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;align-items:flex-start;margin-bottom:10px}#tf .head h3{margin:0;font-size:17px}#tf .head p{margin:3px 0 0;color:var(--mut);font-size:12px;line-height:1.5}' +
  '#tf .btn{border:0;background:#087e8b;color:#fff;border-radius:999px;padding:9px 14px;font:600 13px system-ui,Segoe UI,sans-serif;cursor:pointer}' +
  '#tf .chips{display:flex;gap:6px;flex-wrap:wrap;margin:0 0 10px}#tf .chips button{border:1px solid var(--line);background:var(--card);color:var(--ink);border-radius:999px;padding:6px 12px;font:600 12px system-ui,Segoe UI,sans-serif;cursor:pointer}#tf .chips button.on{background:#0b3954;border-color:#0b3954;color:#fff}' +
  '#tf .insight{background:#e8f6f7;border:1px solid #b8e2e5;border-radius:14px;padding:12px 14px;margin:16px 0 0;font-size:13px;line-height:1.65}#tf .insight b{color:#0b3954}' +
  '#tf .rule{background:#f3f8fb;border:1px solid #d5e6ef;border-radius:12px;padding:10px 12px;font-size:13px;line-height:1.6;margin-bottom:10px}' +
  '#tf .wrap{overflow:auto;-webkit-overflow-scrolling:touch;border:1px solid var(--line);border-radius:12px;max-height:78vh}' +
  '#tf table{border-collapse:separate;border-spacing:0;width:100%;font-size:13px}#tf th,#tf td{padding:8px;border-bottom:1px solid #eee7e1;text-align:center;white-space:nowrap}' +
  '#tf thead th{position:sticky;top:0;background:#e6f0f4!important;color:#0b3954!important;font-size:11px;text-transform:uppercase;z-index:2;white-space:normal;min-width:76px}' +
  '#tf td:first-child,#tf th:first-child{position:sticky;left:0;text-align:left;background:var(--card);z-index:1;font-weight:600;min-width:170px;white-space:normal}#tf thead th:first-child{z-index:3}' +
  '#tf tr.team td{background:#f4f8fa;font-weight:800}#tf td small{display:block;font-size:10.5px;color:var(--mut);font-weight:500}' +
  '#tf td.ok,#tf .ok{background:#e4f6ea!important;color:var(--g)!important;font-weight:800}#tf td.mid,#tf .mid{background:#fff4d6!important;color:#9a6a00!important;font-weight:800}#tf td.no,#tf .no{background:#fde6e6!important;color:var(--r)!important;font-weight:800}#tf td.ok small,#tf td.mid small,#tf td.no small{color:inherit;opacity:.85}#tf .fut{color:#b3aba5}' +
  '#tf .note{font-size:12px;color:var(--mut);line-height:1.6;margin-top:10px}#tf .tag{display:inline-block;border-radius:999px;padding:2px 8px;font-size:11px;font-weight:800}' +
  '@media(max-width:720px){#tf .hero{padding:16px}#tf .hero h2{font-size:20px}#tf .wks{grid-template-columns:repeat(3,minmax(0,1fr))}#tf table{font-size:12px}#tf td:first-child,#tf th:first-child{min-width:128px}}';

function esc(s){ return String(s == null ? '' : s).replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
function nf(v, d){ return new Intl.NumberFormat('vi-VN', {minimumFractionDigits: d || 0, maximumFractionDigits: d || 0}).format(Number(v) || 0); }
function pc(v){ return nf((Number(v) || 0) * 100, 1) + '%'; }
function curRep(){ try { return (typeof state !== 'undefined' && state && state.rep) ? state.rep : ''; } catch(e){ return ''; } }

function model(){
  var T = window.TRAFFIC; if (!T || !T.items || !T.items.length) return null;
  var asOf = T.asOf, wi = T.weeks.findIndex(function(w){ return asOf >= w.from && asOf <= w.to; }); if (wi < 0) wi = T.weeks.length - 1;
  // tiến độ trong tuần đang chạy (theo ngày làm việc đã qua)
  var W = T.weeks[wi], done = 0; for (var d = W.from; d <= Math.min(asOf, W.to); d++){ if (new Date(T.year, T.mon - 1, d).getDay() !== 0) done++; }
  var partCwd = (wi ? T.weeks[wi - 1].cwd : 0) + done;
  return { T: T, wi: wi, asOf: asOf, partCwd: partCwd };
}
// mốc (số KH) của 1 ĐDKD tại tuần i; với tuần đang chạy: mốc nội suy theo ngày làm việc đã qua
function msOf(M, it, target, i, live){
  var f = it.ms[i];
  if (live){ var prev = i ? it.ms[i - 1] : 0, w = M.T.weeks[i], prevCwd = i ? M.T.weeks[i - 1].cwd : 0; f = prev + (it.ms[i] - prev) * Math.min(1, (M.partCwd - prevCwd) / (w.cwd - prevCwd)); }
  return Math.ceil(target * f - 1e-9);
}
// trạng thái: ok (đạt), mid (≥80% mốc), no (<80% mốc), fut (chưa tới)
function stat(M, it, rr, i){
  if (i > M.wi) return { k: 'fut' };
  var live = i === M.wi, a = rr.cum[i], m = msOf(M, it, rr.target, i, live);
  if (!rr.target) return { k: 'fut', a: a, m: 0, na: true };
  var r = m ? a / m : 1;
  return { k: r >= 1 ? 'ok' : r >= 0.8 ? 'mid' : 'no', a: a, m: m, r: r, live: live };
}
function teamRow(M, it, reps){
  var r = { target: 0, base: 0, cum: M.T.weeks.map(function(){ return 0; }) };
  reps.forEach(function(n){ var x = it.reps[n] || {}, c = it.cum[n] || []; r.target += x.target || 0; r.base += x.base || 0; c.forEach(function(v, i){ r.cum[i] += v; }); });
  return r;
}
function repRow(it, n){ var x = it.reps[n] || { target: 0, base: 0 }; return { target: x.target, base: x.base, cum: it.cum[n] || [] }; }

// lũy kế: Trận Xanh/Vàng lấy TH chính thức KPI THÁNG; hạng mục khác lấy lũy kế tới hôm nay
function lkOf(M, it, names){ var a = 0, t = 0; names.forEach(function(n){ var r = it.reps[n] || {}; t += r.target || 0; a += it.kpi ? (it.kpi[n] || 0) : ((it.cum[n] || [])[M.wi] || 0); }); return { a: a, t: t }; }
function lkTd(M, it, names){ var z = lkOf(M, it, names); if (!z.t) return '<td class="fut">–</td>';
  var p = z.a / z.t, m = 0; names.forEach(function(n){ var r = it.reps[n] || {}; m += msOf(M, it, r.target || 0, M.wi, true); });
  var k = !m || z.a >= m ? 'ok' : z.a / m >= 0.8 ? 'mid' : 'no';
  return '<td class="' + k + '" style="border-left:2px solid #0b3954">' + nf(z.a) + ' / ' + nf(z.t) + '<small>' + pc(p) + ' CT tháng' + (it.kpi ? ' · KPI THÁNG' : '') + '</small></td>'; }
function render(){
  var root = document.getElementById('content'); if (!root) return;
  if (!document.getElementById('tf-css')){ var st = document.createElement('style'); st.id = 'tf-css'; st.textContent = CSS; document.head.appendChild(st); }
  var M = model(); if (!M){ root.innerHTML = '<section id="tf"><div class="panel">Thiếu dữ liệu Traffic: file Tracking KPI chưa có sheet 061 new / Log Combo / HV • Tracking của tháng.</div></section>'; return; }
  var T = M.T, rep = curRep(), reps = rep ? [rep] : T.reps, W = T.weeks;
  if (window.__tfItem == null || !T.items[window.__tfItem]) window.__tfItem = 0;
  if (window.__tfWeek == null || window.__tfWeek > M.wi) window.__tfWeek = M.wi;
  var it = T.items[window.__tfItem], wsel = window.__tfWeek;
  var cellHtml = function(s, showPct){ if (s.k === 'fut') return s.na ? '<td class="fut">–</td>' : '<td class="fut">·</td>';
    return '<td class="' + s.k + '">' + nf(s.a) + ' / ' + nf(s.m) + '<small>' + (s.k === 'ok' ? '✓ Đạt' : '✗ ' + (s.live ? 'Chưa tới mốc' : 'Chưa đạt')) + (showPct && s.m ? ' · ' + pc(s.r) : '') + '</small></td>'; };

  // 1. Tổng quan: hạng mục × tuần (team)
  var ovH = '<tr><th>Hạng mục</th><th>Chỉ tiêu tháng</th>' + W.map(function(w, i){ return '<th>' + esc(w.label) + (i === M.wi ? '<br>đang chạy' : '') + '</th>'; }).join('') + '<th style="border-left:2px solid #0b3954">Lũy kế đến ' + T.asOf + '/' + T.mon + '</th><th>ĐDKD đạt mốc ' + W[wsel].k + '</th></tr>';
  var ovB = T.items.map(function(x, j){
    var tr = teamRow(M, x, reps);
    var nOk = reps.filter(function(n){ var s = stat(M, x, repRow(x, n), wsel); return s.k === 'ok'; }).length, nAll = reps.filter(function(n){ return (x.reps[n] || {}).target; }).length;
    return '<tr><td><a href="#" data-tfi="' + j + '" style="color:#0b3954">' + esc(x.name) + '</a><small>' + esc(x.rule) + '</small></td><td><b>' + nf(tr.target) + '</b>' + (tr.base ? '<small>/ ' + nf(tr.base) + ' KH nền</small>' : '') + '</td>' +
      W.map(function(_, i){ return cellHtml(stat(M, x, tr, i), true); }).join('') + lkTd(M, x, reps) + '<td class="' + (nAll && nOk === nAll ? 'ok' : nOk / (nAll || 1) >= 0.5 ? 'mid' : 'no') + '">' + nOk + '/' + nAll + '</td></tr>';
  }).join('');

  // 2. Khoan sâu hạng mục: Team + ĐDKD × tuần
  var dH = '<tr><th>ĐDKD</th><th>Nền</th><th>Chỉ tiêu</th>' + W.map(function(w, i){ return '<th>' + esc(w.label) + '<br>mốc ' + pc(it.ms[i] * (it.id === 'combo' ? 0.8 : 1)) + (it.id === 'combo' ? ' KH' : '') + '</th>'; }).join('') + '<th style="border-left:2px solid #0b3954">Lũy kế đến ' + T.asOf + '/' + T.mon + '</th><th>Còn thiếu (tháng)</th></tr>';
  var dRow = function(name, rr, team, names){ var last = lkOf(M, it, names).a, gap = Math.max(0, rr.target - last);
    return '<tr' + (team ? ' class="team"' : '') + '><td>' + esc(name) + '</td><td>' + (rr.base ? nf(rr.base) : '–') + '</td><td><b>' + nf(rr.target) + '</b></td>' + W.map(function(_, i){ return cellHtml(stat(M, it, rr, i), true); }).join('') + lkTd(M, it, names) + '<td>' + (gap ? nf(gap) + ' KH' : '<span class="tag ok">Xong</span>') + '</td></tr>'; };
  var dB = (rep ? '' : dRow('TOTAL GS VĂN (' + T.reps.length + ' ĐDKD)', teamRow(M, it, reps), true, reps)) + reps.map(function(n){ return dRow(n, repRow(it, n), false, [n]); }).join('');

  // 3. Bảng đạt/chưa đạt theo tuần: ĐDKD × hạng mục
  var sH = '<tr><th>ĐDKD</th>' + T.items.map(function(x){ return '<th>' + esc(x.name.replace('ASO Focus – ', '')) + '</th>'; }).join('') + '<th>Số hạng mục đạt</th></tr>';
  var sRow = function(name, rows, team){ var ok = 0, n = 0;
    var cs = T.items.map(function(x, j){ var s = stat(M, x, rows[j], wsel); if (s.na || s.k === 'fut') return '<td class="fut">–</td>'; n++; if (s.k === 'ok') ok++; return cellHtml(s, false); }).join('');
    return '<tr' + (team ? ' class="team"' : '') + '><td>' + esc(name) + '</td>' + cs + '<td class="' + (n && ok === n ? 'ok' : ok / (n || 1) >= 0.5 ? 'mid' : 'no') + '">' + ok + '/' + n + '</td></tr>'; };
  var sB = (rep ? '' : sRow('TOTAL GS VĂN', T.items.map(function(x){ return teamRow(M, x, reps); }), true)) + reps.map(function(n){ return sRow(n, T.items.map(function(x){ return repRow(x, n); }), false); }).join('');

  // nhận định
  var ins = [];
  T.items.forEach(function(x){ var bad = reps.filter(function(n){ var s = stat(M, x, repRow(x, n), wsel); return s.k === 'no'; }); if (bad.length && bad.length <= 5) ins.push('<b>' + esc(x.name) + '</b>: dưới 80% mốc ' + W[wsel].k + ' – ' + bad.map(esc).join(', ')); else if (bad.length) ins.push('<b>' + esc(x.name) + '</b>: ' + bad.length + '/' + reps.length + ' ĐDKD dưới 80% mốc ' + W[wsel].k); });

  // 4. Hạng mục trưng bày / tham gia (chấm theo trạng thái hiện tại so với deadline)
  var C = T.checks || [], cols = [];
  C.forEach(function(c){ c.steps.forEach(function(st){ cols.push({ c: c, st: st }); }); });
  var evalCell = function(c, st, r){
    if (!c.reps || st.f === 'none') return { txt: '', k: '' };
    var v, need, ok;
    if (st.f === 'reg'){ v = r.reg; need = st.t; ok = need ? v >= need : null; return { txt: nf(v) + (need ? ' / ' + nf(need) : ' KH'), k: ok, sub: need ? '' : 'đã ĐK' }; }
    if (st.f === 'done'){ v = r.done; need = st.t; return { txt: nf(v) + ' / ' + nf(need), k: v >= need, sub: 'đủ hình' }; }
    if (st.f === 'all'){ return { txt: nf(r.done) + ' / ' + nf(r.reg), k: r.reg >= 1 && r.done >= r.reg, sub: 'đã chụp / ĐK' }; }
    if (st.f === 'ds'){ if (!r.dsN) return { txt: '–', k: null }; return { txt: nf(r.dsT) + ' / ' + nf(r.dsN), k: r.dsT >= r.dsN, sub: 'Đại sứ TG' }; }
    if (st.f === 'allp'){ return { txt: nf(r.allT) + ' / ' + nf(r.allN), k: r.allT >= r.allN, sub: 'hội viên TG' }; }
    return { txt: '', k: '' };
  };
  var ckTd = function(e, st){ if (e.k === '' ) return '<td class="fut">Chưa có phần thực hiện</td>'; if (e.k === null) return '<td>' + e.txt + (e.sub ? '<small>' + e.sub + '</small>' : '') + '</td>';
    var late = st.w < M.wi, cls = e.k ? 'ok' : (late ? 'no' : 'mid');
    return '<td class="' + cls + '">' + e.txt + '<small>' + (e.k ? '✓ Đạt' : late ? '✗ Trễ hạn' : '✗ Chưa xong · hạn ' + W[st.w].k) + (e.sub ? ' · ' + e.sub : '') + '</small></td>'; };
  var cH = '<tr><th>ĐDKD</th>' + cols.map(function(x){ return '<th style="min-width:130px">' + esc(x.c.name) + '<br><span style="font-weight:600;text-transform:none">' + esc(x.st.text) + '</span></th>'; }).join('') + '</tr>';
  var sumR = function(c){ var o = {}; reps.forEach(function(n){ var r = c.reps[n] || {}; Object.keys(r).forEach(function(k){ o[k] = (o[k] || 0) + r[k]; }); }); return o; };
  var cTeam = rep ? '' : '<tr class="team"><td>TOTAL GS VĂN</td>' + cols.map(function(x){ var c = x.c, st = x.st; if (!c.reps || st.f === 'none') return '<td class="fut">Chưa có phần thực hiện</td>';
      var tot = sumR(c), e = evalCell(c, st, tot); if ((st.f === 'reg' || st.f === 'done') && st.t) e = { txt: nf(tot[st.f]) + ' / ' + nf(st.t * reps.length), k: null };
      var ks = reps.map(function(n){ return evalCell(c, st, c.reps[n] || {}).k; }).filter(function(k){ return k === true || k === false; }), nOk = ks.filter(function(k){ return k; }).length, nT = ks.length;
      return '<td' + (nT ? ' class="' + (nOk === nT ? 'ok' : (st.w < M.wi ? 'no' : 'mid')) + '"' : '') + '>' + e.txt + '<small>' + (nT ? nOk + '/' + nT + ' ĐDKD đạt' : (e.sub || '')) + '</small></td>'; }).join('') + '</tr>';
  var cB = cTeam + reps.map(function(n){ return '<tr><td>' + esc(n) + '</td>' + cols.map(function(x){ return ckTd(evalCell(x.c, x.st, (x.c.reps || {})[n] || {}), x.st); }).join('') + '</tr>'; }).join('');
  var cSrc = C.filter(function(c){ return c.src; }).map(function(c){ return esc(c.name) + ': ' + esc(c.src); }).join(' · ');

  var wchips = '<div class="chips">' + W.map(function(w, i){ return '<button type="button" data-tfw="' + i + '" class="' + (i === wsel ? 'on' : '') + '"' + (i > M.wi ? ' disabled style="opacity:.45"' : '') + '>' + esc(w.label) + '</button>'; }).join('') + '</div>';
  var ichips = '<div class="chips">' + T.items.map(function(x, j){ return '<button type="button" data-tfi="' + j + '" class="' + (j === window.__tfItem ? 'on' : '') + '">' + esc(x.name.replace('ASO Focus – ', '')) + '</button>'; }).join('') + '</div>';
  root.innerHTML = '<section id="tf"><div class="hero"><small>TRAFFIC THÁNG ' + T.mon + '/' + T.year + ' · ' + esc(rep ? rep.toUpperCase() : 'TOTAL GS VĂN · ' + T.reps.length + ' ĐDKD') + '</small><h2>Tracking deadline theo tuần</h2><p>Số liệu đến hết ngày ' + T.asOf + '/' + T.mon + ' · đang ở ' + esc(W[M.wi].label) + '. Mỗi ô = lũy kế thực hiện / mốc cần đạt của tuần (tuần đang chạy: mốc tính tới hôm nay).</p>' +
    '<div class="wks">' + W.map(function(w, i){ return '<div class="' + (i === M.wi ? 'on' : '') + '"><b>' + w.k + '</b>' + esc(w.label.replace(/^W\d+ \(|\)$/g, '')) + ' · ' + w.wd + ' ngày LV</div>'; }).join('') + '</div></div>' +
    (ins.length ? '<div class="insight">💡 ' + ins.join('<br>') + '</div>' : '') +
    '<div class="panel"><div class="head"><div><h3>TỔNG QUAN HẠNG MỤC × TUẦN</h3><p>' + (rep ? esc(rep) : 'Total GS Văn') + ' · bấm tên hạng mục để khoan sâu xuống ĐDKD · cột cuối = số ĐDKD đạt mốc tuần đang chọn</p></div><button class="btn" type="button" data-tfx="tfOv">⇩ Xuất Excel</button></div>' + wchips +
    '<div class="wrap"><table id="tfOv"><thead>' + ovH + '</thead><tbody>' + ovB + '</tbody></table></div></div>' +
    '<div class="panel"><div class="head"><div><h3>KHOAN SÂU · ' + esc(it.name.toUpperCase()) + '</h3><p>' + esc(it.sub) + '</p></div><button class="btn" type="button" data-tfx="tfDet">⇩ Xuất Excel</button></div>' + ichips +
    '<div class="rule"><b>Deadline:</b> ' + esc(it.rule) + ' · chỉ tiêu tháng của mỗi ĐDKD tính trên số KH nền của bạn đó.</div>' +
    '<div class="wrap"><table id="tfDet"><thead>' + dH + '</thead><tbody>' + dB + '</tbody></table></div></div>' +
    '<div class="panel"><div class="head"><div><h3>AI ĐẠT · AI CHƯA ĐẠT · ' + esc(W[wsel].label) + '</h3><p>ĐDKD × hạng mục tại mốc tuần đang chọn (đổi tuần ở bảng Tổng quan)</p></div><button class="btn" type="button" data-tfx="tfSc">⇩ Xuất Excel</button></div>' +
    '<div class="wrap"><table id="tfSc"><thead>' + sH + '</thead><tbody>' + sB + '</tbody></table></div></div>' +
    (cols.length ? '<div class="panel"><div class="head"><div><h3>TRƯNG BÀY & THAM GIA · THEO DEADLINE</h3><p>Chấm theo trạng thái hiện tại trong file so với deadline (file không có ngày đăng ký/chụp) · xanh = đạt, vàng = chưa xong nhưng còn hạn, đỏ = trễ hạn</p></div><button class="btn" type="button" data-tfx="tfCk">⇩ Xuất Excel</button></div>' +
      '<div class="wrap"><table id="tfCk"><thead>' + cH + '</thead><tbody>' + cB + '</tbody></table></div><div class="note">Nguồn: ' + cSrc + '. Đếm theo số KH (mỗi cửa hàng tính 1 lần), bỏ đăng ký bị hủy/từ chối.</div></div>' : '') +
    '<div class="panel"><div class="note"><b>Cách tính:</b> lũy kế = số KH đạt điều kiện tính từ ngày 1 tới hết tuần (đơn 061 new, không tính hàng KM, bỏ đơn hủy). ' +
    'Trận Xanh = KH có đơn Coffee, CT theo KPI THÁNG (cột CT Trận Xanh), xong hết W3. Cột Lũy kế của Trận Xanh/Vàng lấy TH chính thức sheet KPI THÁNG (có điều kiện MOQ); các ô tuần đếm theo đơn hàng 061 new. Trận Vàng = KH có đơn ' + esc((T.items.filter(function(x){ return x.id === 'tv'; })[0] || {}).sub || '') + ', 35 ASO/ĐDKD hết tháng. ' +
    'Combo OFF = KH trong danh sách Combo OFF (sheet DSKH Combo) có đơn đạt Combo OFF VIP1 (sheet Log Combo): W1 5%, W2 40%, W3 80%. ' +
    'Phủ dày = KH hội viên (sheet HV • Tracking) có PSDS, CT 80%. HV Đại sứ = mua ≥2/4 nhãn OMC, Vinacafé, Tea365, Wake up 247, CT 100%. HV VIP = DS 4 nhãn ≥250.000đ (50% mức 500.000đ), CT 74%. ' +
    'Hạng mục không có mốc tuần trong file được chia đều theo ngày làm việc tới deadline. Số đếm theo đơn hàng nên có thể lệch nhẹ với KPI THÁNG (điều kiện MOQ). ' +
    'Màu: xanh = đạt mốc, vàng = 80–99% mốc, đỏ = &lt;80% mốc.</div></div></section>';
  root.querySelectorAll('[data-tfi]').forEach(function(b){ b.onclick = function(e){ e.preventDefault(); window.__tfItem = +b.getAttribute('data-tfi'); var y = window.scrollY; render(); var d = document.getElementById('tfDet'); if (b.tagName === 'A' && d) d.scrollIntoView({ block: 'start' }); else window.scrollTo(0, y); }; });
  root.querySelectorAll('[data-tfw]').forEach(function(b){ b.onclick = function(){ window.__tfWeek = +b.getAttribute('data-tfw'); var y = window.scrollY; render(); window.scrollTo(0, y); }; });
  root.querySelectorAll('[data-tfx]').forEach(function(b){ b.onclick = function(){ var id = b.getAttribute('data-tfx'); var go = function(){ var wb = XLSX.utils.table_to_book(document.getElementById(id), { sheet: 'Traffic', raw: true }); XLSX.writeFile(wb, 'Traffic_T' + T.mon + '_' + id + '.xlsx'); };
    if (window.XLSX && XLSX.utils) return go(); var s = document.createElement('script'); s.src = 'xlsx.full.min.js'; s.onload = go; document.head.appendChild(s); }; });
}

function install(){
  var nav = document.getElementById('nav'); if (!nav || !window.TRAFFIC || window.__KPI_ARCHIVE) return;
  var btn = nav.querySelector('[data-view="traffic"]');
  if (!btn){
    btn = document.createElement('button'); btn.className = 'nav-item'; btn.setAttribute('data-view', 'traffic');
    btn.innerHTML = '<span><svg viewBox="0 0 24 24"><path d="M3 12h4l3-8 4 16 3-8h4"/></svg></span>TRAFFIC T' + window.TRAFFIC.mon;
    var anchor = nav.querySelector('[data-view="kq3m"]') || nav.querySelector('[data-view="daily"]');
    if (anchor && anchor.nextSibling) nav.insertBefore(btn, anchor.nextSibling); else nav.appendChild(btn);
  }
  var kq = nav.querySelector('[data-view="kq3m"]'); if (kq && kq.nextSibling !== btn) nav.insertBefore(btn, kq.nextSibling);
  if (btn.dataset.tfBound) return; btn.dataset.tfBound = '1';
  btn.addEventListener('click', function(e){
    e.preventDefault(); e.stopPropagation();
    nav.querySelectorAll('.nav-item').forEach(function(x){ x.classList.remove('active'); }); btn.classList.add('active');
    window.__tfActive = true; var t = document.getElementById('pageTitle'); if (t) t.textContent = btn.textContent.trim();
    render(); try { window.scrollTo(0, 0); } catch(e){}
  });
  nav.addEventListener('click', function(e){ var b = e.target.closest && e.target.closest('.nav-item'); if (b && b !== btn) window.__tfActive = false; }, true);
  var rf = document.getElementById('repFilter'); if (rf) rf.addEventListener('change', function(){ if (window.__tfActive) setTimeout(render, 30); });
  var rs = document.getElementById('resetFilters'); if (rs) rs.addEventListener('click', function(){ if (window.__tfActive) setTimeout(render, 30); });
  if (/#traffic/i.test(location.hash)) btn.click();
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', install); else install();
setTimeout(install, 1000);
})();
