/* ch09_nhan_ghi.js — Part mark / Bolt mark: ghi chú lỗ "nD<đường kính lỗ>", chiều cao chữ theo tỷ lệ, mark nào hiện trên GA hay assembly. SVG thuần. */
(function () {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg';
  function f(x, d) { return String(+(+x).toFixed(d == null ? 1 : d)).replace('-', '−').replace('.', ','); }
  /* Quy ước thường dùng: lỗ = d + 2 mm (đến M24), d + 3 mm (từ M27) */
  function hole(d) { return d <= 24 ? d + 2 : d + 3; }
  window.CH09_NHAN = { hole: hole };
  GeoWidget.register('ch09_nhan_ghi', function (ui, el) {
    var st = { n: 4, d: 24, sym: 'D', h: 2.5, s: 25, view: 'asm', ov: 0 };
    var g = ui.group('Bolt mark');
    ui.number({ label: 'Số lỗ n', value: st.n, min: 1, max: 12, step: 1, onChange: function (v) { st.n = Math.round(v); draw(); } }, g);
    var sd = ui.select({ label: 'Đường kính bu lông', value: String(st.d), options: [16, 18, 20, 22, 24, 27, 30].map(function (d) { return [String(d), 'M' + d]; }), onChange: function (v) { st.d = +v; draw(); } });
    ui.number({ label: 'Hiệu chỉnh đường kính lỗ (mm, +/−)', value: st.ov, min: -4, max: 10, step: 1, onChange: function (v) { st.ov = Math.round(v); draw(); } }, g);
    ui.select({ label: 'Ký hiệu đường kính', value: st.sym, options: [['D', 'D (kiểu Việt Nam)'], ['Ø', 'Ø (mặc định)']], onChange: function (v) { st.sym = v; draw(); } });
    var g2 = ui.group('Chữ và loại bản vẽ');
    ui.number({ label: 'Chiều cao chữ trên giấy (mm)', value: st.h, min: 1, max: 8, step: 0.5, onChange: function (v) { st.h = v; draw(); } }, g2);
    ui.select({ label: 'Tỷ lệ bản vẽ 1:n', value: String(st.s), options: [10, 20, 25, 50, 75, 100].map(function (n) { return [String(n), '1:' + n]; }), onChange: function (v) { st.s = +v; draw(); } });
    ui.select({ label: 'Loại bản vẽ', value: st.view, options: [['ga', 'GA (bản vẽ tổng thể)'], ['asm', 'Assembly (shop)'], ['sp', 'Single part']], onChange: function (v) { st.view = v; draw(); } });
    var out = ui.readout([['bm', 'Bolt mark'], ['hd', 'Đường kính lỗ'], ['pm', 'Part mark trên cột SC-1'], ['bl', 'Bu lông trên bản vẽ'], ['ht', 'Chữ cao thực tương đương'], ['wh', 'Vì sao dùng đường kính lỗ']]);
    var box = document.createElement('div'); box.style.cssText = 'padding:8px;min-width:0';
    ui.stage.appendChild(box); ui.stage.style.minHeight = '0'; ui.stage.style.minWidth = '0';
    function el2(p, t, a, s) { var e = document.createElementNS(NS, t); for (var k in a) e.setAttribute(k, a[k]); if (s != null) e.textContent = s; p.appendChild(e); return e; }
    function draw() {
      var hd = hole(st.d) + st.ov, text = st.n + st.sym + hd;
      var svg = document.createElementNS(NS, 'svg');
      svg.setAttribute('viewBox', '0 0 420 230'); svg.setAttribute('style', 'width:100%;height:auto;display:block;max-height:380px');
      svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', 'Bản mã có lỗ và ghi chú bolt mark');
      var tc = 'var(--text)', mc = 'var(--muted)';
      el2(svg, 'rect', { x: 40, y: 40, width: 180, height: 120, fill: 'rgba(31,111,235,.15)', stroke: tc, 'stroke-width': 1.4 });
      var n = Math.min(st.n, 12), cols = Math.min(n, 4), rows = Math.ceil(n / cols), i, k = 0;
      for (var r = 0; r < rows; r++) for (var c = 0; c < cols && k < n; c++, k++) {
        var cx = 40 + 180 * (c + 1) / (cols + 1), cy = 40 + 120 * (r + 1) / (rows + 1);
        el2(svg, 'circle', { cx: cx, cy: cy, r: Math.max(4, Math.min(11, hd / 3)), fill: 'none', stroke: tc, 'stroke-width': 1.2 });
        el2(svg, 'line', { x1: cx - 6, y1: cy, x2: cx + 6, y2: cy, stroke: mc, 'stroke-width': 0.7 });
        el2(svg, 'line', { x1: cx, y1: cy - 6, x2: cx, y2: cy + 6, stroke: mc, 'stroke-width': 0.7 });
      }
      if (st.view !== 'ga') {
        el2(svg, 'polyline', { points: '150,70 250,36 300,36', fill: 'none', stroke: mc, 'stroke-width': 0.8 });
        el2(svg, 'text', { x: 304, y: 40, 'font-size': 15, fill: '#2f9e44', 'font-weight': 700 }, text);
        el2(svg, 'text', { x: 304, y: 56, 'font-size': 10, fill: mc }, 'Number of bolts + "' + st.sym + '" + Hole diameter');
      } else {
        el2(svg, 'text', { x: 250, y: 40, 'font-size': 11, fill: mc }, 'GA: không ghi bolt mark');
      }
      var pm = st.view === 'ga' ? 'SC-1 (Assembly position)' : 'H300-1, P16-1 … (Part position)';
      var mk = st.view === 'ga' ? 'SC-1' : (st.view === 'sp' ? 'P16-1' : 'P16-1');
      el2(svg, 'polyline', { points: '210,155 250,185 290,185', fill: 'none', stroke: mc, 'stroke-width': 0.8 });
      el2(svg, 'ellipse', { cx: 322, cy: 185, rx: 30, ry: 14, fill: 'none', stroke: '#8250df', 'stroke-width': 1.2 });
      el2(svg, 'text', { x: 322, y: 190, 'font-size': 14, fill: tc, 'text-anchor': 'middle' }, mk);
      el2(svg, 'text', { x: 40, y: 190, 'font-size': 11, fill: mc }, 'Bản đế PL-180X360X16 (minh họa)');
      box.innerHTML = ''; box.appendChild(svg);
      out('bm', st.view === 'ga' ? 'không hiện (GA không ghi bu lông)' : text);
      out('hd', 'M' + st.d + ' → lỗ ' + hd + ' mm (quy ước +' + (hole(st.d) - st.d) + (st.ov ? ', chỉnh ' + (st.ov > 0 ? '+' : '') + st.ov : '') + ')');
      out('pm', pm);
      out('bl', st.view === 'ga' ? 'không hiện' : 'ký hiệu tròn (Symbol 2), tích Hole và Axis');
      out('ht', f(st.h) + ' mm giấy × ' + st.s + ' = ' + f(st.h * st.s) + ' mm ngoài thực tế');
      out('wh', 'Xưởng đột/khoan lỗ theo đường kính lỗ, không cần đường kính bu lông');
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
