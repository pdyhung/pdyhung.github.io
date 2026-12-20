/* ch12_xe_duc.js — Xe đúc và bê tông ướt: quy tải về nút (lực + mô men) và ảnh hưởng lên mô men gốc */
(function () {
  'use strict';
  GeoWidget.register('ch12_xe_duc', function (ui, el) {
    var st = { i: 7, P: 800, Mx: 2000 }, P = MK.cb.P(), sg = MK.cb.segs(P);
    var g = ui.group('Đốt đang đổ');
    ui.slider({ label: 'Đốt đang đổ bê tông Ki', min: 1, max: 12, step: 1, value: st.i, decimals: 0, onInput: function (v) { st.i = Math.round(v); draw(); } });
    ui.number({ label: 'Xe đúc P (kN)', value: st.P, min: 0, max: 2000, step: 50, onChange: function (v) { st.P = v; draw(); } }, g);
    ui.number({ label: 'Mô men xe đúc Mx (kN·m)', value: st.Mx, min: 0, max: 6000, step: 100, onChange: function (v) { st.Mx = v; draw(); } }, g);
    var out = ui.readout([['W', 'Trọng lượng BT ướt W (kN)'], ['c', 'Tâm cách mép đốt trước (m)'], ['Mn', 'Mô men nút W·c (kN·m)'], ['Fn', 'Lực nút, gồm xe đúc (kN)'], ['M0', 'M gốc trước khi đổ (kN·m)'], ['M1', 'M gốc khi đang đổ (kN·m)'], ['dM', 'Tăng M do BT ướt (kN·m)'], ['M2', 'M gốc sau khi cứng (kN·m)']]);
    var K = MK.svg(ui, 600, 400, draw);
    function draw() {
      var C = K.C(); K.clear(); var i = st.i, s = sg[i], prev = sg[i - 1], tipX = prev.b, w = MK.cb.segW(P, s.a, s.b), c = w.c - tipX;
      var r0 = MK.cb.cant(P, i - 1, { trav: st.P, travM: st.Mx });
      var r1 = MK.cb.cant(P, i - 1, { trav: st.P, travM: st.Mx, wet: { W: w.W, c: c } });
      var r2 = MK.cb.cant(P, i, { trav: st.P, travM: st.Mx });
      var sx = 40, sy = 24, xa = 40, y0 = 110, x;
      function X(v) { return xa + (v - (tipX - 4)) * sx; }
      function Y(v) { return y0 + MK.cb.h(v, P) * sy; }
      function body(a, b, fill, dash) { var pts = [[X(a), y0], [X(b), y0]], q; for (q = 10; q >= 0; q--) { x = a + (b - a) * q / 10; pts.push([X(x), Y(x)]); } K.poly(pts, { fill: fill, stroke: dash ? C.orange : C.text, 'stroke-width': 1.5, 'stroke-dasharray': dash ? '6 4' : null }); }
      body(tipX - 4, tipX, C.concrete, false);
      body(s.a, s.b, C.fillOrange, true);
      /* xe đúc */
      var xt = X(tipX), xe = X(s.b);
      K.poly([[xt - 80, y0 - 6], [xe + 6, y0 - 6], [xe + 6, y0 - 70], [xt - 30, y0 - 70]], { fill: 'none', stroke: C.red, 'stroke-width': 2 });
      K.line(xt - 30, y0 - 70, xe + 6, y0 - 6, { stroke: C.red }); K.line(xt - 80, y0 - 6, xe + 6, y0 - 70, { stroke: C.red });
      K.text(xt - 76, y0 - 78, 'xe đúc ' + MK.f(st.P, 0) + ' kN', { fill: C.red, 'font-size': 18 });
      /* tải */
      K.arrow(X(w.c), y0 + 30, X(w.c), y0 + 78 + 0 * sy, C.orange, 2.5); K.text(X(w.c), y0 + 114, 'W = ' + MK.f(w.W, 0), { 'text-anchor': 'middle', fill: C.orange, 'font-size': 20 });
      K.line(xt, y0 + 150, xt, y0 + 220, { stroke: C.muted, 'stroke-dasharray': '3 3' });
      K.arrow(xt, y0 + 150, xt, y0 + 200, C.blue, 2.5); K.text(xt - 8, y0 + 226, 'nút đầu K' + (i - 1), { 'text-anchor': 'end', fill: C.blue, 'font-size': 18 });
      K.dim(xt, X(w.c), y0 + 250, 'c = ' + MK.f(c, 2), C.muted);
      K.text(X(s.a) + 6, y0 + 152 - 0, '≡ F = W, M = W·c', { fill: C.blue, 'font-size': 18 });
      out('W', MK.f(w.W, 0)); out('c', MK.f(c, 2)); out('Mn', MK.f(w.W * c, 0)); out('Fn', MK.f(w.W + st.P, 0));
      out('M0', MK.f(r0.Mroot, 0)); out('M1', MK.f(r1.Mroot, 0)); out('dM', MK.f(r1.Mroot - r0.Mroot, 0)); out('M2', MK.f(r2.Mroot, 0));
      st.res = { W: w.W, c: c, M0: r0.Mroot, M1: r1.Mroot, M2: r2.Mroot };
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
