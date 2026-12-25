/* ch03_tich_co_huong.js — A nằm dọc trục x, B nằm trong mặt xy hợp với A góc θ (0..360°). Vẽ hình bình hành và C = A × B (mũi tên thu nhỏ 0,35). */
(function () {
  'use strict';
  var XANH = 0x3b82f6, TIM = 0x9166e0, LA = 0x2f9e5f, D = Math.PI / 180, KC = 0.35;
  GeoWidget.register('ch03_tich_co_huong', function (ui, el) {
    var dau = { a: 3, b: 4, t: 30, doi: false }, st = Object.assign({}, dau), sl = {};
    function truot(k, label, a, b, buoc, dv, dec) { sl[k] = ui.slider({ label: label, min: a, max: b, step: buoc, value: st[k], decimals: dec, unit: dv, onInput: function (v) { st[k] = v; ve(); } }); }
    truot('a', 'Độ dài A', 0.5, 4, 0.1, '', 1); truot('b', 'Độ dài B', 0.5, 4, 0.1, '', 1); truot('t', 'Góc θ từ A đến B', 0, 360, 1, '°', 0);
    var cb = ui.checkbox('Đổi thứ tự: B × A', false, function (v) { st.doi = v; ve(); });
    ui.button(ui.row(), '↺ Đặt lại', function () { st = Object.assign({}, dau); Object.keys(sl).forEach(function (k) { sl[k].set(st[k]); }); cb.checked = false; ve(); }, 'btn secondary');
    var out = ui.readout([['l', 'Độ lớn AB·|sin θ|'], ['z', 'Thành phần z'], ['h', 'Chiều']]);
    var S = GeoWidget.scene3d(ui, { aria: 'Hai vectơ và tích có hướng' }), P = CO.panel(ui);
    function tinh() { var A = [st.a, 0, 0], B = [st.b * Math.cos(st.t * D), st.b * Math.sin(st.t * D), 0], C = CO.cross(st.doi ? B : A, st.doi ? A : B); return { A: A, B: B, C: C }; }
    var lai = CO.group3(S, function (g) {
      var q = tinh(), O = [0, 0, 0], s = CO.add(q.A, q.B);
      CO.axes3(S, 4.6, g);
      if (Math.abs(q.C[2]) > 0.05) CO.plate3(S, [O, q.A, s, q.B], TIM, g, 0.2);
      CO.arrow3(S, O, q.A, XANH, g, { r: 0.04, label: 'A' }); CO.arrow3(S, O, q.B, LA, g, { r: 0.04, label: 'B' });
      if (Math.abs(q.C[2]) > 0.05) CO.arrow3(S, O, CO.mul(KC, q.C), TIM, g, { r: 0.045, label: st.doi ? 'B × A' : 'A × B' });
    });
    function ve() {
      var q = tinh(), z = Math.abs(q.C[2]) < 0.005 ? 0 : q.C[2];
      out('l', CO.s(Math.abs(z), 2)); out('z', CO.s(z, 2)); out('h', !z ? 'vectơ không' : z > 0 ? 'hướng lên (+z)' : 'hướng xuống (−z)');
      P('$$' + (st.doi ? '\\vec B\\times\\vec A' : '\\vec A\\times\\vec B') + ' = ' + CO.det(st.doi ? q.B : q.A, st.doi ? q.A : q.B, 2) + '$$$$= ' + CO.vec(q.C, 2) + '$$');
      lai();
    }
    if (S) S.setView(6, -2.2, { reset: true, cell: 1, targetY: 0.6 });
    ve();
    el.__debug = function () { return st; };
  });
})();
