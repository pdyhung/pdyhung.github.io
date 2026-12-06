/* ch03_doc.js — Bài 5, 6: dầm nghiêng (Start/End Level Offset) và sàn nghiêng (Slope Arrow): độ dốc %, góc, chiều dài thực. SVG thuần. */
(function () {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg';
  function f(x, d) { return (+(+x).toFixed(d == null ? 2 : d)).toString().replace('-', '−').replace('.', ','); }
  GeoWidget.register('ch03_doc', function (ui, el) {
    var A = function (k, d) { var v = el.getAttribute('data-' + k); return v == null ? d : +v; };
    var kind = el.getAttribute('data-kind') || 'beam';
    var st = { kind: kind, L: A('l', 4.2), z1: A('z1', 0), z2: A('z2', 600), b: A('b', 220), h: A('h', 400), W: A('w', 3), t: A('t', 120), nh: A('nh', 0), dh: A('dh', 100) };
    var g1 = ui.group(kind === 'beam' ? 'Dầm: Start/End Level Offset' : 'Sàn: Slope Arrow (đuôi → đầu mũi tên)');
    ui.number({ label: kind === 'beam' ? 'Chiều dài hình chiếu L (m)' : 'Chiều dài theo hướng dốc L (m)', value: st.L, min: 0.5, max: 20, step: 0.1, onChange: function (v) { st.L = v; refresh(); } }, g1);
    ui.number({ label: kind === 'beam' ? 'Start Level Offset (mm)' : 'Height Offset at Tail (mm)', value: st.z1, min: -5000, max: 5000, step: 50, onChange: function (v) { st.z1 = v; refresh(); } }, g1);
    ui.number({ label: kind === 'beam' ? 'End Level Offset (mm)' : 'Height Offset at Head (mm)', value: st.z2, min: -5000, max: 5000, step: 50, onChange: function (v) { st.z2 = v; refresh(); } }, g1);
    var g2 = ui.group(kind === 'beam' ? 'Tiết diện và lỗ xuyên dầm' : 'Tấm sàn');
    if (kind === 'beam') {
      ui.number({ label: 'b (mm)', value: st.b, min: 150, max: 600, step: 10, onChange: function (v) { st.b = v; refresh(); } }, g2);
      ui.number({ label: 'h (mm)', value: st.h, min: 200, max: 1000, step: 10, onChange: function (v) { st.h = v; refresh(); } }, g2);
      ui.number({ label: 'Số lỗ tròn xuyên dầm', value: st.nh, min: 0, max: 10, step: 1, onChange: function (v) { st.nh = Math.max(0, Math.round(v)); refresh(); } }, g2);
      ui.number({ label: 'Đường kính lỗ (mm)', value: st.dh, min: 20, max: 300, step: 10, onChange: function (v) { st.dh = v; refresh(); } }, g2);
    } else {
      ui.number({ label: 'Bề rộng W (m)', value: st.W, min: 0.5, max: 20, step: 0.1, onChange: function (v) { st.W = v; refresh(); } }, g2);
      ui.number({ label: 'Chiều dày t (mm)', value: st.t, min: 80, max: 400, step: 10, onChange: function (v) { st.t = v; refresh(); } }, g2);
    }
    var rows = [['dh', 'Chênh cao Δh'], ['sl', 'Độ dốc'], ['an', 'Góc nghiêng'], ['ra', 'Tỉ lệ 1 : n'], ['Lt', kind === 'beam' ? 'Chiều dài dọc tim dầm' : 'Chiều dài mặt dốc']];
    rows.push(kind === 'beam' ? ['V', 'Thể tích bê tông (trừ lỗ)'] : ['A', 'Diện tích mặt sàn: hình chiếu / mặt dốc']);
    var out = ui.readout(rows);
    var box = document.createElement('div'); box.style.cssText = 'padding:8px;color:var(--text)'; ui.stage.appendChild(box);
    function calc() {
      var dz = (st.z2 - st.z1) / 1000, sl = dz / st.L, Lt = Math.sqrt(st.L * st.L + dz * dz);
      return { dz: dz, sl: sl * 100, ang: Math.atan(sl) * 180 / Math.PI, n: dz === 0 ? Infinity : Math.abs(st.L / dz), Lt: Lt };
    }
    function mk(t, a, parent) { var e = document.createElementNS(NS, t); for (var k in a) e.setAttribute(k, a[k]); if (parent) parent.appendChild(e); return e; }
    function tx(svg, x, y, s, o) { var t = mk('text', { x: x, y: y, fill: (o && o.c) || 'var(--text)', 'text-anchor': (o && o.a) || 'middle' }, svg); t.textContent = s; return t; }
    function refresh() {
      var c = calc();
      out('dh', f(c.dz * 1000, 0) + ' mm'); out('sl', f(c.sl, 2) + ' %'); out('an', f(c.ang, 2) + '°');
      out('ra', c.dz === 0 ? 'nằm ngang' : '1 : ' + f(c.n, 2)); out('Lt', f(c.Lt, 3) + ' m');
      if (kind === 'beam') {
        var b = st.b / 1000, h = st.h / 1000, Vh = st.nh * Math.PI * Math.pow(st.dh / 1000, 2) / 4 * b;
        out('V', f(b * h * c.Lt - Vh, 4) + ' m³ (nguyên: ' + f(b * h * c.Lt, 4) + ' m³, lỗ: ' + f(Vh, 4) + ' m³)');
      } else out('A', f(st.W * st.L, 2) + ' m² / ' + f(st.W * c.Lt, 2) + ' m²');
      box.innerHTML = '';
      var Wd = 640, Hd = 250, m = 70, base = 175, sx = (Wd - 2 * m) / st.L, zmax = Math.max(Math.abs(st.z1), Math.abs(st.z2), 400) / 1000;
      var sy = Math.min(110 / zmax, sx); /* tỉ lệ đứng, không vượt tỉ lệ ngang */
      var svg = mk('svg', { viewBox: '0 0 ' + Wd + ' ' + Hd, width: '100%', role: 'img', 'aria-label': 'Mặt cắt dọc dầm hoặc sàn nghiêng' }, box);
      svg.style.cssText = 'display:block;max-width:100%;height:auto;font:16px system-ui,sans-serif';
      var y1 = base - st.z1 / 1000 * sy, y2 = base - st.z2 / 1000 * sy, x1 = m, x2 = m + st.L * sx;
      var th = Math.max(8, (kind === 'beam' ? st.h : st.t) / 1000 * sy * 1.0);
      mk('line', { x1: m - 20, y1: base, x2: x2 + 20, y2: base, stroke: '#8250df', 'stroke-dasharray': '8 4', 'stroke-width': 1.3 }, svg);
      tx(svg, m - 22, base + 4, 'Level', { a: 'end', c: '#8250df' });
      mk('polygon', { points: [x1, y1, x2, y2, x2, y2 + th, x1, y1 + th].join(' '), fill: kind === 'beam' ? '#7aa2d6' : '#c9d3e3', 'fill-opacity': 0.85, stroke: 'var(--text)', 'stroke-width': 1.5 }, svg);
      if (kind === 'beam') for (var i = 0; i < st.nh; i++) {
        var u = (i + 1) / (st.nh + 1), cx = x1 + u * (x2 - x1), cy = y1 + u * (y2 - y1) + th / 2;
        mk('circle', { cx: cx, cy: cy, r: Math.max(2, Math.min(th / 2.5, st.dh / 1000 * sy / 2)), fill: 'var(--surface)', stroke: 'var(--text)' }, svg);
      }
      if (c.dz !== 0) {
        mk('line', { x1: x2 + 14, y1: y1, x2: x2 + 14, y2: y2, stroke: '#d9480f', 'stroke-width': 1.8 }, svg);
        mk('line', { x1: x1, y1: y1, x2: x2 + 14, y2: y1, stroke: '#d9480f', 'stroke-dasharray': '3 3' }, svg);
        tx(svg, x2 + 18, (y1 + y2) / 2 + 4, 'Δh = ' + f(c.dz * 1000, 0), { a: 'start', c: '#d9480f' });
      }
      tx(svg, (x1 + x2) / 2, Hd - 12, 'L = ' + f(st.L, 2) + ' m   |   dốc ' + f(c.sl, 2) + ' %   |   góc ' + f(c.ang, 2) + '°');
      tx(svg, x1, Math.min(y1, base) - 14, kind === 'beam' ? 'Đầu (Start)' : 'Đuôi (Tail)');
      tx(svg, x2, Math.min(y2, base) - 14, kind === 'beam' ? 'Cuối (End)' : 'Đầu (Head)');
    }
    refresh();
    el.__debug = function () { return { st: st, c: calc() }; };
  });
})();
