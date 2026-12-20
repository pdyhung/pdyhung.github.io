/* ch09_tendon.js — Cáp DƯL parabol: độ lệch tâm, độ dốc, góc đổi hướng, tải tương đương */
(function () {
  'use strict';
  GeoWidget.register('ch09_tendon', function (ui, el) {
    var X = CH09, f = MK.f, st = { L: 30, e0: 0, em: 0.75, x: 7.5, P: 4380 };
    function par() { var p = {}, k; for (k in X.D) p[k] = X.D[k]; p.L = st.L; p.e0 = st.e0; p.em = st.em; return p; }
    var g = ui.group('Cáp parabol trong dầm giản đơn');
    function num(label, key, min, max, step) {
      ui.number({ label: label, value: st[key], min: min, max: max, step: step, onChange: function (v) { st[key] = v; if (st.x > st.L) st.x = st.L; draw(); } }, g);
    }
    num('Nhịp L (m)', 'L', 10, 60, 1);
    num('Lệch tâm đầu cáp e0 (m, dưới trọng tâm +)', 'e0', -0.5, 0.8, 0.05);
    num('Lệch tâm giữa nhịp em (m)', 'em', 0, 0.8, 0.05);
    num('Vị trí xét x (m)', 'x', 0, 60, 0.5);
    num('Lực cáp P (kN)', 'P', 0, 20000, 50);
    var out = ui.readout([['e', 'Lệch tâm e(x)'], ['z', 'Cao độ cáp so với đáy'], ['sl', 'Độ dốc tại x'], ['al', 'Góc đổi hướng 0 → x'], ['len', 'Chiều dài cáp'], ['w', 'Tải tương đương w'], ['m0', 'Mô men đầu P·e0']]);
    var K = MK.svg(ui, 600, 330, draw);
    function draw() {
      var p = par(), C = K.C(), x0 = 40, w = 520, yTop = 40, vs = 80, yBot = yTop + p.H * vs, sx = w / st.L, i, n = 60, pts = [];
      K.clear();
      function yy(e) { return yBot - (p.yb - e) * vs; }
      K.poly([[x0, yTop], [x0 + w, yTop], [x0 + w, yBot], [x0, yBot]], { fill: C.concrete, stroke: C.muted, 'stroke-width': 1.5 });
      K.line(x0, yy(0), x0 + w, yy(0), { stroke: C.muted, 'stroke-dasharray': '6 5' });
      K.text(x0 + w - 4, yy(0) - 6, 'trọng tâm', { 'text-anchor': 'end', fill: C.muted, 'font-size': 17 });
      for (i = 0; i <= n; i++) pts.push([x0 + w * i / n, yy(X.e(p, st.L * i / n))]);
      K.poly(pts, { open: true, fill: 'none', stroke: C.blue, 'stroke-width': 4 });
      [x0, x0 + w].forEach(function (xx) { K.poly([[xx, yBot + 2], [xx - 12, yBot + 22], [xx + 12, yBot + 22]], { fill: 'none', stroke: C.text, 'stroke-width': 2 }); });
      var px = x0 + st.x * sx, py = yy(X.e(p, st.x)), sl = X.slope(p, st.x);
      K.line(px, yTop, px, yBot, { stroke: C.orange, 'stroke-dasharray': '4 4' });
      var ang = Math.atan(sl), tl = 46; K.line(px - tl * Math.cos(ang), py - tl * Math.sin(ang), px + tl * Math.cos(ang), py + tl * Math.sin(ang), { stroke: C.red, 'stroke-width': 3 });
      K.circle(px, py, 7, { fill: C.orange, stroke: C.text });
      K.text(px + (st.x > st.L * 0.7 ? -10 : 10), yTop - 8, 'x = ' + f(st.x, 1) + ' m', { 'text-anchor': st.x > st.L * 0.7 ? 'end' : 'start', fill: C.orange, 'font-size': 18 });
      K.dim(x0, x0 + w, yBot + 56, 'L = ' + f(st.L, 1) + ' m', C.muted);
      var wq = X.weq(p, st.P);
      for (i = 0; i <= 12; i++) K.arrow(x0 + w * i / 12, yBot + 128, x0 + w * i / 12, yBot + 92, C.green, 2);
      K.line(x0, yBot + 128, x0 + w, yBot + 128, { stroke: C.green, 'stroke-width': 2 });
      K.text(x0 + w / 2, yBot + 150, 'tải tương đương w = ' + f(wq, 1) + ' kN/m (hướng lên)', { 'text-anchor': 'middle', fill: C.green, 'font-size': 18 });
      out('e', f(X.e(p, st.x), 3) + ' m');
      out('z', f(p.yb - X.e(p, st.x), 3) + ' m');
      out('sl', f(sl * 100, 2) + ' %');
      out('al', f(X.alpha(p, st.x), 4) + ' rad (' + f(X.alpha(p, st.x) * 180 / Math.PI, 2) + '°)');
      out('len', f(X.arc(p), 3) + ' m');
      out('w', f(wq, 2) + ' kN/m');
      out('m0', f(st.P * st.e0, 1) + ' kN·m');
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
