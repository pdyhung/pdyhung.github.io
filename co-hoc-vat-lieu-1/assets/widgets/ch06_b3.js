/* ch06_b3.js — Phân tố biến dạng phẳng: kéo góc, nhập εx, εy, γxy; hình phóng đại. */
(function () {
  'use strict';
  GeoWidget.register('ch06_b3', function (ui, el) {
    var dau = { x: 600, y: -300, g: 400, dx: 200, dy: 100 }, st = Object.assign({}, dau), B, tay = [], W = window.CH06, k = 250, o = {};
    var f = GeoWidget.fmt, A = 2.4, Bh = 1.6;                    // nửa cạnh hình vẽ
    var gs = ui.group('Biến dạng (×10⁻⁶)'), gk = ui.group('Kích thước phân tố (mm)');
    var so = function (key, label, min, max, g) { o[key] = ui.number({ label: label, value: st[key], min: min, max: max, step: 10, onChange: function (v) { st[key] = v; ve(); } }, g); };
    so('x', 'εx', -1000, 1000, gs); so('y', 'εy', -1000, 1000, gs); so('g', 'γxy', -1000, 1000, gs);
    so('dx', 'dx', 10, 1000, gk); so('dy', 'dy', 10, 1000, gk);
    ui.button(ui.row(), '↺ Đặt lại', function () { st = Object.assign({}, dau); dong(); if (B) B.resetView(); ve(); }, 'btn secondary');
    function dong() { Object.keys(o).forEach(function (key) { o[key].value = st[key]; }); }
    var out = ui.readout([['Lx', 'Cạnh dx mới'], ['Ly', 'Cạnh dy mới'], ['goc', 'Góc vuông còn lại'], ['S', 'ΔA/A']]);
    B = GeoWidget.board2d(ui, { bbox: CO.khung(ui, [-5.2, 3.4, 4.6, -3.4], 0.78), ratio: 0.78, aria: 'Phân tố trước và sau biến dạng', hint: 'Kéo chấm xanh (εx, εy) và chấm cam (γ)' });
    /* góc (u,v) = (±1, ±1) sau biến dạng, gốc ở tâm */
    var P = function (u, v) { var X = u * A, Y = v * Bh, e = k * 1e-6; return [X + e * (st.x * X + st.g / 2 * Y), Y + e * (st.g / 2 * X + st.y * Y)]; };
    function ve() {
      out('Lx', f(st.dx * (1 + st.x * 1e-6), 4) + ' mm');
      out('Ly', f(st.dy * (1 + st.y * 1e-6), 4) + ' mm');
      out('goc', f(90 - st.g * 1e-6 * 180 / Math.PI, 4) + '°');
      out('S', f(st.x + st.y, 0) + ' ×10⁻⁶');
      if (B && B.board) { tay.forEach(function (t) { t.dong(); }); B.board.update(); }
    }
    var lam = function (v) { return Math.round(W.kep(v, -1000, 1000) / 10) * 10; };
    B.build(function (board, C) {
      CO.draw(board, [[[-A, -Bh], [A, -Bh], [A, Bh], [-A, Bh], [-A, -Bh]]], { color: C.muted, width: 1.6, dash: 2 });
      CO.draw(board, function () { return [[P(-1, -1), P(1, -1), P(1, 1), P(-1, 1), P(-1, -1)]]; }, { color: C.blue, fill: C.blue, opacity: 0.14, width: 2.5 });
      CO.text(board, function () { return [0, P(0, -1)[1] - 0.35]; }, 'dx(1 + εx)', C.blue, { fontSize: 14 });
      CO.text(board, function () { return [P(-1, 0)[0] - 1.05, 0]; }, 'dy(1 + εy)', C.blue, { fontSize: 14 });
      CO.text(board, function () { var p = P(-1, -1); return [p[0] + 0.55, p[1] + 0.4]; }, '90° − γ', C.orange, { fontSize: 14 });
      CO.text(board, [0, 3.05], 'biến dạng phóng đại ' + k + ' lần', C.muted, { fontSize: 13 });
      tay = [
        W.keo(board, C.blue, function () { return P(1, 0); }, function (x) { st.x = lam((x / A - 1) / (k * 1e-6)); o.x.value = st.x; ve(); }),
        W.keo(board, C.blue, function () { return P(0, 1); }, function (x, y) { st.y = lam((y / Bh - 1) / (k * 1e-6)); o.y.value = st.y; ve(); }),
        W.keo(board, C.orange, function () { return P(1, 1); }, function (x, y) { var e = k * 1e-6; st.g = lam(((x - A - e * st.x * A) / Bh + (y - Bh - e * st.y * Bh) / A) / e); o.g.value = st.g; ve(); })
      ];
    });
    ve();
    el.__debug = function () { return st; };
  });
})();
