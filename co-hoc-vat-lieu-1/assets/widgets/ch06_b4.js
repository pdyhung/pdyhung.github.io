/* ch06_b4.js — Xoay phân tố biến dạng: εx', εy', γx'y' theo θ. */
(function () {
  'use strict';
  var D = Math.PI / 180;
  GeoWidget.register('ch06_b4', function (ui, el) {
    var dau = { x: 600, y: -200, g: 600, th: 30 }, st = Object.assign({}, dau), B, tay, W = window.CH06, o = {};
    var f = GeoWidget.fmt;
    var sth = ui.slider({ label: 'Góc θ của trục x′', min: -90, max: 90, step: 0.5, value: st.th, decimals: 1, unit: '°', onInput: function (v) { st.th = v; ve(); } });
    var g = ui.group('Biến dạng gốc (×10⁻⁶)');
    [['x', 'εx'], ['y', 'εy'], ['g', 'γxy']].forEach(function (q) { o[q[0]] = ui.number({ label: q[1], value: st[q[0]], min: -2000, max: 2000, step: 10, onChange: function (v) { st[q[0]] = v; ve(); } }, g); });
    ui.button(ui.row(), '↺ Đặt lại', function () { st = Object.assign({}, dau); sth.set(st.th); Object.keys(o).forEach(function (k) { o[k].value = st[k]; }); if (B) B.resetView(); ve(); }, 'btn secondary');
    var out = ui.readout([['ex', 'εx′'], ['ey', 'εy′'], ['g', 'γx′y′'], ['t', 'Tổng εx′ + εy′'], ['p', 'Chính ε1; ε2'], ['tp', 'Phương của ε1'], ['gm', 'γmax']]);
    B = GeoWidget.board2d(ui, { bbox: CO.khung(ui, [-5, 3.3, 5, -5.9], 0.92), ratio: 0.92, aria: 'Phân tố xoay và đồ thị biến dạng theo góc', hint: 'Kéo chấm xanh lá để xoay' });
    var e = function () { return VL.rotE(st, st.th); };
    var GX = function (t) { return -4 + 8 * (t + 90) / 180; };
    var scale = function () { var p = VL.chinhE(st); return Math.max(Math.abs(p.e1), Math.abs(p.e2), p.gmax / 2, 1); };
    var GY = function (v) { return -3.25 + 1.2 * v / scale(); };
    function ve() {
      var r = e(), p = VL.chinhE(st);
      out('ex', f(r.x, 0) + ' ×10⁻⁶'); out('ey', f(r.y, 0) + ' ×10⁻⁶'); out('g', f(r.g, 0) + ' ×10⁻⁶'); out('t', f(r.x + r.y, 0) + ' ×10⁻⁶');
      out('p', f(p.e1, 0) + '; ' + f(p.e2, 0)); out('tp', p.R < 1e-9 ? 'mọi hướng' : f(p.t1, 1) + '°'); out('gm', f(p.gmax, 0) + ' ×10⁻⁶');
      if (B && B.board) { tay.dong(); B.board.update(); }
    }
    B.build(function (board, C) {
      var a = 1.3, cy = 0.75, U = function () { return [Math.cos(st.th * D), Math.sin(st.th * D)]; }, V = function () { return [-Math.sin(st.th * D), Math.cos(st.th * D)]; };
      var P = function (u, v, def) {
        var r = e(), k = def ? 0.22 / scale() : 0, X = u * a * (1 + k * r.x) + k * r.g / 2 * v * a, Y = v * a * (1 + k * r.y) + k * r.g / 2 * u * a, n = U(), t = V();
        return [X * n[0] + Y * t[0], cy + X * n[1] + Y * t[1]];
      };
      var vien = function (d) { return function () { return [[P(-1, -1, d), P(1, -1, d), P(1, 1, d), P(-1, 1, d), P(-1, -1, d)]]; }; };
      CO.draw(board, vien(false), { color: C.muted, width: 1.6, dash: 2 });
      CO.draw(board, vien(true), { color: C.blue, fill: C.blue, opacity: 0.14, width: 2.5 });
      CO.draw(board, [[[0, cy], [3.2, cy]]], { color: C.muted, width: 1.2, dash: 2 }); CO.text(board, [3.45, cy], 'x', C.muted);
      CO.draw(board, function () { var n = U(), q = [2.4 * n[0], cy + 2.4 * n[1]]; return [[[0, cy], q]].concat(CO.shape.head(q, n, 0.22)); }, { color: C.green, width: 2 });
      CO.text(board, function () { var n = U(); return [2.75 * n[0], cy + 2.75 * n[1]]; }, 'x′', C.green, { fontSize: 15 });
      CO.draw(board, [[[-4, -3.25], [4.2, -3.25]], [[-4, -4.6], [-4, -1.8]]], { color: C.muted, width: 1.2 });
      [-90, -45, 0, 45, 90].forEach(function (t) { CO.text(board, [GX(t), -4.9], f(t, 0) + '°', C.muted, { fontSize: 12 }); });
      CO.text(board, [4.6, -3.25], 'θ', C.muted);
      var cong = function (key, hs) { return function () { var p = []; for (var t = -90; t <= 90; t += 2) p.push([GX(t), GY(VL.rotE(st, t)[key] * hs)]); return [p]; }; };
      CO.draw(board, cong('x', 1), { color: C.blue, width: 2.5 });
      CO.draw(board, cong('g', 0.5), { color: C.orange, width: 2.5 });
      CO.text(board, [-4.55, -2.2], 'εx′', C.blue, { fontSize: 13 }); CO.text(board, [-4.55, -2.75], 'γ′/2', C.orange, { fontSize: 13 });
      CO.draw(board, function () { return [[[GX(st.th), -4.55], [GX(st.th), -1.85]]]; }, { color: C.red, width: 1.5, dash: 2 });
      board.create('point', [function () { return GX(st.th); }, function () { return GY(e().x); }], { size: 3, color: C.blue, name: '', fixed: true, highlight: false });
      board.create('point', [function () { return GX(st.th); }, function () { return GY(e().g / 2); }], { size: 3, color: C.orange, name: '', fixed: true, highlight: false });
      tay = W.keo(board, C.green, function () { var n = U(); return [2.0 * n[0], cy + 2.0 * n[1]]; }, function (x, y) { st.th = Math.round(W.chuan(Math.atan2(y - cy, x) / D) * 2) / 2; sth.set(st.th); ve(); });
    });
    ve();
    el.__debug = function () { return st; };
  });
})();
