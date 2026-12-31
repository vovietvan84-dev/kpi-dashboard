#!/usr/bin/env node
// Dựng dashboard tĩnh cho GitHub Pages.
//   node build/build.js --xlsb data/T11.xlsb   → đọc Excel, lưu data/snapshot.json.gz, dựng _site/
//   node build/build.js                        → dựng _site/ từ data/snapshot.json.gz có sẵn
const fs = require('fs'), path = require('path'), zlib = require('zlib');
const ROOT = path.resolve(__dirname, '..'), SRC = path.join(ROOT, 'src');
const arg = n => { const i = process.argv.indexOf('--' + n); return i > 0 ? process.argv[i + 1] : null; };
const OUT = path.resolve(ROOT, arg('out') || '_site');
const SNAP = path.join(ROOT, 'data', 'snapshot.json.gz');
const read = f => fs.readFileSync(path.join(SRC, f), 'utf8');
const js = o => JSON.stringify(o).replace(/<\//g, '<\\/');

let d, fileName = 'snapshot';
const xlsb = arg('xlsb');
if (xlsb) {
  const t0 = Date.now();
  const XLSX = require(path.join(SRC, 'xlsx.full.min.js'));
  const fixXlsb = require(path.join(SRC, 'lib', 'fixxlsb.js'));
  const C = require(path.join(SRC, 'lib', 'conv.js'));
  fileName = path.basename(xlsb);
  console.log('Đọc file', fileName);
  const wb = C.readWorkbook(XLSX, fixXlsb, fs.readFileSync(xlsb));
  d = C.convert(XLSX, wb, { tpl: JSON.parse(read('kl-tpl.json')), hist: { K: JSON.parse(read('kl-hist.json')) }, sourceFile: fileName });
  d.source = { file: fileName, builtAt: new Date().toISOString() };
  fs.mkdirSync(path.dirname(SNAP), { recursive: true });
  fs.writeFileSync(SNAP, zlib.gzipSync(Buffer.from(JSON.stringify(d)), { level: 9 }));
  console.log('Đã chuyển đổi trong', ((Date.now() - t0) / 1000).toFixed(1) + 's →', d.info, '\nCảnh báo:', d.warn);
} else {
  d = JSON.parse(zlib.gunzipSync(fs.readFileSync(SNAP)).toString('utf8'));
  console.log('Dùng snapshot có sẵn:', d.info);
}
if (!d || !d.info || !d.info.today) throw new Error('Snapshot không hợp lệ');
// CT–TH nhóm sản phẩm + ASO nhóm của các tháng đã khóa (kl-brand-hist.json) → gộp vào CT–TH theo tháng
try { const BH = JSON.parse(read('kl-brand-hist.json')).months || {}, MD = d.KPI_MONTHLY_DETAIL; const cur = (d.info.today.split('/')[2]) + '-' + d.info.today.split('/')[1];
  if (MD) { MD.brandSales = MD.brandSales || []; MD.aso = MD.aso || []; const team = (MD.sales[0] || {}).team;
    Object.keys(BH).filter(k => k < cur && !MD.brandSales.some(x => x.month === k)).forEach(k => { const h = BH[k];
      h.b.forEach(r => MD.brandSales.push({ month: k, rep: r[0], code: r[1], ward: r[2], sub: r[3], brand: r[4], target: r[5], actual: r[6], source: h.source, team }));
      h.a.forEach(r => MD.aso.push({ month: k, rep: r[0], code: r[1], ward: r[2], sub: r[3], brand: r[4], name: r[4], aso: r[5], mcp: r[6], coverage: r[6] ? r[5] / r[6] : 0, target: 0, actual: r[7], team })); });
    MD.asoMissingMonths = (MD.periods || []).filter(p => !MD.aso.some(a => a.month === p)); } } catch (e) { console.warn('Bỏ qua kl-brand-hist:', e.message); }

// ---- makeHtml (giống nút Nạp file trong trang) ----
const tpl = read('template.html');
const lib = read('lib/fixxlsb.js') + '\n' + read('lib/conv.js') + '\n' + read('loader.js');
if (/<\/script/i.test(lib)) throw new Error('kl-lib chứa </script>');
const v = Date.now().toString(36);
const ARCH_DIR = path.join(ROOT, 'data', 'archive');
const archives = fs.existsSync(ARCH_DIR) ? fs.readdirSync(ARCH_DIR).filter(f => /^\d{4}-\d{2}\.json\.gz$/.test(f)).sort().reverse().map(f => {
  const [y, m] = f.slice(0, 7).split('-'); return { file: f, key: y + '-' + m, label: 'Tháng ' + m + '/' + y, dir: 'thang-' + m + '-' + y };
}) : [];
function makeHtml(d, extra) {
  const mk = d.info.today.split('/'); const key = mk[2] + '-' + mk[1];
  let html = tpl
    .replace('/*KPI_MONTHS*/', () => 'window.KPI_MONTHS=' + js(d.KPI_MONTHS) + ';window.KPI_DATA=window.KPI_MONTHS["' + key + '"];')
    .replace('/*KPI_DAILY*/', () => 'window.KPI_DAILY=' + js(d.KPI_DAILY) + ';')
    .replace('/*KPI_MONTHLY_DETAIL*/', () => 'window.KPI_MONTHLY_DETAIL=' + js(d.KPI_MONTHLY_DETAIL) + ';')
    .replace('/*T11_DATA*/', () => 'window.T11_DATA=' + js(d.T11_DATA) + ';window.__kplUploaded=null;')
    .replace('/*BDAY*/', () => js(d.BDAY))
    .replace('/*TRAN_XANH*/', () => 'window.TRAN_XANH=' + js(d.TRAN_XANH || null) + ';window.TRAN_VANG=' + js(d.TRAN_VANG || null) + ';window.TRAFFIC=' + js(d.TRAFFIC || null) + ';window.TRAFFIC_PLAN=' + js((() => { try { const P = JSON.parse(read('traffic-plan.json')); return d.TRAFFIC && P.month === d.TRAFFIC.month ? P : null; } catch (e) { return null; } })()) + ';' + extra);
  html = html.replace('</head>', '<link rel="stylesheet" href="daily-report.css?v=' + v + '"></head>');
  html = html.replace('</body>', () => '<script src="daily-report.js?v=' + v + '"></script><script src="ddkd-photos-v202.js?v=' + v + '"></script><script src="tran-xanh.js?v=' + v + '"></script><script src="tran-vang.js?v=' + v + '"></script><script src="kq3m.js?v=' + v + '"></script><script src="bonus12.js?v=' + v + '"></script><script src="traffic.js?v=' + v + '"></script></body>');
  const keep = '<script type="text/plain" id="kl-src">' + Buffer.from(tpl, 'utf8').toString('base64') + '</script>' +
    '<script type="application/json" id="kl-tpl">' + read('kl-tpl.json') + '</script>' +
    '<script type="application/json" id="kl-hist">' + read('kl-hist.json') + '</script>' +
    '<script id="kl-lib">' + lib + '</script>';
  return html.replace('</body>', () => keep + '</body>');
}
const ASSETS = ['daily-report.css', 'daily-report.js', 'ddkd-photos-v202.js', 'tran-xanh.js', 'tran-vang.js', 'kq3m.js', 'bonus12.js', 'traffic.js', 'xlsx.full.min.js'];
function writeSite(dir, html) {
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), html);
  ASSETS.forEach(f => fs.copyFileSync(path.join(SRC, f), path.join(dir, f)));
}
const archList = archives.map(a => ({ label: a.label, url: a.dir + '/' }));
// Tháng đang theo dõi: data/months.json {"current":"YYYY-MM"}. Nếu snapshot chưa tới tháng này → trang chính là trang chờ dữ liệu.
const MONTHS_CFG = path.join(ROOT, 'data', 'months.json');
const cfg = fs.existsSync(MONTHS_CFG) ? JSON.parse(fs.readFileSync(MONTHS_CFG, 'utf8')) : {};
const snapKey = (() => { const t = d.info.today.split('/'); return t[2] + '-' + t[1]; })();
const curKey = cfg.current && cfg.current > snapKey ? cfg.current : snapKey;
const lbl = k => 'Tháng ' + k.slice(5) + '/' + k.slice(0, 4);
// Danh sách tháng để chọn (url tính từ gốc site)
const NAV = [{ key: curKey, label: lbl(curKey), url: '', current: true }].concat(archives.filter(a => a.key !== curKey).map(a => ({ key: a.key, label: a.label, url: a.dir + '/', locked: true })));
const navFor = (selfKey, prefix) => NAV.map(x => Object.assign({}, x, { url: prefix + x.url, self: x.key === selfKey }));
const pending = curKey !== snapKey;
const html = pending ? pendingHtml(curKey) : makeHtml(d, 'window.__KPI_ARCHIVES=' + js(archList) + ';window.__KPI_MONTH_NAV=' + js(navFor(curKey, '')) + ';window.KQ_HIST=' + js(JSON.parse(read('kq-hist.json'))) + ';');
function pendingHtml(k) {
  const nav = navFor(k, '');
  return `<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>Dashboard KPI • ${lbl(k)}</title>
<style>body{margin:0;font-family:Manrope,system-ui,Segoe UI,sans-serif;background:#eef1f7;color:#1d2433}.top{background:linear-gradient(120deg,#123a8c,#1f5fd1);color:#fff;padding:18px 22px}.top b{font-size:18px;letter-spacing:.04em}.top small{display:block;opacity:.85;font-size:12px;margin-top:4px;letter-spacing:.06em}
.wrap{max-width:760px;margin:28px auto;padding:0 16px}.card{background:#fff;border-radius:18px;padding:24px;box-shadow:0 8px 28px rgba(20,40,90,.08);margin-bottom:16px}.card h1{margin:0 0 6px;font-size:24px}.tag{display:inline-block;background:#fff4d6;color:#8a5a00;border-radius:999px;padding:4px 12px;font-weight:700;font-size:12px}
.card p{line-height:1.6;color:#4a5266}.m{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:14px 16px;border:1px solid #e3e7f0;border-radius:14px;margin-top:10px;text-decoration:none;color:inherit}.m:hover{background:#f6f8fd}.m b{font-size:16px}.m span{font-size:12px;color:#6b7387}.m span.go{background:#1f5fd1;color:#fff;border-radius:999px;padding:8px 14px;font-weight:700;font-size:13px}.cur{border-color:#1f5fd1}</style></head>
<body><div class="top"><b>VĂN / KPI STUDIO</b><small>NPP TÂM BẢO PHƯƠNG · TEAM SS VĂN · ${lbl(k).toUpperCase()}</small></div>
<div class="wrap"><div class="card"><span class="tag">ĐANG CHỜ DỮ LIỆU</span><h1>${lbl(k)}</h1><p>Dashboard tháng này sẽ tự hiện số khi có file Tracking KPI ${lbl(k).toLowerCase()} (sheet KPI THÁNG có chỉ tiêu mới và đơn hàng từ ngày 01). Trong lúc chờ, Anh/Chị chọn tháng đã khóa bên dưới để xem lại.</p></div>
<div class="card"><b>📅 Chọn tháng</b>${nav.map(x => `<a class="m ${x.current ? 'cur' : ''}" href="${x.current ? '#' : x.url}"><div><b>${x.label}</b><br><span>${x.current ? 'Đang theo dõi · chờ dữ liệu' : '🔒 Đã khóa · chỉ để tham khảo'}</span></div>${x.current ? '' : '<span class="go">Xem →</span>'}</a>`).join('')}</div></div></body></html>`;
}
fs.rmSync(OUT, { recursive: true, force: true });
writeSite(OUT, html);
// Bản lưu các tháng đã khóa: data/archive/YYYY-MM.json.gz → /thang-MM-YYYY/
archives.forEach(a => {
  const ad = JSON.parse(zlib.gunzipSync(fs.readFileSync(path.join(ARCH_DIR, a.file))).toString('utf8'));
  const meta = { label: a.label, updated: ad.info.today, home: '../' };
  const kqh = (() => { if (a.key < '2026-12') return ''; const H = JSON.parse(read('kq-hist.json')); H.months = Object.fromEntries(Object.entries(H.months).filter(([k]) => k < a.key)); return 'window.KQ_HIST=' + js(H) + ';'; })();
  writeSite(path.join(OUT, a.dir), makeHtml(ad, 'window.__KPI_ARCHIVE=' + js(meta) + ';window.__KPI_MONTH_NAV=' + js(navFor(a.key, '../')) + ';' + kqh));
  console.log('Bản lưu:', a.label, '→', a.dir + '/', '(dữ liệu ' + ad.info.today + ')');
});
fs.writeFileSync(path.join(OUT, '.nojekyll'), '');
fs.writeFileSync(path.join(OUT, 'version.json'), JSON.stringify({ updated: d.info.today, file: (d.source && d.source.file) || fileName, builtAt: new Date().toISOString() }));
console.log('Xong:', path.join(OUT, 'index.html'), (html.length / 1e6).toFixed(1) + 'MB', pending ? '(trang chờ dữ liệu ' + curKey + ')' : '');
