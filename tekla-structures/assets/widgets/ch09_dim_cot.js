/* ch09_dim_cot.js — Chuỗi kích thước vị trí bản mã dọc cột SC-1 (kiểu Việt Nam: dim bên trái, mark bên phải); chế độ "update": cập nhật bản vẽ khi mô hình đổi + Clone. SVG thuần. */
(function () {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg';
  function f(x, d) { return String(+(+x).toFixed(d == null ? 0 : d)).replace('-', '−').replace('.', ','); }
  var KG_H300 = (2 * 150 * 9 + (300 - 18) * 6.5) * 7850e-6;
  /* Điểm dim: đáy bản đế, đáy/đỉnh bản mã tầng 1, tầng 2, đỉnh cột */
  function points(m) { return [0, m.z1, m.z1 + m.h, m.z2, m.z2 + m.h, m.L].filter(function (v, i, a) { return i === 0 || v > a[i - 1]; }); }
  function check(m) {
    if (m.z1 < m.t) return 'Bản mã tầng 1 nằm trong bản đế';
    if (m.z1 + m.h > m.z2) return 'Hai bản mã chồng lên nhau';
    if (m.z2 + m.h > m.L) return 'Bản mã tầng 2 vượt quá đỉnh cột';
    return '';
  }
  function mass(m) { return (m.L - m.t) / 1000 * KG_H300 + 180 * 360 * m.t * 7850e-9 + 2 * m.b * m.h * 10 * 7850e-9; }
  window.CH09_DIM = { points: points, check: check, mass: mass, KG_H300: KG_H300 };
  GeoWidget.register('ch09_dim_cot', function (ui, el) {
    var mode = el.getAttribute('data-mode') || 'dim';
    var m0 = { L: 6000, t: 16, z1: 2765, z2: 5765, h: 220, b: 100, s: 25, kind: 'chain', dz: 0 };
    var st = Object.assign({}, m0), dr = Object.assign({}, m0);
    var g = ui.group('Cột SC-1 (mm, đo từ đáy bản đế)');
    var ins = {};
    function N(key, label, min, max, step) { ins[key] = ui.number({ label: label, value: st[key], min: min, max: max, step: step, onChange: function (v) { st[key] = v; sync(); } }, g); }
    N('L', 'Chiều dài cột L', 1000, 15000, 5); N('z1', 'Đáy bản mã tầng 1 (z₁)', 0, 14000, 5); N('z2', 'Đáy bản mã tầng 2 (z₂)', 0, 14000, 5);
    N('h', 'Chiều cao bản mã PL-10', 50, 600, 5); N('t', 'Bề dày bản đế', 6, 40, 1);
    ui.select({ label: 'Kiểu chuỗi dim', value: st.kind, options: [['chain', 'Liên tiếp (từng đoạn)'], ['cum', 'Cộng dồn từ chân cột']], onChange: function (v) { st.kind = v; sync(); } });
    ui.select({ label: 'Tỷ lệ 1:n', value: String(st.s), options: [20, 25, 30, 40, 50].map(function (n) { return [String(n), '1:' + n]; }), onChange: function (v) { st.s = +v; sync(); } });
    var status = null, clone = null;
    if (mode === 'update') {
      var g2 = ui.group('Mô hình thay đổi, rồi cập nhật bản vẽ');
      ui.number({ label: 'Dời bản mã tầng 1 lên (+) / xuống (−) (mm)', value: 0, min: -500, max: 500, step: 5, onChange: function (v) { st.dz = v; st.z1 = m0.z1 + v; ins.z1.value = st.z1; sync(); } }, g2);
      var rr = ui.row(); ui.button(rr, 'Update drawing', function () { dr = Object.assign({}, st); sync(); }, 'btn'); ui.button(rr, '↺ Đặt lại', function () { st = Object.assign({}, m0); dr = Object.assign({}, m0); ['L', 'z1', 'z2', 'h', 't'].forEach(function (k) { ins[k].value = st[k]; }); g2.querySelector('input').value = 0; sync(); }, 'btn secondary');
      var g3 = ui.group('Clone sang các cột còn lại');
      clone = { N: 8, t1: 25, t2: 6 };
      ui.number({ label: 'Số cột cần Clone (N − 1)', value: clone.N, min: 1, max: 60, step: 1, onChange: function (v) { clone.N = Math.round(v); sync(); } }, g3);
      ui.number({ label: 'Phút dim hoàn chỉnh một bản', value: clone.t1, min: 1, max: 120, step: 1, onChange: function (v) { clone.t1 = v; sync(); } }, g3);
      ui.number({ label: 'Phút chỉnh gọn mỗi bản sau Clone', value: clone.t2, min: 0, max: 60, step: 1, onChange: function (v) { clone.t2 = v; sync(); } }, g3);
    }
    var keys = [['ch', 'Chuỗi dim (bản vẽ)'], ['sum', 'Tổng chuỗi / dim tổng'], ['gaz', 'Kích thước gá (từ chân)'], ['pp', 'Trên giấy: đoạn dưới cùng'], ['ms', 'Khối lượng cột ước tính'], ['ok', 'Kiểm tra']];
    if (mode === 'update') keys.push(['stt', 'Trạng thái bản vẽ'], ['cl', 'Thời gian: tự làm / Clone']);
    var out = ui.readout(keys);
    var box = document.createElement('div'); box.style.cssText = 'padding:8px;min-width:0';
    ui.stage.appendChild(box); ui.stage.style.minHeight = '0'; ui.stage.style.minWidth = '0';
    function el2(p, t, a, s) { var e = document.createElementNS(NS, t); for (var k in a) e.setAttribute(k, a[k]); if (s != null) e.textContent = s; p.appendChild(e); return e; }
    function sync() { if (mode !== 'update') dr = Object.assign({}, st); draw(); }
    function draw() {
      var d = dr, pts = points(d), bad = check(d), H = 330, y0 = 20, k = H / d.L, X = 150;
      var Y = function (z) { return y0 + H - z * k; };
      var svg = document.createElementNS(NS, 'svg');
      svg.setAttribute('viewBox', '0 0 380 ' + (H + 50)); svg.setAttribute('style', 'width:100%;height:auto;display:block;max-height:470px');
      svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', 'Chuỗi kích thước bản mã dọc cột SC-1');
      var tc = 'var(--text)', mc = 'var(--muted)', gc = '#2f9e44';
      el2(svg, 'rect', { x: X, y: Y(d.L), width: 40, height: d.L * k, fill: 'rgba(31,111,235,.15)', stroke: tc, 'stroke-width': 1.2 });
      el2(svg, 'rect', { x: X - 25, y: Y(d.t) - 0, width: 90, height: Math.max(d.t * k, 3), fill: 'rgba(130,80,223,.4)', stroke: tc });
      [d.z1, d.z2].forEach(function (z) { el2(svg, 'rect', { x: X + 40, y: Y(z + d.h), width: 26, height: Math.max(d.h * k, 3), fill: 'rgba(130,80,223,.35)', stroke: tc, 'stroke-width': 1 }); });
      var dxl = X - 40;
      function tick(y) { el2(svg, 'line', { x1: dxl - 6, y1: y, x2: dxl + 6, y2: y, stroke: gc, 'stroke-width': 1.2 }); el2(svg, 'line', { x1: dxl + 6, y1: y, x2: X - 28, y2: y, stroke: mc, 'stroke-width': 0.4 }); }
      el2(svg, 'line', { x1: dxl, y1: Y(0), x2: dxl, y2: Y(d.L), stroke: gc, 'stroke-width': 1 });
      pts.forEach(function (z) { tick(Y(z)); });
      for (var i = 1; i < pts.length; i++) {
        var a = pts[i - 1], b = pts[i], v = d.kind === 'chain' ? b - a : b, label = f(v);
        var ym = (Y(a) + Y(b)) / 2;
        if (d.kind === 'cum') { var ex = dxl - 10 - (i - 1) * 0; }
        el2(svg, 'text', { x: dxl - 9, y: ym + 3, 'font-size': 9, fill: gc, 'text-anchor': 'end' }, label);
      }
      var xt = dxl - 46; el2(svg, 'line', { x1: xt, y1: Y(0), x2: xt, y2: Y(d.L), stroke: gc, 'stroke-width': 1 });
      el2(svg, 'line', { x1: xt - 5, y1: Y(0), x2: xt + 5, y2: Y(0), stroke: gc, 'stroke-width': 1.2 }); el2(svg, 'line', { x1: xt - 5, y1: Y(d.L), x2: xt + 5, y2: Y(d.L), stroke: gc, 'stroke-width': 1.2 });
      el2(svg, 'text', { x: xt - 4, y: Y(d.L / 2), 'font-size': 10, fill: gc, 'text-anchor': 'middle', transform: 'rotate(-90 ' + (xt - 4) + ' ' + Y(d.L / 2) + ')' }, f(d.L));
      [['H300-1', Y(d.L * 0.55), 190], ['P10-1', Y(d.z2 + d.h / 2), 218], ['P10-1', Y(d.z1 + d.h / 2), 218], ['P16-1', Y(d.t / 2), 218]].forEach(function (mk) {
        el2(svg, 'line', { x1: mk[2] - 14 > 190 ? 216 : 190, y1: mk[1], x2: 270, y2: mk[1], stroke: mc, 'stroke-width': 0.6 });
        el2(svg, 'ellipse', { cx: 300, cy: mk[1], rx: 28, ry: 10, fill: 'var(--surface)', stroke: '#8250df' }); el2(svg, 'text', { x: 300, y: mk[1] + 4, 'font-size': 11, fill: tc, 'text-anchor': 'middle' }, mk[0]);
      });
      el2(svg, 'text', { x: 8, y: H + 42, 'font-size': 10, fill: mc }, 'Dim bên trái · mark bên phải · gốc dim: đáy bản đế');
      if (bad) el2(svg, 'text', { x: 8, y: 12, 'font-size': 11, fill: '#e03131' }, '✘ ' + bad);
      box.innerHTML = ''; box.appendChild(svg);
      var seg = []; for (var j = 1; j < pts.length; j++) seg.push(pts[j] - pts[j - 1]);
      var sum = seg.reduce(function (p, q) { return p + q; }, 0);
      out('ch', d.kind === 'chain' ? seg.map(f).join(' + ') : pts.slice(1).map(f).join(' ; '));
      out('sum', d.kind === 'chain' ? f(sum) + ' = ' + f(d.L) + (sum === d.L ? ' (khớp)' : ' (LỆCH)') : 'dim tổng ' + f(d.L));
      out('gaz', 'tầng 1: ' + f(d.z1) + ' · tầng 2: ' + f(d.z2) + ' (đáy bản mã)');
      out('pp', f(pts[1] - pts[0]) + ' mm / ' + d.s + ' = ' + f((pts[1] - pts[0]) / d.s, 1) + ' mm');
      out('ms', f(mass(d), 1) + ' kg (thân H300 + bản đế + 2 bản mã 100×' + d.h + '×10)');
      out('ok', bad ? '✘ ' + bad : '✔ đủ thông tin gá: ' + pts.length + ' điểm dim, chuỗi khép kín');
      if (mode === 'update') {
        var stale = ['L', 'z1', 'z2', 'h', 't'].some(function (kk) { return st[kk] !== dr[kk]; });
        out('stt', stale ? 'Cần cập nhật (mô hình: z₁ = ' + f(st.z1) + ', bản vẽ vẫn ' + f(dr.z1) + ') → bấm Update drawing' : 'Bản vẽ khớp mô hình');
        out('cl', f(clone.N * clone.t1 + clone.t1) + ' phút / ' + f(clone.t1 + clone.N * clone.t2) + ' phút (tiết kiệm ' + f(clone.N * (clone.t1 - clone.t2)) + ' phút)');
      }
    }
    draw();
    el.__debug = function () { return { st: st, dr: dr }; };
  });
})();
