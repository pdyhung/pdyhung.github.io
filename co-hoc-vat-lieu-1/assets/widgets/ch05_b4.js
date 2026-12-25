/* ch05_b4.js — Ứng suất trên một mặt bất kì: đi 2θ từ X; kéo điểm trên vòng tròn hoặc xoay phân tố. */
(function () {
  'use strict';
  var D = Math.PI / 180;
  GeoWidget.register('ch05_b4', function (ui, el) {
    var dau = { x: 90, y: 10, xy: 30, th: 30 }, st = Object.assign({}, dau), B, tay, mt, v;
    var sth = ui.slider({ label: 'Góc θ của pháp tuyến n', min: -90, max: 90, step: 0.5, value: st.th, decimals: 1, unit: '°', onInput: function (a) { st.th = a; ve(); } });
    var dong = CH05.truot(ui, st, function () { ve(); });
    var row = ui.row('Bài toán mẫu');
    [['Tổng quát', 90, 10, 30, 30], ['Mối hàn 60°', 100, 40, 0, -30], ['Thớ gỗ 70°', 0, -6, 0, -20]].forEach(function (q) {
      ui.button(row, q[0], function () { st = { x: q[1], y: q[2], xy: q[3], th: q[4] }; dong(); sth.set(st.th); ve(); }, 'chip');
    });
    ui.button(ui.row(), '↺ Đặt lại', function () { st = Object.assign({}, dau); dong(); sth.set(st.th); B && B.resetView(); ve(); }, 'btn secondary');
    var out = ui.readout([['X', 'X (σx; τxy)'], ['g', 'Cung từ X: 2θ'], ['N', 'Trên mặt n: σ ; τ (MPa)'], ['V', 'Mặt vuông góc: σ ; τ'], ['t', 'σ(n) + σ(vuông góc)']]);
    B = GeoWidget.board2d(ui, { bbox: [-6, 8.1, 6.2, -5], ratio: 1.08, maxH: 660, aria: 'Ứng suất trên mặt bất kì', hint: 'Kéo điểm đỏ N trên vòng tròn, hoặc chấm xanh lá trên phân tố' });
    var s2 = function (x) { return CO.s(Math.abs(x) < 0.005 ? 0 : x, 2); };
    function dat(a) { st.th = a; sth.set(a); ve(); }
    function ve() {
      var r = VL.rot(st, st.th);
      v = CH05.view(st, 4.6, 2.9);
      out('X', '(' + CH05.s(st.x) + ' ; ' + CH05.s(st.xy) + ')');
      out('g', CH05.s(2 * st.th) + '° ' + (st.th >= 0 ? 'ngược chiều kim đồng hồ' : 'thuận chiều kim đồng hồ'));
      out('N', s2(r.x) + ' ; ' + s2(r.xy));
      out('V', s2(r.y) + ' ; ' + s2(-r.xy));
      out('t', s2(r.x + r.y));
      if (B && B.board) { tay.dong(); mt.dong(); B.board.update(); }
    }
    function draw(board, C) {
      v = CH05.view(st, 4.6, 2.9);
      var c = [0, 5.5], a = 0.95;
      CO.draw(board, [[[0, 5.5], [3, 5.5]]], { color: C.muted, width: 1.2, dash: 2 });
      var G = CH05.phanTo(board, C, c, a, function () { return st.th; }, function () { return st; });
      CO.draw(board, function () { var g = G(); return [[g.P(a, -a), g.P(a, a)]]; }, { color: C.red, width: 4 });
      CO.draw(board, function () { var t = st.th * D, p = [c[0] + 0.9 * a * Math.cos(t), c[1] + 0.9 * a * Math.sin(t)]; return [[c, p]].concat(CO.shape.head(p, [Math.cos(t), Math.sin(t)], 0.2)); }, { color: C.green, width: 2 });
      CO.text(board, function () { var t = (st.th + 24) * D; return [c[0] + 0.55 * a * Math.cos(t), c[1] + 0.55 * a * Math.sin(t)]; }, 'n', C.green, { fontSize: 14 });
      CO.text(board, [-4.3, 7.6], function () { return 'θ = ' + CH05.s(st.th) + '°'; }, C.green, { fontSize: 16, anchorX: 'left' });
      var m = CH05.mohr(board, C, { cy: 0, hh: 2.9, s: function () { return st; }, v: function () { return v; } });
      var P = function () { var r = VL.rot(st, st.th); return [m.X(r.x), m.Y(r.xy)]; };
      CO.draw(board, function () {
        var p = VL.chinh(st); if (p.R < 1e-9) return [];
        var cx = m.X(p.C), a0 = -2 * p.t1, r = Math.min(0.8, 0.5 * v.k * p.R);
        return [[[cx, 0], P()]].concat(Math.abs(st.th) > 1 ? CO.shape.arc([cx, 0], r, a0, a0 + 2 * st.th) : []);
      }, { color: C.red, width: 2.4 });
      CO.text(board, function () {
        var p = VL.chinh(st), a0 = -2 * p.t1, mid = (a0 + st.th) * D, r = Math.min(0.8, 0.5 * v.k * p.R) + 0.45;
        return [m.X(p.C) + r * Math.cos(mid), r * Math.sin(mid)];
      }, function () { return Math.abs(st.th) > 8 && VL.chinh(st).R > 1e-9 ? '2θ' : ''; }, C.red, { fontSize: 14 });
      mt = CH05.diem(board, C.red, P, function (x, y) {
        var p = VL.chinh(st); if (p.R < 1e-9) return;
        var phi = Math.atan2(y, x - m.X(p.C)) / D, th = CH05.chuan(p.t1 + phi / 2);
        dat(Math.round(th * 2) / 2);
      });
      CO.text(board, function () { var q = P(), p = VL.chinh(st), dx = q[0] - m.X(p.C), l = Math.hypot(dx, q[1]) || 1; return [q[0] - 0.46 * dx / l, q[1] - 0.46 * q[1] / l]; }, 'N', C.red, { fontSize: 15 });
      tay = CH05.tayNam(board, C, c, a * Math.SQRT2, function () { return st.th + 45; }, function (g) { dat(CH05.chuan(g - 45)); });
    }
    if (B) B.build(draw);
    ve();
    el.__debug = function () { return st; };
  });
})();
