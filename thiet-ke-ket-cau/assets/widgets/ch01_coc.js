/* ch01_coc.js — Phản lực đầu cọc P_i = (N + W)/n ± My·x_i/Σx² ± Mx·y_i/Σy², so với P_tk. HTML + SVG thuần. */
(function () {
  'use strict';

  var CSS = '.c1cc{padding:12px;color:var(--text);font-size:14px}.c1cc .card{border:1px solid var(--border);border-radius:10px;background:var(--surface);overflow:hidden}' +
    '.c1cc .hd{padding:6px 10px;background:var(--surface-2);border-bottom:1px solid var(--border);font-weight:700}' +
    '.c1cc .body{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:10px;padding:10px}@media (max-width:640px){.c1cc .body{grid-template-columns:1fr}}' +
    '.c1cc table{width:100%;border-collapse:collapse;font-size:13.5px}.c1cc td{padding:3px 6px;border-bottom:1px solid var(--border)}.c1cc td:first-child{color:var(--muted)}' +
    '.c1cc td.v{font-family:Consolas,monospace;font-weight:700;text-align:right;white-space:nowrap}.c1cc svg{width:100%;height:auto;display:block}.c1cc .cap{font-size:12.5px;color:var(--muted);margin-top:4px}' +
    '.c1cc .ok{color:var(--ok);font-weight:700}.c1cc .bad{color:var(--bad);font-weight:700}';
  function addCss() { if (document.getElementById('c1cc-css')) return; var s = document.createElement('style'); s.id = 'c1cc-css'; s.textContent = CSS; document.head.appendChild(s); }
  function fmt(x, d) { var s = (+x).toFixed(d == null ? 2 : d); var neg = s.charAt(0) === '-'; if (neg) s = s.slice(1); var p = s.split('.'); p[0] = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, '.'); return (neg ? '−' : '') + p.join(','); }
  function rows(r) { return '<table>' + r.map(function (x) { return '<tr><td>' + x[0] + '</td><td class="v">' + x[1] + '</td></tr>'; }).join('') + '</table>'; }
  function mount(ui) { var box = document.createElement('div'); box.className = 'c1cc'; ui.stage.appendChild(box); ui.stage.style.minHeight = '0'; ui.stage.style.minWidth = '0'; return box; }

  var LAY = { c2: [[-0.5, 0], [0.5, 0]], c3: [[-1, 0], [0, 0], [1, 0]], c4: [[-0.5, -0.5], [0.5, -0.5], [-0.5, 0.5], [0.5, 0.5]], c6: [[-1, -0.5], [0, -0.5], [1, -0.5], [-1, 0.5], [0, 0.5], [1, 0.5]] };
  function piles(s) { return LAY[s.lay].map(function (p) { return [p[0] * s.sp, p[1] * s.sp]; }); }
  function calc(s) {
    var P = piles(s), n = P.length, xs = Math.max.apply(null, P.map(function (p) { return Math.abs(p[0]); })), ys = Math.max.apply(null, P.map(function (p) { return Math.abs(p[1]); }));
    var Bx = 2 * xs + 2 * s.e, By = 2 * ys + 2 * s.e, W = 25 * Bx * By * s.hd;
    var sx = 0, sy = 0; P.forEach(function (p) { sx += p[0] * p[0]; sy += p[1] * p[1]; });
    var R = P.map(function (p) { return (s.N + W) / n + (sx ? s.My * p[0] / sx : 0) + (sy ? s.Mx * p[1] / sy : 0); });
    var mx = Math.max.apply(null, R), mn = Math.min.apply(null, R);
    return { P: P, n: n, Bx: Bx, By: By, W: W, sx: sx, sy: sy, R: R, max: mx, min: mn, ok: mx <= s.Ptk && mn >= 0, u: mx / s.Ptk };
  }
  window.CH01_COC = calc;
  function svg(s, c) {
    var sc = 170 / Math.max(c.Bx, c.By, 1), W = c.Bx * sc, H = c.By * sc, cx = 130, cy = 110, r = Math.max(6, 0.3 * sc / 2);
    var o = '<svg viewBox="0 0 260 225" aria-hidden="true"><rect x="' + (cx - W / 2) + '" y="' + (cy - H / 2) + '" width="' + W + '" height="' + H + '" fill="var(--surface-2)" stroke="currentColor" stroke-width="1.5"/>' +
      '<line x1="' + (cx - W / 2 - 8) + '" y1="' + cy + '" x2="' + (cx + W / 2 + 12) + '" y2="' + cy + '" stroke="var(--muted)" stroke-dasharray="4 3"/><text x="' + (cx + W / 2 + 14) + '" y="' + (cy + 4) + '" font-size="11" fill="var(--muted)">x</text>' +
      '<line x1="' + cx + '" y1="' + (cy + H / 2 + 8) + '" x2="' + cx + '" y2="' + (cy - H / 2 - 12) + '" stroke="var(--muted)" stroke-dasharray="4 3"/><text x="' + (cx + 4) + '" y="' + (cy - H / 2 - 4) + '" font-size="11" fill="var(--muted)">y</text>' +
      '<rect x="' + (cx - 10) + '" y="' + (cy - 10) + '" width="20" height="20" fill="var(--accent-soft)" stroke="var(--accent)"/>';
    c.P.forEach(function (p, i) {
      var x = cx + p[0] * sc, y = cy - p[1] * sc, bad = c.R[i] > s.Ptk || c.R[i] < 0;
      o += '<rect x="' + (x - r) + '" y="' + (y - r) + '" width="' + 2 * r + '" height="' + 2 * r + '" fill="' + (bad ? 'var(--bad)' : 'var(--ok)') + '" opacity=".85"/>' +
        '<text x="' + x + '" y="' + (y + r + 12) + '" font-size="11" text-anchor="middle" fill="currentColor">' + fmt(c.R[i], 1) + '</text>';
    });
    return o + '<text x="130" y="220" font-size="11" text-anchor="middle" fill="var(--muted)">Đài ' + fmt(c.Bx, 2) + ' × ' + fmt(c.By, 2) + ' m; số dưới cọc: P_i (kN)</text></svg>';
  }
  GeoWidget.register('ch01_coc', function (ui, el) {
    addCss();
    var st = { lay: 'c4', sp: 0.9, e: 0.3, hd: 0.9, N: 1228, Mx: 9, My: 12, Ptk: 500 };
    ui.select({ label: 'Bố trí cọc trong đài', value: 'c4', options: [['c2', '2 cọc (theo x)'], ['c3', '3 cọc thẳng hàng (theo x)'], ['c4', '4 cọc (2 × 2)'], ['c6', '6 cọc (3 × 2)']], onChange: function (v) { st.lay = v; render(); } });
    var g1 = ui.group('Hình học (m)');
    ui.number({ label: 'Khoảng cách cọc s', value: st.sp, min: 0.5, max: 3, step: 0.05, onChange: function (v) { st.sp = v; render(); } }, g1);
    ui.number({ label: 'Tâm cọc biên → mép đài', value: st.e, min: 0.15, max: 1, step: 0.05, onChange: function (v) { st.e = v; render(); } }, g1);
    ui.number({ label: 'Chiều cao đài', value: st.hd, min: 0.3, max: 2, step: 0.05, onChange: function (v) { st.hd = v; render(); } }, g1);
    var g2 = ui.group('Nội lực chân cột (kN, kN·m)');
    ui.number({ label: 'N', value: st.N, min: 0, max: 10000, step: 1, onChange: function (v) { st.N = v; render(); } }, g2);
    ui.number({ label: 'Mx (quay quanh x)', value: st.Mx, min: -2000, max: 2000, step: 1, onChange: function (v) { st.Mx = v; render(); } }, g2);
    ui.number({ label: 'My (quay quanh y)', value: st.My, min: -2000, max: 2000, step: 1, onChange: function (v) { st.My = v; render(); } }, g2);
    ui.number({ label: 'P_tk sức chịu tải cọc', value: st.Ptk, min: 50, max: 5000, step: 10, onChange: function (v) { st.Ptk = v; render(); } }, g2);
    var out = ui.readout([['W', 'Trọng lượng đài W = 25·B·L·h'], ['P0', '(N + W)/n'], ['sx', 'Σx² ; Σy²'], ['max', 'P_max'], ['min', 'P_min'], ['ok', 'Kết luận']]);
    var box = mount(ui);
    function render() {
      var c = calc(st);
      box.innerHTML = '<div class="card"><div class="hd">Đài ' + c.n + ' cọc — N = ' + fmt(st.N, 0) + ' kN</div><div class="body"><div>' +
        rows([['n', c.n], ['W', fmt(c.W, 1) + ' kN'], ['(N + W)/n', fmt((st.N + c.W) / c.n, 1) + ' kN'], ['Σx²', fmt(c.sx, 3) + ' m²'], ['Σy²', fmt(c.sy, 3) + ' m²'], ['P_max', fmt(c.max, 1) + ' kN'], ['P_min', fmt(c.min, 1) + ' kN'], ['P_max / P_tk', fmt(c.u, 3)]]) +
        '<div class="cap">' + (c.ok ? '<span class="ok">Mọi cọc 0 ≤ P_i ≤ P_tk: đạt.</span>' : (c.min < 0 ? '<span class="bad">Có cọc chịu nhổ (P_i < 0): kiểm tra cọc chịu kéo.</span>' : '<span class="bad">P_max > P_tk: tăng số cọc hoặc khoảng cách.</span>')) + '</div></div><div>' + svg(st, c) + '</div></div></div>';
      out('W', fmt(c.W, 1) + ' kN'); out('P0', fmt((st.N + c.W) / c.n, 1) + ' kN'); out('sx', fmt(c.sx, 3) + ' ; ' + fmt(c.sy, 3) + ' m²');
      out('max', fmt(c.max, 1) + ' kN'); out('min', fmt(c.min, 1) + ' kN'); out('ok', c.ok ? 'Đạt ✔' : 'Không đạt ✘');
      st.c = c;
    }
    render();
    el.__debug = function () { return st; };
  });
})();
