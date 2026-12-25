/* ch05_day_xich.js — so dây xích với parabol cùng nhịp L, cùng độ võng. Hình vẽ chuẩn hóa theo nhịp. N, m. */
(function () {
  'use strict';
  var kep = function (x, a, b) { return Math.max(a, Math.min(b, x)); };

  function catC(L, f) { var a = L / 200, b = L * 2000, i, m; for (i = 0; i < 200; i++) { m = (a + b) / 2; if (m * (Math.cosh(L / 2 / m) - 1) > f) a = m; else b = m; } return (a + b) / 2; }
  GeoWidget.register('ch05_day_xich', function (ui, el) {
    var dau = { L: 4, m: 0.3, w: 20 }, st = Object.assign({}, dau), sl = {}, B, P;
    function truot(k, label, a, b, buoc, dv, dec) { sl[k] = ui.slider({ label: label, min: a, max: b, step: buoc, value: st[k], decimals: dec, unit: dv, onInput: function (v) { st[k] = v; ve(); } }); }
    truot('L', 'Nhịp L', 2, 100, 1, 'm', 0); truot('m', 'Tỉ số độ võng f/L', 0.02, 0.5, 0.01, '', 2); truot('w', 'Trọng lượng mỗi mét dây w₀', 1, 50, 1, 'N/m', 0);
    ui.button(ui.row(), '↺ Đặt lại', function () { st = Object.assign({}, dau); Object.keys(sl).forEach(function (k) { sl[k].set(st[k]); }); B && B.resetView(); ve(); }, 'btn secondary');
    var out = ui.readout([['f', 'Độ võng f'], ['H', 'H: dây xích / parabol'], ['T', 'T lớn nhất: xích / parabol'], ['S', 'Dài: xích / parabol'], ['d', 'Lệch đứng lớn nhất']]);
    B = GeoWidget.board2d(ui, { bbox: [-6.2, 2.5, 6.2, -8.8], aria: 'Dây xích và parabol' }); P = CO.panel(ui);
    function R() {
      var L = st.L, f = st.m * L, c = catC(L, f), S = 2 * c * Math.sinh(L / 2 / c), wn = st.w * S / L, H = wn * L * L / (8 * f), u = 4 * f / L, Sp = L / (2 * u) * (u * Math.sqrt(1 + u * u) + Math.asinh(u)), d = 0, i;
      for (i = 0; i <= 100; i++) { var x = -L / 2 + L * i / 100; d = Math.max(d, Math.abs(c * (Math.cosh(x / c) - 1) - f * 4 * x * x / (L * L))); }
      return { L: L, f: f, c: c, S: S, Hc: st.w * c, Hp: H, Tc: st.w * (c + f), Tp: Math.hypot(H, wn * L / 2), Sp: Sp, d: d };
    }
    var duong = function (loai) { var r = R(), k = 10 / r.L, a = [], i; for (i = 0; i <= 60; i++) { var x = -r.L / 2 + r.L * i / 60, y = loai ? 4 * r.f * x * x / (r.L * r.L) - r.f : r.c * (Math.cosh(x / r.c) - 1) - r.f; a.push([x * k, y * k]); } return [a]; };
    function ve() {
      var r = R(), dv = function (v) { return Math.abs(v) >= 1000 ? CO.s(v / 1000, 2) + ' kN' : CO.s(v, 1) + ' N'; };
      out('f', CO.s(r.f) + ' m'); out('H', dv(r.Hc) + ' / ' + dv(r.Hp)); out('T', dv(r.Tc) + ' / ' + dv(r.Tp)); out('S', CO.s(r.S, 3) + ' / ' + CO.s(r.Sp, 3) + ' m'); out('d', r.d < 0.1 ? CO.s(r.d * 1000, 1) + ' mm' : CO.s(r.d, 3) + ' m');
      P('$$c = ' + CO.n(r.c, 3) + '\\text{ m},\\quad H = w_0 c,\\quad T_{max} = w_0(c+f)$$Sai khác H giữa hai mô hình: <b>' + CO.s(Math.abs(r.Hp - r.Hc) / r.Hc * 100, 2) + '%</b>');
      B && B.board.update();
    }
    function draw(board, C) {
      CO.draw(board, CO.shape.fixed([-5, 0], 0.4, 0).concat(CO.shape.fixed([5, 0], 0.4, 180)), { color: C.muted });
      CO.draw(board, [[[-5, 0], [5, 0]]], { color: C.muted, width: 1, dash: 2 });
      CO.draw(board, function () { return duong(0); }, { color: C.green, width: 4 });
      CO.draw(board, function () { return duong(1); }, { color: C.orange, width: 2.5, dash: 2 });
      CO.text(board, [-2.6, 1], 'dây xích (liền)', C.green); CO.text(board, [2.6, 1], 'parabol (đứt)', C.orange);
      CO.text(board, [0, -5.8], function () { return 'L = ' + CO.s(st.L, 0) + ' m, f = ' + CO.s(st.m * st.L) + ' m'; }, C.text);
    }
    B.build(draw); ve();
    el.__debug = function () { return Object.assign(R(), st); };
  });
})();
