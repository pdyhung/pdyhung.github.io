// Chương 1 bài 1: phân bố ứng suất qua chiều dày thành (Lamé) so với trị trung bình.
(function () {
  'use strict';
  GeoWidget.register('ch01_b1', function (ui, el) {
    var dau = { p: 1.5, D: 90, t: 6, x: 0 }, st = Object.assign({}, dau), B, tay, sl = {};
    var them = function (k, label, a, b, step, dec, unit) { sl[k] = ui.slider({ label: label, min: a, max: b, step: step, value: st[k], decimals: dec, unit: unit, onInput: function (v) { st[k] = v; ve(); } }); };
    them('p', 'Áp suất dư p', 0.1, 10, 0.1, 1, 'MPa'); them('D', 'Đường kính trong D', 80, 3000, 10, 0, 'mm'); them('t', 'Chiều dày t', 1, 40, 0.5, 1, 'mm'); them('x', 'Vị trí trong thành (0 trong, 1 ngoài)', 0, 1, 0.01, 2, '');
    var row = ui.row('Thử nhanh');
    [['D/t = 4', 80, 20], ['D/t = 20', 400, 20], ['Bồn D/t = 150', 2400, 16]].forEach(function (q) { ui.button(row, q[0], function () { dat({ D: q[1], t: q[2] }); }, 'chip'); });
    ui.button(ui.row(), '↺ Đặt lại', function () { dat(dau); B && B.resetView(); }, 'btn secondary');
    var out = ui.readout([['m', 'Tỉ số D/t'], ['k', 'Phân loại'], ['tb', 'Trung bình pD/2t'], ['a', 'Mặt trong ; mặt ngoài'], ['e', 'Mặt trong vượt'], ['x', 'Chấm cam, chu vi'], ['y', 'Chấm cam, hướng kính']]);
    function dat(o) { Object.assign(st, o); Object.keys(sl).forEach(function (k) { sl[k].set(st[k]); }); ve(); }
    var ri = function () { return st.D / 2; }, tb = function () { return XO.binhTru(st.p, st.D, st.t).sv; };
    var L = function (x) { return XO.lame(st.p, ri(), ri() + st.t, ri() + x * st.t); };
    var x0 = -4.6, W = 9.2, y0 = -3.4, h = 2.6, X = function (x) { return x0 + W * x; }, Y = function (v) { return y0 + h * v / tb(); };
    function ve() {
      var m = st.D / st.t, a = L(0).st, b = L(1).st, c = L(st.x);
      out('m', CO.s(m, 1)); out('k', m >= 20 ? 'Thành mỏng (≥ 20)' : 'Thành dày (< 20)');
      out('tb', CO.s(tb(), 2) + ' MPa'); out('a', CO.s(a, 2) + ' ; ' + CO.s(b, 2) + ' MPa'); out('e', CO.s((a / tb() - 1) * 100, 1) + ' %');
      out('x', CO.s(c.st, 2) + ' MPa'); out('y', CO.s(c.sr, 2) + ' MPa');
      if (tay) { tay.setPositionDirectly(JXG.COORDS_BY_USER, [X(st.x), Y(c.st)]); B.board.update(); }
    }
    function draw(board, C) {
      var c = [-3, 4.1], Ro = 2.0, rt = function () { return Ro * ri() / (ri() + st.t); };
      CO.draw(board, function () { var a = CO.shape.circle(c, Ro)[0], b = CO.shape.circle(c, rt())[0].slice().reverse(); return [a.concat(b, [a[0]])]; }, { color: C.text, width: 1.6, fill: C.green, opacity: 0.45 });
      CO.draw(board, function () { var P = []; for (var a = 0; a < 360; a += 45) { var u = [Math.cos(a * Math.PI / 180), Math.sin(a * Math.PI / 180)], q = CO.add(c, CO.mul(rt() * 0.96, u)); P.push([CO.add(c, CO.mul(rt() * 0.6, u)), q]); P = P.concat(CO.shape.head(q, u, 0.2)); } return P; }, { color: C.purple, width: 2.2 });
      CO.text(board, c, 'p', C.purple, { fontSize: 16 });
      CO.text(board, [0.1, 4.9], function () { return 'D/t = ' + CO.s(st.D / st.t, 1); }, C.text, { anchorX: 'left', fontSize: 18 });
      CO.text(board, [0.1, 4.0], function () { return st.D / st.t >= 20 ? 'thành mỏng' : 'thành dày'; }, st.D / st.t >= 20 ? C.green : C.red, { anchorX: 'left', fontSize: 16, visible: function () { return st.D / st.t >= 20; } });
      CO.text(board, [0.1, 4.0], 'thành dày', C.red, { anchorX: 'left', fontSize: 16, visible: function () { return st.D / st.t < 20; } });
      CO.draw(board, [[[x0, y0], [x0 + W, y0]], [[x0, y0 - 0.9], [x0, y0 + 4.6]], [[x0 + W, y0 - 0.9], [x0 + W, y0 + 4.6]]], { color: C.muted, width: 1.4 });
      CO.draw(board, function () { var P = [], i; for (i = 0; i <= 60; i++) P.push([X(i / 60), Y(L(i / 60).st)]); return [[[x0, y0]].concat(P, [[x0 + W, y0], [x0, y0]])]; }, { color: C.green, width: 3, fill: C.green, opacity: 0.14 });
      CO.draw(board, [[[x0, y0 + h], [x0 + W, y0 + h]]], { color: C.text, width: 1.6, dash: 2 });
      CO.draw(board, function () { var P = [], i; for (i = 0; i <= 60; i++) P.push([X(i / 60), Y(L(i / 60).sr)]); return [P]; }, { color: C.purple, width: 3 });
      CO.text(board, [x0 + W, y0 + h + 0.35], 'trung bình', C.text, { anchorX: 'right', fontSize: 13 });
      CO.text(board, [x0 + W / 2, y0 + 0.9], 'chu vi (kéo)', C.green, { fontSize: 14 }); CO.text(board, [x0 + W / 2, y0 - 0.75], 'hướng kính (nén)', C.purple, { fontSize: 14 });
      CO.text(board, [x0, y0 + 4.95], 'mặt trong', C.muted, { fontSize: 13, anchorX: 'left' }); CO.text(board, [x0 + W, y0 + 4.95], 'mặt ngoài', C.muted, { fontSize: 13, anchorX: 'right' });
      tay = board.create('point', [X(st.x), Y(L(st.x).st)], { name: '', size: 6, color: C.orange, showInfobox: false });
      tay.on('drag', function () { st.x = Math.round(Math.max(0, Math.min(1, (tay.X() - x0) / W)) * 100) / 100; sl.x.set(st.x); ve(); });
    }
    B = GeoWidget.board2d(ui, { bbox: CO.khung(ui, [-6, 6.4, 6, -5.6], 0.98, 600), ratio: 0.98, maxH: 600, aria: 'Mặt cắt ống và phân bố ứng suất qua chiều dày', hint: 'Kéo chấm cam dọc theo chiều dày thành' });
    if (B) B.build(draw); ve();
    el.__debug = function () { return st; };
  });
})();
