/* ch03_hoi_tu.js — Hội tụ lưới: tải băng 5 m trên miền 40×20 m, đàn hồi (E = 10000 kN/m², ν = 0,3, q = 100 kN/m²), PK.fe với T3/T6, lưới n×n ô, làm mịn dần về phía tải (grade) */
(function () {
  'use strict';
  var NS = [2, 3, 4, 6, 8, 12, 16], cache = {};
  function chay(type, n, grade) {
    var key = type + '_' + n + '_' + grade; if (cache[key]) return cache[key];
    var now = (window.performance || Date).now(), r = PK.fe({ W: 40, H: 20, nx: n, ny: n, type: type, E: 10000, nu: 0.3, q: 100, bq: 5, grade: grade });
    return (cache[key] = { w: r.wmax * 1000, ndof: r.ndof, nel: r.nel, ms: (window.performance || Date).now() - now, r: r });
  }
  GeoWidget.register('ch03_hoi_tu', function (ui, el) {
    var st = { type: 3, n: 8, grade: 1 };
    var g = ui.group('Lưới thử');
    ui.select({ label: 'Phần tử', value: String(st.type), options: [['3', 'T3 (3 nút)'], ['6', 'T6 (6 nút)']], onChange: function (v) { st.type = +v; draw(); } });
    ui.number({ label: 'n (nguyên 2–16): lưới n × n ô', value: st.n, min: 2, max: 16, step: 1, onChange: function (v) { st.n = Math.round(v); draw(); } }, g);
    ui.number({ label: 'Độ dồn lưới về phía tải (1 = đều, 1–3)', value: st.grade, min: 1, max: 3, step: 0.1, onChange: function (v) { st.grade = Math.round(v * 10) / 10; draw(); } }, g);
    var out = ui.readout([['nel', 'Số tam giác / số ẩn'], ['w', 'Lún lớn nhất'], ['err', 'Lệch so với T6 16 × 16'], ['ms', 'Thời gian giải'], ['sz', 'Rộng phần tử gần tải | xa tải']]);
    var K = MK.svg(ui, 600, 560, draw);
    function draw() {
      var C = K.C(); K.clear(); var a = chay(st.type, st.n, st.grade), ref = chay(6, 16, st.grade), x0 = 60, y0 = 50, w = 480, h = 240, d = '', e, i, n = st.n, gr = st.grade;
      function X(t) { return x0 + w * Math.pow(t, gr); } function Y(t) { return y0 + h * Math.pow(t, gr); }
      for (i = 0; i <= n; i++) { d += 'M' + X(i / n) + ' ' + y0 + 'L' + X(i / n) + ' ' + (y0 + h) + 'M' + x0 + ' ' + Y(i / n) + 'L' + (x0 + w) + ' ' + Y(i / n); }
      var ii, jj; for (ii = 0; ii < n; ii++) for (jj = 0; jj < n; jj++) d += 'M' + X((ii + 1) / n) + ' ' + Y(jj / n) + 'L' + X(ii / n) + ' ' + Y((jj + 1) / n);
      K.el('rect', { x: x0, y: y0, width: w, height: h, fill: C.soil, stroke: 'none' });
      K.el('path', { d: d, fill: 'none', stroke: C.muted, 'stroke-width': 1 });
      K.el('rect', { x: x0, y: y0, width: w, height: h, fill: 'none', stroke: C.text, 'stroke-width': 2.5 });
      K.line(x0, y0 - 10, x0 + w * 5 / 40, y0 - 10, { stroke: C.red, 'stroke-width': 5 }); K.text(x0 + w * 5 / 40 + 10, y0 - 12, 'q = 100 kN/m² trên 5 m', { 'font-size': 18, fill: C.red });
      K.text(x0 + w, y0 + h + 24, '40 m', { 'text-anchor': 'end', 'font-size': 18, fill: C.muted }); K.text(x0 - 8, y0 + h, '20 m', { 'text-anchor': 'end', 'font-size': 18, fill: C.muted });
      /* biểu đồ lún theo số ẩn (thang log) */
      var cx0 = 80, cy0 = 350, cw = 470, ch = 140, lo = 0.4 * ref.w, hi = 1.08 * ref.w, a0 = Math.log(15), a1 = Math.log(2600);
      function cx(nd) { return cx0 + cw * (Math.log(nd) - a0) / (a1 - a0); } function cy(v) { return cy0 + ch * (hi - v) / (hi - lo); }
      K.line(cx0, cy0, cx0, cy0 + ch, { stroke: C.muted }); K.line(cx0, cy0 + ch, cx0 + cw, cy0 + ch, { stroke: C.muted });
      K.text(cx0, 338, 'Lún lớn nhất (mm)', { 'font-size': 18, fill: C.muted });
      [100, 1000].forEach(function (v) { K.line(cx(v), cy0 + ch, cx(v), cy0 + ch + 8, { stroke: C.muted }); K.text(cx(v), cy0 + ch + 28, MK.f(v, 0), { 'text-anchor': 'middle', 'font-size': 18, fill: C.muted }); });
      K.text(cx0 + cw, cy0 + ch + 52, 'số ẩn (thang log)', { 'text-anchor': 'end', 'font-size': 18, fill: C.muted });
      [0.5, 1].forEach(function (f) { K.text(cx0 - 8, cy(f * ref.w) + 6, MK.f(f * ref.w, 0), { 'text-anchor': 'end', 'font-size': 18, fill: C.muted }); });
      K.line(cx0, cy(ref.w), cx0 + cw, cy(ref.w), { stroke: C.green, 'stroke-dasharray': '7 5', 'stroke-width': 2 });
      [[3, C.orange], [6, C.blue]].forEach(function (s) { var P = NS.map(function (m) { var r = chay(s[0], m, gr); return [cx(r.ndof), cy(Math.max(lo, r.w))]; }); K.poly(P, { open: true, fill: 'none', stroke: s[1], 'stroke-width': 3 }); P.forEach(function (p) { K.circle(p[0], p[1], 4.5, { fill: s[1] }); }); });
      K.circle(cx(a.ndof), cy(Math.max(lo, a.w)), 10, { fill: 'none', stroke: C.text, 'stroke-width': 3 });
      K.text(cx0 + cw - 4, cy(ref.w) - 8, 'mốc T6 16 × 16', { 'text-anchor': 'end', 'font-size': 18, fill: C.green });
      K.text(cx(NS.length ? chay(3, 2, gr).ndof : 20) + 10, cy(chay(3, 2, gr).w) + 24, 'T3', { 'font-size': 18, fill: C.orange }); K.text(cx(chay(6, 2, gr).ndof) + 10, cy(chay(6, 2, gr).w) + 26, 'T6', { 'font-size': 18, fill: C.blue });
      var near = 40 * Math.pow(1 / n, gr), far = 40 * (1 - Math.pow((n - 1) / n, gr));
      out('nel', a.nel + ' / ' + MK.f(a.ndof, 0)); out('w', MK.f(a.w, 2) + ' mm'); out('err', MK.f(100 * (a.w - ref.w) / ref.w, 1) + ' %'); out('ms', MK.f(a.ms, 1) + ' ms'); out('sz', MK.f(near, 2) + ' m | ' + MK.f(far, 2) + ' m');
    }
    draw(); el.__debug = function () { return { st: st, a: chay(st.type, st.n, st.grade).w }; };
  });
})();
