/* ch05_tai_duong.js — Tải đường: đổi cường độ hai đầu (kéo chấm xanh hoặc gõ số), xem hợp lực, vị trí x̄ và phép cộng từng dải. */
(function () {
  'use strict';
  var r1 = function (x) { return Math.round(x * 10) / 10; }, r2 = function (x) { return Math.round(x * 100) / 100; };
  var put = function (i, v) { if (document.activeElement !== i) { i.value = v; i.classList.remove('invalid'); } };
  var kep = function (x, a, b) { return Math.max(a, Math.min(b, x)); };
  GeoWidget.register('ch05_tai_duong', function (ui, el) {
    var dau = function () { return { kieu: 'thang', q1: 0, q2: 9, L: 3, n: 8 }; }, st = dau(), B, I = {};
    var q = function (x) { var t = x / st.L; return st.q1 + (st.q2 - st.q1) * (st.kieu === 'thang' ? t : t * t); };
    var tinh = function () {
      var L = st.L, a = st.q1, d = st.q2 - st.q1, R, M;
      if (st.kieu === 'thang') { R = (a + d / 2) * L; M = (a / 2 + d / 3) * L * L; } else { R = (a + d / 3) * L; M = (a / 2 + d / 4) * L * L; }
      var S = 0, SM = 0, dx = L / st.n; for (var i = 0; i < st.n; i++) { var x = (i + 0.5) * dx, f = q(x) * dx; S += f; SM += x * f; }
      return { R: R, x: R > 1e-9 ? M / R : 0, M: M, S: S, Sx: S > 1e-9 ? SM / S : 0 };
    };
    I.kieu = ui.select({ label: 'Dạng tải', value: st.kieu, options: [['thang', 'Đường thẳng (đều, tam giác, hình thang)'], ['parabol', 'Parabol (đỉnh ở đầu trái)']], onChange: function (v) { st.kieu = v; lai(); } });
    var g = ui.group('Số liệu');
    [['q1', 'q₁ đầu A (kN/m)', 0, 12, 0.5], ['q2', 'q₂ đầu phải (kN/m)', 0, 12, 0.5], ['L', 'Chiều dài L (m)', 1, 10, 0.5]].forEach(function (c) {
      I[c[0]] = ui.number({ label: c[1], value: st[c[0]], min: c[2], max: c[3], step: c[4], onChange: function (v) { st[c[0]] = kep(v, c[2], c[3]); lai(); } }, g);
    });
    var sl = ui.slider({ label: 'Số dải', min: 2, max: 40, step: 1, value: st.n, decimals: 0, onInput: function (v) { st.n = Math.round(v); lai(); } });
    ui.button(ui.row(), '↺ Đặt lại', function () { st = dau(); I.kieu.value = st.kieu; sl.set(st.n); B && B.resetView(); lai(); }, 'btn secondary');
    var out = ui.readout([['R', 'Hợp lực F_R'], ['x', 'Vị trí x̄ từ A'], ['M', 'Mômen quanh A'], ['S', 'Cộng các dải: F'], ['Sx', 'Cộng các dải: x̄']]);
    B = GeoWidget.board2d(ui, { bbox: [-1.6, 11.4, 11.8, -4.6], aria: 'Tải phân bố và hợp lực' });
    var P = CO.panel(ui), K = 0.55, X = function (x) { return 10 * x / st.L; };
    function so() {
      var t = tinh();
      put(I.q1, r1(st.q1)); put(I.q2, r1(st.q2)); put(I.L, st.L);
      out('R', CO.s(t.R) + ' kN'); out('x', t.R > 1e-9 ? CO.s(t.x) + ' m' : '—'); out('M', CO.s(t.M) + ' kN·m'); out('S', CO.s(t.S) + ' kN'); out('Sx', t.S > 1e-9 ? CO.s(t.Sx) + ' m' : '—');
      P('$$F_R = \\int_0^{' + CO.n(st.L) + '} q\\,dx = ' + CO.n(t.R) + '\\text{ kN}$$' + (t.R > 1e-9 ? '$$\\bar x = \\dfrac{\\int x\\,q\\,dx}{F_R} = \\dfrac{' + CO.n(t.M) + '}{' + CO.n(t.R) + '} = ' + CO.n(t.x) + '\\text{ m}$$' : ''));
    }
    function lai() { if (B) B.build(draw); so(); }
    function draw(board, C) {
      CO.draw(board, CO.shape.bar([0, -0.18], [10, -0.18], 0.36), { color: C.text, fill: C.muted, opacity: 0.3 });
      CO.draw(board, function () { var L = [], dx = st.L / st.n; for (var i = 0; i < st.n; i++) { var h = K * q((i + 0.5) * dx); L.push([[X(i * dx), 0], [X(i * dx), h], [X((i + 1) * dx), h], [X((i + 1) * dx), 0]]); } return L; }, { color: C.orange, width: 1 });
      CO.draw(board, function () { var p = []; for (var i = 0; i <= 40; i++) p.push([i / 4, K * q(st.L * i / 40)]); var L = [p]; [0, 2.5, 5, 7.5, 10].forEach(function (x) { var h = K * q(x * st.L / 10); if (h > 0.5) { L.push([[x, h], [x, 0]]); L.push(CO.shape.head([x, 0], [0, -1], 0.32)[0]); } }); return L; }, { color: C.blue, width: 2.2 });
      var R = function () { var t = tinh(); return t.R > 1e-9 ? [0, -7.6] : [0, 0]; };
      CO.force(board, function () { return [X(tinh().x), 0]; }, R, C.green, { into: true, width: 5 });
      CO.text(board, function () { return [kep(X(tinh().x), 1.4, 8.6), 8.4]; }, function () { return tinh().R > 1e-9 ? 'F_R = ' + CO.s(tinh().R) + ' kN' : ''; }, C.green, { fontSize: 15 });
      CO.draw(board, function () { var x = X(tinh().x); return tinh().R > 1e-9 && x > 0.6 ? CO.shape.dim([0, -1.3], [x, -1.3], 0.001, 0.3) : []; }, { color: C.muted, width: 1.4 });
      CO.text(board, function () { return [X(tinh().x) / 2, -2]; }, function () { return tinh().R > 1e-9 ? 'x̄ = ' + CO.s(tinh().x) + ' m' : ''; }, C.muted);
      CO.text(board, [-0.6, -0.2], 'A', C.text, { fontSize: 15 });
      [['q1', 0], ['q2', 10]].forEach(function (c) {
        var p = board.create('point', [c[1], K * st[c[0]]], { name: '', size: 7, color: C.blue, fillOpacity: 0.5, withLabel: false });
        p.on('drag', function () { st[c[0]] = kep(Math.round(p.Y() / K * 2) / 2, 0, 12); p.setPosition(JXG.COORDS_BY_USER, [c[1], K * st[c[0]]]); board.update(); so(); });
      });
    }
    lai();
    el.__debug = function () { return st; };
  });
})();
