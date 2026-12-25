/* ch03_truc.js — Nắp hầm 0,9 × 1,2 m, bản lề dọc trục x; xích từ góc A tới điểm neo B(bx, 0, bz). M_x so với mômen trọng lượng (nắp 15 kg). */
(function () {
  'use strict';
  var XANH = 0x3b82f6, TIM = 0x9166e0, CAM = 0xe8703a, XAM = 0x8899aa, W = 15 * 9.81, KF = 0.008, KS = 2;
  GeoWidget.register('ch03_truc', function (ui, el) {
    var dau = { bx: 0.3, bz: 1.2, T: 90 }, st = Object.assign({}, dau), sl = {};
    function truot(k, label, a, b, buoc, dv, dec) { sl[k] = ui.slider({ label: label, min: a, max: b, step: buoc, value: st[k], decimals: dec, unit: dv, onInput: function (v) { st[k] = v; ve(); } }); }
    truot('bx', 'Neo B: x', -0.3, 1.2, 0.05, 'm', 2); truot('bz', 'Neo B: z', 0.2, 1.8, 0.05, 'm', 2); truot('T', 'Lực căng xích', 0, 200, 1, 'N', 0);
    ui.button(ui.row(), '↺ Đặt lại', function () { st = Object.assign({}, dau); Object.keys(sl).forEach(function (k) { sl[k].set(st[k]); }); ve(); }, 'btn secondary');
    var out = ui.readout([['F', 'Lực xích (N)'], ['M', 'M_O (N·m)'], ['x', 'M_x quanh bản lề'], ['w', 'Mômen trọng lượng'], ['k', 'Kết luận']]);
    var S = GeoWidget.scene3d(ui, { aria: 'Nắp hầm, xích kéo và trục bản lề' }), P = CO.panel(ui);
    var A = [0.9, 1.2, 0];
    function tinh() { var B = [st.bx, 0, st.bz], F = CO.along(st.T, A, B); return { B: B, F: F, M: CO.cross(A, F) }; }
    var k = function (p) { return CO.mul(KS, p); };
    var lai = CO.group3(S, function (g) {
      var q = tinh(), O = [0, 0, 0];
      CO.axes3(S, 3.6, g);
      CO.plate3(S, [O, k([0.9, 0, 0]), k(A), k([0, 1.2, 0])], XAM, g, 0.4);
      CO.rod3(S, O, k([0.9, 0, 0]), CAM, g, 0.05);
      CO.rod3(S, k(A), k(q.B), XAM, g, 0.012); CO.dot3(S, k(q.B), CAM, g, 0.05, 'B'); CO.dot3(S, k(A), CAM, g, 0.05, 'A');
      if (st.T > 0) CO.arrow3(S, k(A), CO.add(k(A), CO.mul(KF * KS, q.F)), XANH, g, { r: 0.035, label: 'F' });
      var G = k([0.45, 0.6, 0]); CO.arrow3(S, G, CO.add(G, [0, 0, -0.9]), XANH, g, { r: 0.035, label: 'W' });
      if (Math.abs(q.M[0]) > 3) CO.arrow3(S, O, [q.M[0] * 0.025, 0, 0], TIM, g, { r: 0.06, label: 'Mx', two: true });
    });
    function bo(v) { return '(' + v.map(function (x) { return CO.s(x, 1); }).join('; ') + ')'; }
    function ve() {
      var q = tinh(), Mw = -0.6 * W, mx = q.M[0];
      out('F', bo(q.F)); out('M', bo(q.M)); out('x', CO.s(mx, 1) + ' N·m'); out('w', CO.s(Mw, 1) + ' N·m'); out('k', mx + Mw > 0 ? 'xích thắng: nắp mở' : 'chưa đủ: nắp nằm yên');
      P('$$M_x = \\vec i\\cdot(\\vec r_{OA}\\times\\vec F) = y F_z - z F_y = 1{,}2\\cdot ' + CO.p(q.F[2], 1) + ' = ' + CO.n(mx, 1) + '\\ \\text{N}\\cdot\\text{m}$$');
      lai();
    }
    if (S) S.setView(3.4, 0, { reset: true, cell: 1, targetY: 0.8 });
    ve();
    el.__debug = function () { return st; };
  });
})();
