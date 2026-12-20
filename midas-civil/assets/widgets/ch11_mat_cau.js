/* ch11_mat_cau.js — Đường truyền tải trong hệ mặt cầu dàn: bản mặt cầu → dầm dọc → dầm ngang → nút dàn (Bài 2). */
(function () {
  'use strict';
  /* Dầm đơn giản chiều dài Lb chịu các lực tập trung F[{x, P}] và tải rải q: trả về {M, R} bằng MK.fem */
  function simple(Lb, q, pts) {
    var xs = [0, Lb]; pts.forEach(function (p) { if (p.x > 1e-9 && p.x < Lb - 1e-9) xs.push(p.x); });
    xs.sort(function (a, b) { return a - b; }); xs = xs.filter(function (x, i) { return i === 0 || x - xs[i - 1] > 1e-9; });
    var m = { nodes: xs.map(function (x) { return [x, 0]; }), elems: [], sup: [{ node: 0, ux: 1, uz: 1 }, { node: xs.length - 1, uz: 1 }], nodal: [] };
    for (var i = 0; i + 1 < xs.length; i++) m.elems.push({ n: [i, i + 1], E: 2e8, A: 0.05, I: 0.002, loads: q ? [{ t: 'dist', dir: 'gz', w1: -q, w2: -q }] : [] });
    pts.forEach(function (p) { m.nodal.push({ node: xs.indexOf(xs.filter(function (x) { return Math.abs(x - p.x) < 1e-9; })[0]), Fz: -p.P }); });
    var s = window.MK.fem.solve(m), Mm = 0; m.elems.forEach(function (e, ei) { for (var k = 0; k <= 4; k++) { var L = s.L[ei]; Mm = Math.max(Mm, s.at(ei, L * k / 4).M, -s.at(ei, L * k / 4).M); } });
    return { M: Mm, Ra: s.R[0][1], Rb: s.R[xs.length - 1][1] };
  }
  window.CH11 = window.CH11 || {}; window.CH11.simple = simple;
  if (typeof GeoWidget === 'undefined') return;
  GeoWidget.register('ch11_mat_cau', function (ui, el) {
    var st = { d: 6, B: 9, ns: 5, q: 14.7, wheel: 72.5, a: 2 };
    var g = ui.group('Hệ mặt cầu');
    [['d', 'Khoang dàn d (m)', 2, 12, 0.5], ['B', 'Tim hai dàn B (m)', 4, 16, 0.5], ['ns', 'Số dầm dọc', 2, 9, 1], ['q', 'Tải mặt cầu q (kN/m²)', 0, 40, 0.1], ['wheel', 'Bánh xe trên dầm dọc giữa (kN)', 0, 150, 2.5], ['a', 'Bánh cách dầm ngang trái a (m)', 0, 12, 0.5]].forEach(function (p) {
      ui.number({ label: p[1], value: st[p[0]], min: p[2], max: p[3], step: p[4], onChange: function (v) { st[p[0]] = p[0] === 'ns' ? Math.max(2, Math.round(v)) : v; draw(); } }, g);
    });
    var out = ui.readout([['qs', 'Tải đều lên 1 dầm dọc'], ['Ms', 'M lớn nhất dầm dọc giữa'], ['Rs', 'Phản lực đầu dầm dọc'], ['Mf', 'M lớn nhất dầm ngang'], ['Pn', 'Tải nút lên dàn (một phía)'], ['chk', 'Kiểm tra q·B·d/2']]);
    var K = MK.svg(ui, 620, 330, draw);
    function calc() {
      var qs = st.q * st.B / st.ns, a = Math.min(st.a, st.d), mid = Math.floor(st.ns / 2);
      var sm = simple(st.d, qs, [{ x: a, P: st.wheel }]);
      /* dầm ngang bên trái: nhận phản lực của hai dầm dọc kề (khoang trái và phải) */
      var F = [], j, Rl = qs * st.d, Rwheel = st.wheel * (st.d - a) / st.d;
      for (j = 0; j < st.ns; j++) F.push({ x: (j + 0.5) * st.B / st.ns, P: Rl + (j === mid ? Rwheel : 0) });
      var fb = simple(st.B, 0, F);
      var Pn = st.q * st.B * st.d / 2 + Rwheel / 2 * 0; /* chỉ tải đều */
      return { qs: qs, sm: sm, fb: fb, F: F, Pn: fb.Ra, Pnq: st.q * st.B * st.d / 2, Rwheel: Rwheel, mid: mid, a: a };
    }
    function draw() {
      var C = K.C(); K.clear(); var c = calc(), n = 3;
      var x0 = 50, sx = 520 / (n * st.d), yT = 70, yB = 250, sy = (yB - yT) / st.B;
      function X(x) { return x0 + x * sx; }
      K.line(x0 - 10, yT, x0 + 530, yT, { stroke: C.blue, 'stroke-width': 8 }); K.line(x0 - 10, yB, x0 + 530, yB, { stroke: C.blue, 'stroke-width': 8 });
      K.text(x0 - 6, yT - 14, 'dàn chủ (mặt phẳng dàn)', { 'font-size': 18, fill: C.blue });
      var j, k;
      for (j = 0; j < st.ns; j++) { var y = yT + (j + 0.5) * st.B / st.ns * sy; K.line(X(0), y, X(n * st.d), y, { stroke: C.green, 'stroke-width': j === c.mid ? 4 : 2.5 }); }
      for (k = 0; k <= n; k++) { K.line(X(k * st.d), yT, X(k * st.d), yB, { stroke: C.orange, 'stroke-width': 5 }); K.circle(X(k * st.d), yT, 7, { fill: C.text }); K.circle(X(k * st.d), yB, 7, { fill: C.text }); }
      K.text(X(st.d / 2), (yT + yB) / 2 - 8 + 0, '', {});
      var yw = yT + (c.mid + 0.5) * st.B / st.ns * sy; K.circle(X(c.a), yw, 9, { fill: C.red });
      K.text(X(c.a) + 12, yw - 12, 'bánh xe', { 'font-size': 18, fill: C.red });
      K.dim(X(0), X(st.d), yB + 34, 'd = ' + MK.f(st.d, 1) + ' m', C.muted);
      K.text(X(n * st.d) - 4, yB + 70, 'xanh lá: dầm dọc · cam: dầm ngang · xanh dương: dàn', { 'font-size': 18, fill: C.muted, 'text-anchor': 'end' });
      K.text(x0, 28, 'Mặt bằng hệ mặt cầu (B = ' + MK.f(st.B, 1) + ' m, ' + st.ns + ' dầm dọc)', { 'font-size': 20, fill: C.text });
      out('qs', MK.f(c.qs, 2) + ' kN/m');
      out('Ms', MK.f(c.sm.M, 1) + ' kN·m');
      out('Rs', MK.f(c.sm.Ra, 1) + ' / ' + MK.f(c.sm.Rb, 1) + ' kN');
      out('Mf', MK.f(c.fb.M, 1) + ' kN·m');
      out('Pn', MK.f(c.fb.Ra, 1) + ' kN');
      out('chk', MK.f(c.Pnq, 1) + ' kN (chỉ tải đều)');
      st.res = c;
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
