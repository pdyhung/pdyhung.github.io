/* ch08_cua.js — Cổng 2 × 1,5 m, bản lề đơn A(0;0;0) trục z, cáp B(0;2;1,5) → C(xC;0;zC), lực đẩy P theo +x tại D(0;yD;0,5), trọng lượng W. Hình phóng 1,6 lần. */
(function () {
  'use strict';
  var XANH = 0x3b82f6, CAM = 0xe8703a, TIM = 0x9166e0, DO = 0xe04545, XAM = 0x8899aa, VANG = 0xc99a1b, KS = 1.6, bo = function (v) { return '(' + v.map(function (x) { return CO.s(x, 0); }).join('; ') + ')'; };
  GeoWidget.register('ch08_cua', function (ui, el) {
    var dau = { W: 400, P: 200, y: 1, xC: -1, zC: 3.5 }, st = Object.assign({}, dau), sl = {}, B = [0, 2, 1.5];
    function truot(k, label, a, b, buoc, dv, dec) { sl[k] = ui.slider({ label: label, min: a, max: b, step: buoc, value: st[k], decimals: dec, unit: dv, onInput: function (v) { st[k] = v; ve(); } }); }
    truot('W', 'Trọng lượng cổng W', 0, 800, 10, 'N', 0); truot('P', 'Lực đẩy P (theo +x)', -200, 300, 10, 'N', 0); truot('y', 'Vị trí đẩy: y_D', 0, 2, 0.05, 'm', 2);
    truot('xC', 'Neo C: x', -2, 0, 0.05, 'm', 2); truot('zC', 'Neo C: z', 0, 4, 0.05, 'm', 2);
    ui.button(ui.row(), '↺ Đặt lại', function () { st = Object.assign({}, dau); Object.keys(sl).forEach(function (k) { sl[k].set(st[k]); }); ve(); }, 'btn secondary');
    var out = ui.readout([['T', 'Lực căng cáp T'], ['A', 'Phản lực A (N)'], ['M', 'M_Ax; M_Ay (N·m)'], ['k', 'Kết luận']]);
    var S = GeoWidget.scene3d(ui, { aria: 'Cổng một bản lề và cáp giữ' }), P = CO.panel(ui);
    function tinh() {
      var C = [st.xC, 0, st.zC], e = CO.unit(CO.sub(C, B)), D = [0, st.y, 0.5], m = st.y * st.P, tay = -2 * e[0], T = Math.abs(m) < 1e-9 ? 0 : tay < 1e-6 ? NaN : m / tay, ok = T >= -1e-9, V = CO.mul(ok ? T : 0, e), Fp = [st.P, 0, 0], Fw = [0, 0, -st.W];
      return { C: C, e: e, D: D, T: T, ok: ok, tay: tay, V: V, A: CO.mul(-1, CO.add(V, Fp, Fw)), M: CO.mul(-1, CO.add(CO.cross(D, Fp), CO.cross([0, 1, 0.75], Fw), CO.cross(B, V))) };
    }
    var k = function (p) { return CO.mul(KS, p); }, cat = function (v, s, m) { var l = CO.len(v) * s; return l < 0.12 ? null : CO.mul(Math.min(l, m) / CO.len(v), v); };
    var lai = CO.group3(S, function (g) {
      var q = tinh(), O = [0, 0, 0], v;
      CO.axes3(S, 4, g); CO.plate3(S, [O, k([0, 2, 0]), k(B), k([0, 0, 1.5])], VANG, g, 0.25); CO.rod3(S, [0, 0, -0.2], k([0, 0, 1.7]), XAM, g, 0.07);
      CO.rod3(S, k([st.xC, 0, 0]), k([st.xC, 0, Math.max(0.1, st.zC)]), XAM, g, 0.03, 0.5); CO.rod3(S, k(B), k(q.C), q.ok ? XAM : DO, g, 0.018);
      CO.dot3(S, k(B), XAM, g, 0.07, 'B'); CO.dot3(S, k(q.C), XAM, g, 0.07, 'C'); CO.dot3(S, O, CAM, g, 0.09); g.add(S.label('A', CO.p3([0.1, -0.3, 0.2]), 0.18));
      if ((v = cat([st.P, 0, 0], 0.006, 2))) CO.arrow3(S, k(q.D), CO.add(k(q.D), v), XANH, g, { r: 0.045, label: 'P' });
      if ((v = cat([0, 0, -st.W], 0.0028, 1.5))) CO.arrow3(S, k([0, 1, 0.75]), CO.add(k([0, 1, 0.75]), v), XANH, g, { r: 0.045, label: 'W' });
      if (!q.ok) return;
      if ((v = cat(q.V, 0.005, 2.6))) CO.arrow3(S, k(B), CO.add(k(B), v), CAM, g, { r: 0.045, label: 'T' });
      if ((v = cat(q.A, 0.005, 2))) CO.arrow3(S, O, v, CAM, g, { r: 0.05, label: 'A' });
      if ((v = cat(q.M, 0.005, 2))) CO.arrow3(S, O, v, TIM, g, { r: 0.05, label: 'M_A', two: true });
    });
    function ve() {
      var q = tinh(), kt = isNaN(q.T);
      out('T', kt ? 'không giữ được' : CO.s(q.T, 0) + ' N'); out('A', q.ok ? bo(q.A) : '—'); out('M', q.ok ? CO.s(q.M[0], 0) + '; ' + CO.s(q.M[1], 0) : '—');
      out('k', kt ? '✘ Cáp cắt trục bản lề, cổng quay' : q.ok ? (q.T < 1e-9 ? '✔ Cân bằng, cáp không cần căng' : '✔ Cân bằng') : '✘ Cáp chùng, cổng quay');
      P('$$\\sum M_z = -y_D P - 2T_x = 0$$$$T_x = ' + CO.n(q.e[0], 3) + '\\,T$$$$' + CO.n(q.tay, 3) + '\\,T = ' + CO.n(st.y) + '\\cdot ' + CO.p(st.P) + (kt ? '\\ \\Rightarrow\\ \\text{vô nghiệm}' : '\\ \\Rightarrow\\ T = ' + CO.n(q.T, 1) + '\\ \\text{N}') + '$$');
      lai();
    }
    if (S) S.setView(3.9, 0, { reset: true, cell: 1, targetY: 2.2 });
    ve();
    el.__debug = function () { return st; };
  });
})();
