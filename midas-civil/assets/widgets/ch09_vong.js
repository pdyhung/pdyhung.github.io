/* ch09_vong.js — Độ vồng giữa nhịp theo thời gian: cáp võng lên, tải xuống, từ biến khuếch đại */
(function () {
  'use strict';
  GeoWidget.register('ch09_vong', function (ui, el) {
    var X = CH09, f = MK.f, st = { Pi: 4380, Pe: 3650, em: 0.75, e0: 0, RH: 70 };
    var g = ui.group('Lực cáp và cáp');
    function num(label, key, min, max, step) { ui.number({ label: label, value: st[key], min: min, max: max, step: step, onChange: function (v) { st[key] = v; draw(); } }, g); }
    num('Lực cáp sau tức thời Pi (kN)', 'Pi', 0, 10000, 50);
    num('Lực cáp dài hạn Pe (kN)', 'Pe', 0, 10000, 50);
    num('Lệch tâm giữa nhịp em (m)', 'em', 0, 0.8, 0.05);
    num('Lệch tâm đầu cáp e0 (m)', 'e0', -0.5, 0.8, 0.05);
    num('Độ ẩm RH (%)', 'RH', 40, 99, 1);
    var out = ui.readout([['up', 'Vồng do cáp (Pi)'], ['dg', 'Võng do bản thân dầm'], ['a', 'Lúc căng cáp (t = 7)'], ['b', 'Trước đổ bản (t = 60)'], ['c', 'Dài hạn (t = 10 000)'], ['ph', 'φ(60), φ(∞)']]);
    var K = MK.svg(ui, 600, 280, draw);
    function res() {
      var p = {}, k, c; for (k in X.D) p[k] = X.D[k]; p.em = st.em; p.e0 = st.e0;
      var T = 36500, ph60 = X.phi(60, 7, st.RH, p.h0, p.fck), phI = X.phi(T, 7, st.RH, p.h0, p.fck), r = st.Pe / st.Pi;
      var lam60 = 1 - (1 - r) * ph60 / phI, up0 = X.upP(p, st.Pi), dg = X.dnQ(p, p.g), dk = X.dnQ(p, p.bs * p.ts * 25), cc = X.comp(p);
      var dw = X.dnQ(p, p.dw, cc.I), pk = X.phi(T, 60, st.RH, p.h0, p.fck), pw = X.phi(T, 90, st.RH, p.h0, p.fck);
      return { up0: up0, dg: dg, a: up0 - dg, b: (1 + ph60) * (lam60 * up0 - dg), c: (1 + phI) * (r * up0 - dg) - (1 + pk) * dk - (1 + pw) * dw, ph60: ph60, phI: phI, dk: dk, dw: dw };
    }
    function draw() {
      var C = K.C(), q = res(), x0 = 40, w = 520, y0 = 120, i, n = 40, vals = [q.a, q.b, q.c], cols = [C.green, C.blue, C.red], names = ['t = 7', 't = 60', 't = 10 000'];
      var mx = Math.max(Math.abs(q.a), Math.abs(q.b), Math.abs(q.c), 0.01), sc = 70 / mx;
      K.clear();
      K.line(x0, y0, x0 + w, y0, { stroke: C.muted, 'stroke-dasharray': '6 5' });
      [x0, x0 + w].forEach(function (xx) { K.poly([[xx, y0 + 2], [xx - 11, y0 + 20], [xx + 11, y0 + 20]], { fill: 'none', stroke: C.text, 'stroke-width': 2 }); });
      vals.forEach(function (v, j) {
        var pts = []; for (i = 0; i <= n; i++) { var s = i / n; pts.push([x0 + w * s, y0 - v * sc * Math.sin(Math.PI * s) ]); }
        K.poly(pts, { open: true, fill: 'none', stroke: cols[j], 'stroke-width': 4 });
        K.text(x0 + 6, 214 + j * 24, names[j] + ' ngày: ' + f(v * 1000, 1) + ' mm', { 'font-size': 18, fill: cols[j] });
      });
      K.text(x0 + w, 214, 'dương = vồng lên', { 'text-anchor': 'end', 'font-size': 17, fill: C.muted });
      K.text(x0 + w, 238, '(hình phóng đại)', { 'text-anchor': 'end', 'font-size': 17, fill: C.muted });
      out('up', f(q.up0 * 1000, 1) + ' mm'); out('dg', f(q.dg * 1000, 1) + ' mm');
      out('a', f(q.a * 1000, 1) + ' mm'); out('b', f(q.b * 1000, 1) + ' mm'); out('c', f(q.c * 1000, 1) + ' mm');
      out('ph', f(q.ph60, 2) + '; ' + f(q.phI, 2));
      st.res = q;
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
