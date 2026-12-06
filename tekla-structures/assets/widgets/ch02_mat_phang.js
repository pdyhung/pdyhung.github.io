/* ch02_mat_phang.js — Hai chế độ (data-mode): "wp" = Mặt phẳng làm việc (gốc, góc xoay quanh Z, độ nghiêng) → tọa độ cục bộ của một điểm;
   "ref" = Reference model: tỷ lệ Scale khi Add model (thật / CAD). HTML/SVG thuần. */
(function () {
  'use strict';
  var CSS = '.c2w{padding:12px;color:var(--text);font-size:14px}.c2w .two{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:8px}' +
    '@media (max-width:640px){.c2w .two{grid-template-columns:1fr}}.c2w svg{width:100%;height:auto;display:block}.c2w .t{font-weight:700;font-size:13px;margin-bottom:2px}' +
    '.c2w .cap{font-size:12.5px;color:var(--muted);margin-top:4px}.c2w .warn{color:#c92a2a;font-weight:700}.c2w .okc{color:#2b8a3e;font-weight:700}';
  function addCss() { if (document.getElementById('c2w-css')) return; var s = document.createElement('style'); s.id = 'c2w-css'; s.textContent = CSS; document.head.appendChild(s); }
  var f = function (x, d) { return String(+(+x).toFixed(d == null ? 2 : d)).replace('-', '−').replace('.', ','); };
  var rad = Math.PI / 180;
  /* trục cục bộ: ex = Rz(θ)(cosβ,0,sinβ), ey = Rz(θ)(0,1,0), ez = Rz(θ)(−sinβ,0,cosβ) */
  function axes(th, be) {
    var c = Math.cos(th * rad), s = Math.sin(th * rad), cb = Math.cos(be * rad), sb = Math.sin(be * rad);
    function rz(v) { return [v[0] * c - v[1] * s, v[0] * s + v[1] * c, v[2]]; }
    return { ex: rz([cb, 0, sb]), ey: rz([0, 1, 0]), ez: rz([-sb, 0, cb]) };
  }
  function local(o, th, be, p) {
    var a = axes(th, be), d = [p[0] - o[0], p[1] - o[1], p[2] - o[2]];
    function dot(u) { return u[0] * d[0] + u[1] * d[1] + u[2] * d[2]; }
    return [dot(a.ex), dot(a.ey), dot(a.ez)];
  }
  window.CH02_LOCAL = local;
  function panel(title, i, j, o, a, p, ln, lj) {
    /* chiếu lên mặt (i, j): i = ngang, j = đứng */
    var pts = [[0, 0], [o[i], o[j]], [p[i], p[j]]], L = 0;
    pts.forEach(function (q) { L = Math.max(L, Math.abs(q[0]), Math.abs(q[1])); });
    L = Math.max(L, 1000) * 1.25;
    var vw = 260, vh = 230, sc = 95 / L, cx = vw / 2, cy = vh / 2 + 4;
    function X(u) { return cx + u * sc; } function Y(v) { return cy - v * sc; }
    function arrow(x0, y0, dx, dy, col, lab, len) {
      var x1 = x0 + dx * len, y1 = y0 + dy * len;
      return '<line x1="' + X(x0) + '" y1="' + Y(y0) + '" x2="' + X(x1) + '" y2="' + Y(y1) + '" stroke="' + col + '" stroke-width="2.2"/><circle cx="' + X(x1) + '" cy="' + Y(y1) + '" r="3" fill="' + col + '"/><text x="' + (X(x1) + 5) + '" y="' + (Y(y1) - 4) + '" font-size="12" font-weight="700" fill="' + col + '">' + lab + '</text>';
    }
    var s = '<div class="t">' + title + '</div><svg viewBox="0 0 ' + vw + ' ' + vh + '" role="img" aria-label="' + title + '">';
    s += '<rect x="1" y="1" width="' + (vw - 2) + '" height="' + (vh - 2) + '" fill="none" stroke="var(--border)"/>';
    s += arrow(0, 0, 1, 0, '#868e96', ln[0], L * 0.55) + arrow(0, 0, 0, 1, '#868e96', ln[1], L * 0.55);
    s += arrow(o[i], o[j], a.ex[i], a.ex[j], '#1f6feb', "x'", L * 0.5);
    s += arrow(o[i], o[j], lj === 'z' ? a.ez[i] : a.ey[i], lj === 'z' ? a.ez[j] : a.ey[j], '#e8590c', lj === 'z' ? "z'" : "y'", L * 0.5);
    s += '<line x1="' + X(o[i]) + '" y1="' + Y(o[j]) + '" x2="' + X(p[i]) + '" y2="' + Y(p[j]) + '" stroke="currentColor" stroke-dasharray="4 3"/>';
    s += '<circle cx="' + X(o[i]) + '" cy="' + Y(o[j]) + '" r="4" fill="#1f6feb"/><circle cx="' + X(p[i]) + '" cy="' + Y(p[j]) + '" r="5" fill="#2f9e44"/><text x="' + (X(p[i]) + 7) + '" y="' + (Y(p[j]) + 14) + '" font-size="12" font-weight="700" fill="#2f9e44">P</text>';
    return s + '</svg>';
  }
  function initWp(ui, el) {
    var st = { ox: 0, oy: 0, oz: 0, th: 0, be: 0, px: 3000, py: 2000, pz: 1500 };
    var cur = null, box = document.createElement('div');
    var g1 = ui.group('Gốc mặt phẳng làm việc (mm)');
    var inp = {};
    function n(label, key, min, max, step, g) { inp[key] = ui.number({ label: label, value: st[key], min: min, max: max, step: step, onChange: function (v) { st[key] = v; render(); } }, g); }
    n('Gốc X', 'ox', -50000, 50000, 100, g1); n('Gốc Y', 'oy', -50000, 50000, 100, g1); n('Gốc Z', 'oz', -50000, 50000, 100, g1);
    var g2 = ui.group('Hướng mặt phẳng');
    n('Xoay quanh Z (độ)', 'th', -180, 180, 1, g2); n('Nghiêng β (độ) — dốc mái', 'be', -45, 45, 0.1, g2);
    var g3 = ui.group('Điểm P trong hệ toàn cục (mm)');
    n('P: X', 'px', -50000, 50000, 100, g3); n('P: Y', 'py', -50000, 50000, 100, g3); n('P: Z', 'pz', -50000, 50000, 100, g3);
    var row = ui.row('Đặt nhanh');
    function set(o) { Object.keys(o).forEach(function (k) { st[k] = o[k]; if (inp[k]) inp[k].value = o[k]; }); render(); }
    ui.button(row, 'Mặt phẳng XY gốc', function () { set({ ox: 0, oy: 0, oz: 0, th: 0, be: 0 }); }, 'chip');
    ui.button(row, 'Gốc tại A1, +3.00', function () { set({ ox: 0, oy: 0, oz: 3000, th: 0, be: 0, px: 3000, py: 0, pz: 3000 }); }, 'chip');
    ui.button(row, 'Mặt kèo BT-02', function () { set({ ox: 0, oy: 0, oz: 5300, th: 0, be: +(Math.atan(940 / 5900) / rad).toFixed(2), px: 5900, py: 0, pz: 6240 }); }, 'chip');
    var out = ui.readout([['loc', "Tọa độ cục bộ (x'; y'; z')"], ['d', 'Khoảng cách từ gốc đến P'], ['slope', 'Độ dốc tan β'], ['sp', 'Bước 1200 theo mái → chiếu ngang'], ['dz', 'Bước 1200 theo mái → chênh cao'], ['ax', "Hướng trục x' trong toàn cục"], ['ok', 'Trục Z cục bộ']]);
    box.className = 'c2w'; ui.stage.appendChild(box); ui.stage.style.minHeight = '0'; ui.stage.style.minWidth = '0';
    function render() {
      var o = [st.ox, st.oy, st.oz], p = [st.px, st.py, st.pz], a = axes(st.th, st.be), l = local(o, st.th, st.be, p);
      box.innerHTML = '<div class="two"><div>' + panel('Mặt bằng (X–Y)', 0, 1, o, a, p, ['X', 'Y'], 'y') + '</div><div>' + panel('Mặt đứng (X–Z)', 0, 2, o, a, p, ['X', 'Z'], 'z') + '</div></div>' +
        '<div class="cap">Xám: trục toàn cục. Xanh dương: trục x\' của mặt phẳng làm việc; cam: y\' (mặt bằng) hoặc z\' (mặt đứng). Chấm xanh lá: điểm P.</div>';
      var d = Math.hypot(p[0] - o[0], p[1] - o[1], p[2] - o[2]);
      out('loc', f(l[0], 1) + '; ' + f(l[1], 1) + '; ' + f(l[2], 1));
      out('d', f(d, 1) + ' mm');
      out('slope', f(Math.tan(st.be * rad) * 100, 2) + ' %');
      out('sp', f(1200 * Math.cos(st.be * rad), 1) + ' mm');
      out('dz', f(1200 * Math.sin(st.be * rad), 1) + ' mm');
      out('ax', '(' + f(a.ex[0], 3) + '; ' + f(a.ex[1], 3) + '; ' + f(a.ex[2], 3) + ')');
      out('ok', st.be === 0 ? 'thẳng đứng (Z lên)' : 'vuông góc mặt nghiêng');
      cur = { l: l, d: d };
    }
    render();
    el.__debug = function () { return { st: st, cur: cur }; };
  }
  function initRef(ui, el) {
    var st = { cad: 36, real: 5400, scale: 150, span: 10000 };
    var box = document.createElement('div'), cur = null;
    var g1 = ui.group('Kiểm tra tỷ lệ bằng lệnh Distance');
    ui.number({ label: 'Số đo trong bản CAD (đơn vị CAD)', value: st.cad, min: 0.01, max: 100000, step: 1, onChange: function (v) { st.cad = v; render(); } }, g1);
    ui.number({ label: 'Kích thước thật (mm)', value: st.real, min: 1, max: 200000, step: 100, onChange: function (v) { st.real = v; render(); } }, g1);
    var g2 = ui.group('Hộp thoại Add model');
    var isc = ui.number({ label: 'Scale nhập vào', value: st.scale, min: 0.01, max: 1000, step: 1, onChange: function (v) { st.scale = v; render(); } }, g2);
    ui.number({ label: 'Khoảng trục trong mô hình (mm)', value: st.span, min: 500, max: 50000, step: 500, onChange: function (v) { st.span = v; render(); } }, g2);
    var row = ui.row('Tỷ lệ thường gặp');
    [50, 75, 150].forEach(function (k) { ui.button(row, '1:' + k, function () { st.scale = k; isc.value = k; render(); }, 'chip'); });
    var out = ui.readout([['need', 'Scale đúng = thật ÷ CAD'], ['use', 'Scale đang nhập'], ['show', 'Số đo hiện trên mô hình'], ['err', 'Sai lệch so với thật'], ['paper', 'Khoảng trục này vẽ trong CAD (tỷ lệ 1:Scale)'], ['res', 'Kết luận']]);
    box.className = 'c2w'; ui.stage.appendChild(box); ui.stage.style.minHeight = '0'; ui.stage.style.minWidth = '0';
    function render() {
      var need = st.real / st.cad, show = st.cad * st.scale, err = show - st.real, ok = Math.abs(err) < 0.005 * st.real;
      var vw = 320, vh = 170, mx = 30, W = vw - 2 * mx;
      var m = Math.max(st.real, show, 1), k = W / m;
      var s = '<div class="t">Đoạn kích thước trong mô hình Tekla</div><svg viewBox="0 0 ' + vw + ' ' + vh + '" role="img" aria-label="So sánh độ dài thật và độ dài CAD sau khi nhân Scale">';
      s += '<line x1="' + mx + '" y1="40" x2="' + (mx + st.real * k) + '" y2="40" stroke="#1f6feb" stroke-width="6"/><text x="' + mx + '" y="28" font-size="12" fill="currentColor">Thật (đúng): ' + f(st.real, 0) + ' mm</text>';
      s += '<line x1="' + mx + '" y1="100" x2="' + (mx + show * k) + '" y2="100" stroke="' + (ok ? '#2f9e44' : '#e03131') + '" stroke-width="6"/><text x="' + mx + '" y="88" font-size="12" fill="currentColor">CAD × Scale: ' + f(show, 0) + ' mm</text>';
      s += '<text x="' + mx + '" y="140" font-size="12" fill="currentColor">' + (ok ? 'Khít với mô hình' : 'Lệch ' + f(Math.abs(err), 0) + ' mm → CAD ' + (err > 0 ? 'to hơn' : 'nhỏ hơn') + ' mô hình') + '</text></svg>';
      box.innerHTML = s + '<div class="cap">Add model: Browse tới tệp CAD, nhập Scale, bấm chọn điểm gốc (0; 0; 0), rồi Add model.</div>';
      out('need', f(need, 2)); out('use', f(st.scale, 2));
      out('show', f(show, 1) + ' mm'); out('err', f(err, 1) + ' mm (' + f(err / st.real * 100, 1) + ' %)');
      out('paper', f(st.span / st.scale, 2) + ' đơn vị CAD');
      out('res', ok ? '✔ Scale đúng' : '⚠ Phải nhập Scale ≈ ' + f(need, 2));
      cur = { need: need, show: show, err: err, ok: ok };
    }
    render();
    el.__debug = function () { return { st: st, cur: cur }; };
  }
  GeoWidget.register('ch02_mat_phang', function (ui, el) {
    addCss();
    if (el.getAttribute('data-mode') === 'ref') initRef(ui, el); else initWp(ui, el);
  });
})();
