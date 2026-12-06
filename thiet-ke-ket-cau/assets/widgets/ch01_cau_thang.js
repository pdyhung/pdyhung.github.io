/* ch01_cau_thang.js — Mặt cắt cao độ nhà phố ví dụ + kiểm tra bậc thang 2h + b. HTML + SVG thuần. */
(function () {
  'use strict';

  var CSS = '.c1ct{padding:12px;color:var(--text);font-size:14px}.c1ct .card{border:1px solid var(--border);border-radius:10px;background:var(--surface);overflow:hidden}' +
    '.c1ct .hd{padding:6px 10px;background:var(--surface-2);border-bottom:1px solid var(--border);font-weight:700}' +
    '.c1ct .body{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:10px;padding:10px}@media (max-width:640px){.c1ct .body{grid-template-columns:1fr}}' +
    '.c1ct table{width:100%;border-collapse:collapse;font-size:13.5px}.c1ct td{padding:3px 6px;border-bottom:1px solid var(--border)}.c1ct td:first-child{color:var(--muted)}' +
    '.c1ct td.v{font-family:Consolas,monospace;font-weight:700;text-align:right;white-space:nowrap}.c1ct svg{width:100%;height:auto;display:block}.c1ct .cap{font-size:12.5px;color:var(--muted);margin-top:4px}' +
    '.c1ct .ok{color:var(--ok);font-weight:700}.c1ct .bad{color:var(--bad);font-weight:700}';
  function addCss() { if (document.getElementById('c1ct-css')) return; var s = document.createElement('style'); s.id = 'c1ct-css'; s.textContent = CSS; document.head.appendChild(s); }
  function fmt(x, d) { var s = (+x).toFixed(d == null ? 2 : d); var neg = s.charAt(0) === '-'; if (neg) s = s.slice(1); var p = s.split('.'); p[0] = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, '.'); return (neg ? '−' : '') + p.join(','); }
  function rows(r) { return '<table>' + r.map(function (x) { return '<tr><td>' + x[0] + '</td><td class="v">' + x[1] + '</td></tr>'; }).join('') + '</table>'; }
  function mount(ui) { var box = document.createElement('div'); box.className = 'c1ct'; ui.stage.appendChild(box); ui.stage.style.minHeight = '0'; ui.stage.style.minWidth = '0'; return box; }

  var LV = [['Tầng hầm', -2.5], ['Tầng 1', 0], ['Tầng 2', 2.78], ['Tầng 3', 5.68], ['Sân thượng', 9.88], ['Tầng mái', 12.68], ['Đỉnh mái', 14.8]];
  var FL = [['ham', 'Hầm → tầng 1 (KT-43)', 2500, 14, 0], ['t1', 'Tầng 1 → tầng 2 (KT-44)', 2800, 17, 1], ['t2', 'Tầng 2 → tầng 3 (KT-45)', 2900, 17, 2], ['t3', 'Tầng 3 → sân thượng (KT-46)', 4200, 25, 3], ['st', 'Sân thượng → mái (KT-47)', 2800, 17, 4]];
  function calc(s) {
    var h = s.H / s.n, c = 2 * h + s.b;
    return { h: h, c: c, ok: c >= 600 && c <= 630, ang: Math.atan(h / s.b) * 180 / Math.PI, run: (s.n - 1) * s.b };
  }
  window.CH01_CAU_THANG = calc;
  function svgSec(s) {
    var y0 = 222, k = 11.5, o = '<svg viewBox="0 0 260 245" aria-hidden="true">';
    o += '<rect x="20" y="' + (y0 + 2.5 * k) + '" width="200" height="6" fill="var(--muted)" opacity=".35"/>';
    for (var i = 0; i < LV.length; i++) {
      var y = y0 - (LV[i][1] + 2.5) * k + 0, hi = s.fi === i || s.fi + 1 === i;
      o += '<line x1="40" y1="' + y + '" x2="200" y2="' + y + '" stroke="' + (hi ? 'var(--accent)' : 'currentColor') + '" stroke-width="' + (hi ? 3 : 1.4) + '"/>' +
        '<text x="204" y="' + (y + 4) + '" font-size="10.5" fill="currentColor">' + fmt(LV[i][1], 3).replace(/^(?!−)/, '+') + '</text>' +
        '<text x="0" y="' + (y - 3) + '" font-size="10" fill="var(--muted)">' + LV[i][0] + '</text>';
    }
    o += '<line x1="40" y1="' + (y0 - (LV[6][1] + 2.5) * k) + '" x2="40" y2="' + y0 + '" stroke="currentColor" stroke-width="1.4"/><line x1="200" y1="' + (y0 - (LV[6][1] + 2.5) * k) + '" x2="200" y2="' + y0 + '" stroke="currentColor" stroke-width="1.4"/>';
    var yb = y0 - (LV[4][1] + 2.5) * k;
    o += '<rect x="120" y="' + yb + '" width="70" height="' + (1.18 * k) + '" fill="var(--accent-soft)" stroke="var(--accent)"/><text x="155" y="' + (yb + 1.18 * k - 3) + '" font-size="9.5" text-anchor="middle" fill="currentColor">hồ bơi +8,700</text>';
    o += '<rect x="45" y="' + (y0 - 0.2 * k) + '" width="60" height="' + (0.2 * k) + '" fill="none"/><text x="75" y="' + (y0 - 6) + '" font-size="9.5" text-anchor="middle" fill="var(--muted)">gara</text>';
    return o + '</svg>';
  }
  function svgStair(s, c) {
    var n = Math.min(s.n, 40), W = 240, Hh = 150, sx = W / (n * s.b), sy = Hh / s.H, sc = Math.min(sx, sy), o = '<svg viewBox="0 0 260 190" aria-hidden="true"><path d="M10 175';
    var x = 10, y = 175;
    for (var i = 0; i < n; i++) { y -= c.h * sc; o += ' L' + x.toFixed(1) + ' ' + y.toFixed(1); x += s.b * sc; o += ' L' + x.toFixed(1) + ' ' + y.toFixed(1); }
    o += '" fill="none" stroke="var(--accent)" stroke-width="2"/><text x="12" y="188" font-size="11" fill="currentColor">' + n + ' bậc × h = ' + fmt(c.h, 1) + ' mm, b = ' + fmt(s.b, 0) + ' mm</text>';
    return o + '</svg>';
  }
  GeoWidget.register('ch01_cau_thang', function (ui, el) {
    addCss();
    var st = { fi: 0, H: 2500, n: 14, b: 270 };
    var inH, inN, inB;
    ui.select({ label: 'Vế thang theo bản vẽ KT', value: 'ham', options: FL.map(function (f) { return [f[0], f[1]]; }),
      onChange: function (v) { FL.forEach(function (f) { if (f[0] === v) { st.H = f[2]; st.n = f[3]; st.fi = f[4]; } }); inH.value = st.H; inN.value = st.n; render(); } });
    var g = ui.group('Thông số bậc');
    inH = ui.number({ label: 'Chiều cao tầng H (mm)', value: st.H, min: 500, max: 6000, step: 10, onChange: function (v) { st.H = v; render(); } }, g);
    inN = ui.number({ label: 'Số bậc n', value: st.n, min: 2, max: 40, step: 1, onChange: function (v) { st.n = Math.max(2, Math.round(v)); render(); } }, g);
    inB = ui.number({ label: 'Bề rộng mặt bậc b (mm)', value: st.b, min: 150, max: 400, step: 5, onChange: function (v) { st.b = v; render(); } }, g);
    var out = ui.readout([['h', 'Chiều cao bậc h = H/n'], ['c', '2h + b'], ['ang', 'Góc dốc thang'], ['run', 'Tổng chiều dài mặt bậc']]);
    var box = mount(ui);
    function render() {
      var c = calc(st);
      box.innerHTML = '<div class="card"><div class="hd">Cao độ các tầng (m) và bậc thang</div><div class="body"><div>' + svgSec(st) + '<div class="cap">Đường xanh: hai sàn mà vế thang đang xét nối với nhau.</div></div><div>' + svgStair(st, c) +
        rows([['h = H / n', fmt(c.h, 1) + ' mm'], ['2h + b', fmt(c.c, 1) + ' mm'], ['Đánh giá (600–630 mm)', c.ok ? '<span class="ok">đi êm</span>' : '<span class="bad">nên chỉnh n hoặc b</span>'], ['Góc dốc', fmt(c.ang, 1) + '°']]) + '</div></div></div>';
      out('h', fmt(c.h, 1) + ' mm'); out('c', fmt(c.c, 1) + ' mm ' + (c.ok ? '✔' : '✘')); out('ang', fmt(c.ang, 1) + '°'); out('run', fmt(c.run, 0) + ' mm');
      st.c = c;
    }
    render();
    el.__debug = function () { return st; };
  });
})();
