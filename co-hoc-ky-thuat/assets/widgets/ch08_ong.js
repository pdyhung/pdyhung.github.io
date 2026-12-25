/* ch08_ong.js — Ống A(0;0;0) → lên a (z) → b (y) → c (x) tới D. Lực F, ngẫu lực M0 theo x tại D, trọng lượng ống w. Phản lực ngàm A, M_A. Hình phóng 3 lần. */
(function () {
  'use strict';
  var XANH = 0x3b82f6, CAM = 0xe8703a, TIM = 0x9166e0, LA = 0x2f9e5f, XAM = 0x8899aa, KS = 3, bo = function (v) { return '(' + v.map(function (x) { return CO.s(x, 1); }).join('; ') + ')'; };
  GeoWidget.register('ch08_ong', function (ui, el) {
    var dau = { a: 0.8, b: 0.6, c: 0.5, Fx: 0, Fy: 60, Fz: -120, M0: 0, w: 0 }, st = Object.assign({}, dau), sl = {};
    function truot(k, label, a, b, buoc, dv, dec) { sl[k] = ui.slider({ label: label, min: a, max: b, step: buoc, value: st[k], decimals: dec, unit: dv, onInput: function (v) { st[k] = v; ve(); } }); }
    truot('a', 'Đoạn đứng a (theo z)', 0.2, 1.2, 0.05, 'm', 2); truot('b', 'Đoạn b (theo y)', 0, 1.2, 0.05, 'm', 2); truot('c', 'Đoạn c (theo x)', 0, 1, 0.05, 'm', 2);
    truot('Fx', 'Lực F_x', -150, 150, 5, 'N', 0); truot('Fy', 'Lực F_y', -150, 150, 5, 'N', 0); truot('Fz', 'Lực F_z', -150, 150, 5, 'N', 0);
    truot('M0', 'Ngẫu lực vặn M₀ (theo x)', -50, 50, 1, 'N·m', 0); truot('w', 'Trọng lượng ống', 0, 80, 5, 'N/m', 0);
    ui.button(ui.row(), '↺ Đặt lại', function () { st = Object.assign({}, dau); Object.keys(sl).forEach(function (k) { sl[k].set(st[k]); }); ve(); }, 'btn secondary');
    var out = ui.readout([['F', 'Phản lực A (N)'], ['M', 'Mômen M_A (N·m)'], ['u', 'Uốn tại A'], ['x', 'Xoắn tại A']]);
    var S = GeoWidget.scene3d(ui, { aria: 'Ống gấp khúc ngàm ở sàn' }), P = CO.panel(ui);
    function tinh() {
      var D = [st.c, st.b, st.a], F = [st.Fx, st.Fy, st.Fz], q = [[st.a, [0, 0, st.a / 2]], [st.b, [0, st.b / 2, st.a]], [st.c, [st.c / 2, st.b, st.a]]].map(function (d) { return { r: d[1], F: [0, 0, -st.w * d[0]] }; });
      var X = CO.cross(D, F), Y = q.reduce(function (s, d) { return CO.add(s, CO.cross(d.r, d.F)); }, [st.M0, 0, 0]), R = q.reduce(function (s, d) { return CO.add(s, d.F); }, F);
      return { D: D, F: F, X: X, Y: Y, A: CO.mul(-1, R), M: CO.mul(-1, CO.add(X, Y)) };
    }
    var k = function (p) { return CO.mul(KS, p); }, cat = function (v, s, m) { var l = CO.len(v) * s; return l < 0.12 ? null : CO.mul(Math.min(l, m) / CO.len(v), v); };
    var lai = CO.group3(S, function (g) {
      var q = tinh(), E = [0, 0, st.a], G = [0, st.b, st.a], O = [0, 0, 0], s = 0.45, v;
      CO.axes3(S, 3.6, g); CO.plate3(S, [[-s, -s, 0], [s, -s, 0], [s, s, 0], [-s, s, 0]], XAM, g, 0.6);
      [[O, E], [E, G], [G, q.D]].forEach(function (d) { CO.rod3(S, k(d[0]), k(d[1]), XAM, g, 0.09); }); CO.dot3(S, k(E), XAM, g, 0.09); CO.dot3(S, k(G), XAM, g, 0.09); CO.dot3(S, k(q.D), XANH, g, 0.1, 'D');
      g.add(S.line(CO.p3(O), CO.p3(k(q.D)), { dashed: true, color: LA })); g.add(S.label('r', CO.p3(CO.mul(0.55, k(q.D))), 0.18));
      if ((v = cat(q.F, 0.011, 2))) CO.arrow3(S, k(q.D), CO.add(k(q.D), v), XANH, g, { r: 0.045, label: 'F' });
      if (st.M0) { v = [Math.sign(st.M0) * Math.max(0.5, Math.abs(st.M0) * 0.025), 0, 0]; var d0 = CO.add(k(q.D), [0.25, 0, 0]); CO.arrow3(S, v[0] > 0 ? d0 : CO.sub(d0, v), v[0] > 0 ? CO.add(d0, v) : d0, TIM, g, { r: 0.045, label: 'M₀', two: true }); }
      if ((v = cat(q.A, 0.011, 2))) CO.arrow3(S, O, v, CAM, g, { r: 0.05, label: 'A' });
      if ((v = cat(q.M, 0.015, 2.4))) CO.arrow3(S, O, v, TIM, g, { r: 0.055, label: 'M_A', two: true });
    });
    function ve() {
      var q = tinh(), them = CO.len(q.Y) > 1e-9;
      out('F', bo(q.A)); out('M', bo(q.M)); out('u', CO.s(Math.hypot(q.M[0], q.M[1]), 1) + ' N·m'); out('x', CO.s(Math.abs(q.M[2]), 1) + ' N·m');
      P('$$\\vec r_{AD}\\times\\vec F = ' + CO.det(q.D, q.F, 2) + '$$$$= ' + CO.vec(q.X, 1) + '\\ (\\text{N}\\cdot\\text{m})$$' + (them ? '$$\\text{Ngẫu lực và trọng lượng: } ' + CO.vec(q.Y, 1) + '$$' : '') + '$$\\vec M_A = ' + CO.vec(q.M, 1) + '\\ (\\text{N}\\cdot\\text{m})$$');
      lai();
    }
    if (S) S.setView(3, 0, { reset: true, cell: 1, targetY: 1.1 });
    ve();
    el.__debug = function () { return st; };
  });
})();
