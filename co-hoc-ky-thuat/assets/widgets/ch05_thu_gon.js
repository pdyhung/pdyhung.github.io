/* ch05_thu_gon.js — Dầm công xôn: tải đều (0..a), tải tam giác (a..b), lực P và ngẫu lực M → hệ tương đương tại ngàm O. */
(function () {
  'use strict';
  var r1 = function (x) { return Math.round(x * 10) / 10; }, r2 = function (x) { return Math.round(x * 100) / 100; };
  var put = function (i, v) { if (document.activeElement !== i) { i.value = v; i.classList.remove('invalid'); } };
  var kep = function (x, a, b) { return Math.max(a, Math.min(b, x)); };
  var L = 6;
  GeoWidget.register('ch05_thu_gon', function (ui, el) {
    var dau = function () { return { q1: 4, a: 3, q2: 4, b: 5, P: 0, xP: 4, M: 0, eq: true }; }, st = dau(), B, I = {};
    var tinh = function () {
      var R1 = st.q1 * st.a, x1 = st.a / 2, R2 = st.q2 * (st.b - st.a) / 2, x2 = st.a + (st.b - st.a) / 3;
      var F = R1 + R2 + st.P, M = -(R1 * x1 + R2 * x2 + st.P * st.xP) + st.M;
      return { R1: R1, x1: x1, R2: R2, x2: x2, F: F, M: M, d: F > 1e-9 ? -M / F : NaN };
    };
    var sua = function () { st.a = kep(st.a, 0, L); st.b = kep(st.b, st.a, L); st.xP = kep(st.xP, 0, L); };
    var g = ui.group('Tải phân bố'), g2 = ui.group('Lực và ngẫu lực');
    [['q1', 'Tải đều q₁ (kN/m)', 0, 10, 0.5, g], ['a', 'đến x = a (m)', 0, L, 0.5, g], ['q2', 'Tam giác, đỉnh q₂ (kN/m)', 0, 10, 0.5, g], ['b', 'giảm về 0 tại x = b (m)', 0, L, 0.5, g],
      ['P', 'Lực P xuống (kN)', 0, 20, 0.5, g2], ['xP', 'P đặt tại x (m)', 0, L, 0.1, g2], ['M', 'Ngẫu lực M (kN·m, + ngược kim)', -60, 60, 1, g2]].forEach(function (c) {
      I[c[0]] = ui.number({ label: c[1], value: st[c[0]], min: c[2], max: c[3], step: c[4], onChange: function (v) { st[c[0]] = kep(v, c[2], c[3]); sua(); lai(); } }, c[5]);
    });
    ui.checkbox('Hiện hệ tương đương tại O', true, function (v) { st.eq = v; lai(); });
    var row = ui.row();
    ui.button(row, 'Chọn M để M_O = 0', function () { var t = tinh(); st.M = kep(r2(st.M - t.M), -60, 60); lai(); }, 'btn');
    ui.button(row, '↺ Đặt lại', function () { st = dau(); B && B.resetView(); lai(); }, 'btn secondary');
    var out = ui.readout([['F', 'Hợp lực F_R (xuống)'], ['M', 'Mômen M_O'], ['d', 'Một lực duy nhất tại x = d']]);
    B = GeoWidget.board2d(ui, { bbox: [-1.9, 4.6, 7.1, -3.8], aria: 'Dầm công xôn chịu tải hỗn hợp' });
    var P = CO.panel(ui), K = 0.15;
    var chieu = function (m) { return Math.abs(m) < 1e-6 ? '' : m > 0 ? ' (ngược chiều kim đồng hồ)' : ' (cùng chiều kim đồng hồ)'; };
    function so() {
      var t = tinh();
      ['q1', 'a', 'q2', 'b', 'P', 'xP', 'M'].forEach(function (k) { put(I[k], r2(st[k])); });
      out('F', CO.s(t.F) + ' kN'); out('M', CO.s(t.M) + ' kN·m' + chieu(t.M));
      out('d', isNaN(t.d) ? (Math.abs(t.M) < 1e-6 ? 'hệ rỗng' : 'không có: chỉ là ngẫu lực') : CO.s(t.d) + ' m' + (t.d < 0 || t.d > L ? ' (ngoài dầm)' : ''));
      P('$$F_R = ' + CO.n(t.R1) + ' + ' + CO.n(t.R2) + ' + ' + CO.n(st.P) + ' = ' + CO.n(t.F) + '\\text{ kN}$$$$M_O = -' + CO.n(t.R1) + '\\cdot ' + CO.n(t.x1) + ' - ' + CO.n(t.R2) + '\\cdot ' + CO.n(t.x2) + '$$$$- ' + CO.n(st.P) + '\\cdot ' + CO.n(st.xP) + ' + ' + CO.p(st.M) + ' = ' + CO.n(t.M) + '\\text{ kN}\\cdot\\text{m}$$');
    }
    function lai() { if (B) B.build(draw); so(); }
    function draw(board, C) {
      CO.draw(board, CO.shape.bar([0, 0], [L, 0], 0.22), { color: C.text, fill: C.muted, opacity: 0.3 });
      CO.draw(board, CO.shape.fixed([0, 0], 0.7), { color: C.muted, width: 1.6 });
      CO.draw(board, function () { var l = []; if (st.q1 > 0 && st.a > 0) l = l.concat(CO.shape.dist(0, st.a, 0.11, [st.q1, st.q1], K, Math.max(2, Math.round(st.a * 2)))); if (st.q2 > 0 && st.b > st.a) l = l.concat(CO.shape.dist(st.a, st.b, 0.11, [st.q2, 0], K, Math.max(2, Math.round((st.b - st.a) * 2)))); return l; }, { color: C.blue, width: 1.8 });
      CO.force(board, function () { return [st.xP, 0.11]; }, function () { return [0, -st.P]; }, C.blue, { into: true, scale: 0.12, width: 4 });
      CO.text(board, function () { return [st.xP + 0.1, 0.35 + 0.12 * st.P]; }, function () { return st.P > 0 ? 'P = ' + CO.s(st.P) + ' kN' : ''; }, C.blue, { anchorX: 'left' });
      CO.draw(board, function () { return Math.abs(st.M) < 1e-6 ? [] : CO.shape.moment([L, 0], 0.55, st.M, 100, 330); }, { color: C.purple, width: 3 });
      CO.text(board, [L + 0.1, -0.95], function () { return Math.abs(st.M) < 1e-6 ? '' : 'M'; }, C.purple, { fontSize: 16 });
      CO.text(board, [0.25, -0.38], 'O', C.text, { fontSize: 15 });
      var h = board.create('point', [st.xP, -0.11], { name: '', size: 6, color: C.blue, fillOpacity: 0.6, withLabel: false });
      h.on('drag', function () { st.xP = kep(r1(h.X()), 0, L); h.setPosition(JXG.COORDS_BY_USER, [st.xP, -0.11]); board.update(); so(); });
      if (st.eq) {
        var cao = function () { var t = tinh(); return t.F > 1e-9 ? [0, -Math.min(2.6, 0.9 + t.F / 20)] : [0, 0]; };
        CO.force(board, [-0.02, 0.11], cao, C.green, { into: true, width: 5 });
        CO.text(board, function () { return [-0.3, 0.45 - cao()[1]]; }, function () { return tinh().F > 1e-9 ? 'F_R = ' + CO.s(tinh().F) + ' kN' : ''; }, C.green, { anchorX: 'left', fontSize: 15 });
        CO.draw(board, function () { var m = tinh().M; return Math.abs(m) < 1e-6 ? [] : CO.shape.moment([0, 0], 1.05, m, 200, 340); }, { color: C.purple, width: 3 });
        CO.text(board, [0.6, -1.45], function () { var m = tinh().M; return Math.abs(m) < 1e-6 ? 'M_O = 0' : 'M_O = ' + CO.s(Math.abs(m)) + ' kN·m'; }, C.purple, { anchorX: 'left', fontSize: 15 });
      }
      CO.draw(board, function () { var d = tinh().d; return d > 0.05 && d <= L ? CO.shape.dim([0, -1.85], [d, -1.85], 0.001, 0.2) : []; }, { color: C.muted, width: 1.4 });
      CO.text(board, function () { var d = tinh().d; return [d > 0 && d <= L ? d / 2 : 1, -2.15]; }, function () { var d = tinh().d; return d > 0.05 && d <= L ? 'd = ' + CO.s(d) + ' m' : ''; }, C.muted);
    }
    lai();
    el.__debug = function () { return st; };
  });
})();
