// Chương 1 bài 4: cùng một nhát cắt trên bình cầu và bình trụ.
(function () {
  'use strict';
  var D = Math.PI / 180;
  GeoWidget.register('ch01_b4', function (ui, el) {
    var dau = { p: 1.6, D: 1500, t: 12, a: 60 }, st = Object.assign({}, dau), B, tay, sl = {};
    var them = function (k, label, a, b, step, dec, unit) { sl[k] = ui.slider({ label: label, min: a, max: b, step: step, value: st[k], decimals: dec, unit: unit, onInput: function (v) { st[k] = v; ve(); } }); };
    them('p', 'Áp suất dư p', 0.1, 5, 0.1, 1, 'MPa'); them('D', 'Đường kính D', 200, 15000, 50, 0, 'mm'); them('t', 'Chiều dày t', 1, 50, 0.5, 1, 'mm'); them('a', 'Góc α của pháp tuyến', -90, 90, 1, 0, '°');
    var row = ui.row('Nhát cắt'); [['Vuông góc trục (0°)', 0], ['45°', 45], ['Chứa trục (90°)', 90]].forEach(function (q) { ui.button(row, q[0], function () { st.a = q[1]; sl.a.set(q[1]); ve(); }, 'chip'); });
    ui.button(ui.row(), '↺ Đặt lại', function () { st = Object.assign({}, dau); Object.keys(sl).forEach(function (k) { sl[k].set(st[k]); }); B && B.resetView(); ve(); }, 'btn secondary');
    var out = ui.readout([['m', 'D/t'], ['c', 'Bình cầu: σ tại góc α'], ['r', 'Bình trụ: σ tại góc α'], ['dv', 'Bình trụ: σ_d ; σ_v'], ['k', 'Lớn nhất trụ / cầu']]);
    var cau = function () { return XO.binhCau(st.p, st.D, st.t).s; }, bt = function () { return XO.binhTru(st.p, st.D, st.t); }, tru = function (a) { return VL.rot(XO.phanToBinh(st.p, st.D, st.t), a).x; };
    var cc = [-3.7, 3.1], Rc = 1.55, ct = [2.4, 3.1], Rt = 1.25, x0 = -4.8, W = 10, y0 = -3.9, h = 3.6;
    var X = function (a) { return x0 + W * (a + 90) / 180; }, Y = function (v) { return y0 + h * v / (1.15 * bt().sv); };
    function ve() {
      var b = bt(); out('m', CO.s(st.D / st.t, 1) + (st.D / st.t < 20 ? ' (thành dày!)' : '')); out('c', CO.s(cau(), 2) + ' MPa'); out('r', CO.s(tru(st.a), 2) + ' MPa'); out('dv', CO.s(b.sd, 2) + ' ; ' + CO.s(b.sv, 2) + ' MPa'); out('k', CO.s(b.sv / cau(), 2));
      if (tay) { tay.setPositionDirectly(JXG.COORDS_BY_USER, vt()); B.board.update(); }
    }
    var u = function () { return [Math.cos(st.a * D), Math.sin(st.a * D)]; }, vt = function () { return CO.add(cc, CO.mul(Rc + 0.35, u())); };
    // nhát cắt dài 2l qua tâm c và các mũi tên ứng suất pháp dài ∝ v
    function catLine(c, l) { return function () { var n = u(), t = [-n[1], n[0]]; return [[CO.add(c, CO.mul(-l(), t)), CO.add(c, CO.mul(l(), t))]]; }; }
    function mui(c, l, v) { return function () { var n = u(), t = [-n[1], n[0]], L = [], k = 1.0 * v() / bt().sv; [-0.6, 0, 0.6].forEach(function (s) { [1, -1].forEach(function (d) { var p = CO.add(c, CO.mul(s * Math.min(l(), 1.5), t)), q = CO.add(p, CO.mul(d * k, n)); L.push([p, q]); L = L.concat(CO.shape.head(q, CO.mul(d, n), 0.2)); }); }); return L; }; }
    var lt = function () { var n = u(), y = Math.abs(n[0]), x = Math.abs(n[1]); return Math.min(y > 1e-6 ? Rt / y : 99, x > 1e-6 ? 1.6 / x : 99); };
    function draw(board, C) {
      CO.draw(board, CO.shape.circle(cc, Rc), { color: C.text, width: 2.4, fill: C.blue, opacity: 0.1 }); CO.draw(board, XO.shape.capsule(ct, 3.2, Rt), { color: C.text, width: 2.4, fill: C.green, opacity: 0.1 });
      CO.draw(board, catLine(cc, function () { return Rc; }), { color: C.red, width: 3 }); CO.draw(board, catLine(ct, lt), { color: C.red, width: 3 });
      CO.draw(board, mui(cc, function () { return Rc; }, cau), { color: C.blue, width: 2.6 }); CO.draw(board, mui(ct, lt, function () { return tru(st.a); }), { color: C.green, width: 2.6 });
      CO.text(board, [cc[0], 5.15], 'bình cầu', C.blue, { fontSize: 15 }); CO.text(board, [ct[0], 5.15], 'bình trụ', C.green, { fontSize: 15 });
      CO.draw(board, [[[x0, y0], [x0 + W, y0]], [[x0, y0], [x0, y0 + h + 0.2]]], { color: C.muted, width: 1.4 });
      [-90, -45, 0, 45, 90].forEach(function (a) { CO.draw(board, [[[X(a), y0 - 0.1], [X(a), y0 + h]]], { color: C.muted, width: 0.5 }); CO.text(board, [X(a), y0 - 0.4], CO.s(a) + '°', C.muted, { fontSize: 12 }); });
      CO.draw(board, function () { var y = Y(cau()); return [[[X(-90), y], [X(90), y]]]; }, { color: C.blue, width: 3 });
      CO.draw(board, function () { var L = [], a; for (a = -90; a <= 90; a += 3) L.push([X(a), Y(tru(a))]); return [L]; }, { color: C.green, width: 3 });
      CO.draw(board, function () { return [[[X(st.a), y0], [X(st.a), y0 + h]]]; }, { color: C.red, width: 1.8, dash: 2 });
      board.create('point', [function () { return X(st.a); }, function () { return Y(tru(st.a)); }], { size: 4, color: C.green, name: '', fixed: true, highlight: false }); board.create('point', [function () { return X(st.a); }, function () { return Y(cau()); }], { size: 4, color: C.blue, name: '', fixed: true, highlight: false });
      CO.text(board, function () { return [x0 - 0.15, Y(bt().sv)]; }, function () { return CO.s(bt().sv, 0); }, C.green, { fontSize: 13, anchorX: 'right' }); CO.text(board, function () { return [x0 - 0.15, Y(cau())]; }, function () { return CO.s(cau(), 0); }, C.blue, { fontSize: 13, anchorX: 'right' });
      CO.text(board, [x0 + 0.15, y0 + h + 0.45], 'σ vuông góc nhát cắt (MPa)', C.text, { fontSize: 13, anchorX: 'left' }); CO.text(board, [x0 + W + 0.35, y0 + 0.25], 'α', C.text, { fontSize: 14 });
      tay = board.create('point', vt(), { name: '', size: 6, color: C.red, showInfobox: false });
      tay.on('drag', function () { var a = Math.round(VL.chuan(Math.atan2(tay.Y() - cc[1], tay.X() - cc[0]) / D)); st.a = a; sl.a.set(a); ve(); });
    }
    B = GeoWidget.board2d(ui, { bbox: CO.khung(ui, [-6.2, 5.6, 6.1, -5.3], 0.9, 590), ratio: 0.9, maxH: 590, aria: 'Bình cầu và bình trụ với cùng một nhát cắt', hint: 'Kéo chấm đỏ để xoay nhát cắt' });
    if (B) B.build(draw); ve();
    el.__debug = function () { return st; };
  });
})();
