/* ch03_momen_3d.js — Cột OA cao h, dây AB căng T. Vectơ r (tới A hoặc B), F và M_O = r × F. Mũi tên: F 0,45 m/kN, M 0,14 m/(kN·m). */
(function () {
  'use strict';
  var XANH = 0x3b82f6, TIM = 0x9166e0, LA = 0x2f9e5f, XAM = 0x8899aa, CAM = 0xe8703a, KF = 0.45, KM = 0.14;
  GeoWidget.register('ch03_momen_3d', function (ui, el) {
    var dau = { h: 6, bx: 2, by: 3, T: 7, r: 'A' }, st = Object.assign({}, dau), sl = {};
    function truot(k, label, a, b, buoc, dv) { sl[k] = ui.slider({ label: label, min: a, max: b, step: buoc, value: st[k], decimals: 1, unit: dv, onInput: function (v) { st[k] = v; ve(); } }); }
    truot('h', 'Chiều cao cột h', 2, 8, 0.1, 'm'); truot('bx', 'Neo B: x', -5, 5, 0.1, 'm'); truot('by', 'Neo B: y', -5, 5, 0.1, 'm'); truot('T', 'Lực căng dây', 0, 10, 0.1, 'kN');
    var sel = ui.select({ label: 'Vectơ r từ O tới', value: 'A', options: [['A', 'điểm A (đỉnh cột)'], ['B', 'điểm B (chân neo)']], onChange: function (v) { st.r = v; ve(); } });
    ui.button(ui.row(), '↺ Đặt lại', function () { st = Object.assign({}, dau); Object.keys(sl).forEach(function (k) { sl[k].set(st[k]); }); var s = el.querySelector('select'); if (s) s.value = 'A'; ve(); }, 'btn secondary');
    var out = ui.readout([['F', 'Lực dây (kN)'], ['M', 'M_O (kN·m)'], ['m', 'Độ lớn M_O'], ['d', 'Cánh tay đòn d']]);
    var S = GeoWidget.scene3d(ui, { aria: 'Cột, dây neo và vectơ mômen' }), P = CO.panel(ui);
    function tinh() { var A = [0, 0, st.h], B = [st.bx, st.by, 0], F = CO.along(st.T, A, B), r = st.r === 'A' ? A : B; return { A: A, B: B, F: F, r: r, M: CO.cross(r, F) }; }
    var lai = CO.group3(S, function (g) {
      var q = tinh(), O = [0, 0, 0];
      CO.axes3(S, 7, g); CO.rod3(S, O, q.A, XAM, g, 0.025); CO.rod3(S, q.A, q.B, XAM, g, 0.015);
      CO.dot3(S, q.A, CAM, g, 0.07, 'A'); CO.dot3(S, q.B, CAM, g, 0.07, 'B'); CO.dot3(S, O, CAM, g, 0.07);
      if (CO.len(q.r) > 0.1) { CO.arrow3(S, O, q.r, LA, g, { r: 0.05 }); g.add(S.label('r', CO.p3(CO.add(CO.mul(0.5, q.r), [0, -0.55, 0.15])), 0.2)); }
      if (st.T > 0) CO.arrow3(S, q.A, CO.add(q.A, CO.mul(KF, q.F)), XANH, g, { r: 0.05, label: 'F' });
      var mm = CO.mul(KM, q.M); if (CO.len(mm) > 0.2) CO.arrow3(S, O, mm, TIM, g, { r: 0.06, label: 'M', two: true });
    });
    function bo(v) { return '(' + v.map(function (x) { return CO.s(x, 2); }).join('; ') + ')'; }
    function ve() {
      var q = tinh(), m = CO.len(q.M);
      out('F', bo(q.F)); out('M', bo(q.M)); out('m', CO.s(m, 2) + ' kN·m'); out('d', st.T > 0 ? CO.s(m / st.T, 2) + ' m' : '—');
      P('$$\\vec M_O = \\vec r_{O' + st.r + '}\\times\\vec F = ' + CO.det(q.r, q.F, 2) + '$$$$= ' + CO.vec(q.M, 2) + '\\ \\text{(kN}\\cdot\\text{m)}$$');
      lai();
    }
    if (S) S.setView(8, 0, { reset: true, cell: 2, targetY: 2.5 });
    ve();
    el.__debug = function () { return st; };
  });
})();
