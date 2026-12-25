/* ch02_hai_cap.js — Vật treo bằng hai dây lên trần: kéo hai điểm neo hoặc gõ góc; đa giác lực bên phải. Đơn vị N. */
(function () {
  'use strict';
  var D = Math.PI / 180, H = 3.4, OX = -2.6;
  GeoWidget.register('ch02_hai_cap', function (ui, el) {
    var dau = { a: 30, b: 45, W: 40 }, st = Object.assign({}, dau), sl = {}, B, P;
    function truot(k, label, mn, mx, buoc, dv) { sl[k] = ui.slider({ label: label, min: mn, max: mx, step: buoc, value: st[k], decimals: 1, unit: dv, onInput: function (v) { st[k] = v; lai(); } }); }
    truot('a', 'Góc dây trái α', 5, 85, 0.5, '°'); truot('b', 'Góc dây phải β', 5, 85, 0.5, '°'); truot('W', 'Trọng lượng W', 10, 500, 5, 'N');
    ui.button(ui.row(), '↺ Đặt lại', function () { Object.assign(st, dau); Object.keys(sl).forEach(function (k) { sl[k].set(st[k]); }); lai(); }, 'btn secondary');
    var out = ui.readout([['t1', 'Lực căng OA'], ['t2', 'Lực căng OB'], ['r', 'Lớn nhất / W'], ['g', 'Góc giữa hai dây']]);
    B = GeoWidget.board2d(ui, { bbox: [-9, 6, 9, -4.6], grid: false, axis: false, aria: 'Vật treo hai dây và tam giác lực' }); P = CO.panel(ui);
    var tinh = function () { return CO.solve([[-Math.cos(st.a * D), Math.cos(st.b * D)], [Math.sin(st.a * D), Math.sin(st.b * D)]], [0, st.W]); };
    var neo = function (a, trai) { var x = H / Math.tan(a * D), r = 1; if (x > 5.6) r = 5.6 / x; return [OX + (trai ? -x * r : x * r), H * r]; };
    function so() {
      var t = tinh();
      out('t1', CO.s(t[0], 1) + ' N'); out('t2', CO.s(t[1], 1) + ' N'); out('r', CO.s(Math.max(t[0], t[1]) / st.W, 2) + ' lần'); out('g', CO.s(180 - st.a - st.b, 1) + '°');
      P('$$\\sum F_x = 0:\\; -T_{OA}\\cos ' + CO.n(st.a, 1) + '^\\circ + T_{OB}\\cos ' + CO.n(st.b, 1) + '^\\circ = 0$$$$\\sum F_y = 0:\\; T_{OA}\\sin ' + CO.n(st.a, 1) + '^\\circ + T_{OB}\\sin ' + CO.n(st.b, 1) + '^\\circ = ' + CO.n(st.W, 1) + '$$');
    }
    function lai() { if (B) B.build(draw); so(); }
    function draw(board, C) {
      var O = [OX, 0];
      CO.draw(board, function () { return CO.shape.ground(-8.6, 3.4, 0, 0.2); }, { color: 'none', width: 0 });
      var tran = function () { var p = neo(st.a, true), q = neo(st.b, false), y = p[1], x0 = p[0] - 0.5, x1 = q[0] + 0.5, L = [[[x0, y], [x1, y]]]; return L; };
      [true, false].forEach(function (trai) {
        var k = trai ? 'a' : 'b', f = function () { return neo(st[k], trai); };
        CO.draw(board, function () { var p = f(), L = [[[p[0] - 0.55, p[1]], [p[0] + 0.55, p[1]]]], i; for (i = 0; i < 4; i++) L.push([[p[0] - 0.55 + i * 0.28, p[1]], [p[0] - 0.33 + i * 0.28, p[1] + 0.25]]); return L; }, { color: C.muted, width: 2 });
        CO.draw(board, function () { return [[O, f()]]; }, { color: C.text, width: 2 });
        var pt = board.create('point', f(), { name: trai ? 'A' : 'B', size: 6, color: C.orange, label: { offset: trai ? [-18, -10] : [8, -10] } });
        pt.on('drag', function () {
          var dx = pt.X() - OX, v = Math.atan2(Math.max(0.3, pt.Y()), trai ? -dx : dx) / D; if (v < 0 || v > 85) v = 85;
          st[k] = Math.round(Math.max(5, v) * 2) / 2; sl[k].set(st[k]); pt.setPosition(JXG.COORDS_BY_USER, f()); board.update(); so();
        });
      });
      var k = function () { var t = tinh(); return 3.2 / Math.max(t[0], t[1], st.W); };
      CO.force(board, O, function () { return CO.mul(k(), CO.polar(tinh()[0], 180 - st.a)); }, C.orange, { label: 'T_A', off: 0.55 });
      CO.force(board, O, function () { return CO.mul(k(), CO.polar(tinh()[1], st.b)); }, C.orange, { label: 'T_B', off: 0.55 });
      CO.force(board, O, function () { return [0, -k() * st.W]; }, C.blue, { label: 'W', off: 0.55 });
      CO.draw(board, CO.shape.circle(O, 0.16), { color: C.text, fill: C.text, opacity: 1 });
      /* tam giác lực: W, rồi T_B, rồi T_A khép kín */
      var G = [6.1, 2], V = function () { var t = tinh(), W = [0, -st.W], tb = CO.polar(t[1], st.b), ta = CO.polar(t[0], 180 - st.a); var p1 = W, p2 = CO.add(W, tb), pts = [[0, 0], p1, p2, [0, 0]];
        var X = pts.map(function (p) { return p[0]; }), Y = pts.map(function (p) { return p[1]; }), m = [(Math.min.apply(null, X) + Math.max.apply(null, X)) / 2, (Math.min.apply(null, Y) + Math.max.apply(null, Y)) / 2];
        var s = 5 / Math.max(Math.max.apply(null, X) - Math.min.apply(null, X), Math.max.apply(null, Y) - Math.min.apply(null, Y));
        return pts.map(function (p) { return CO.add(G, [0, -1.4], CO.mul(s, CO.sub(p, m))); }); };
      [[0, C.blue], [1, C.orange], [2, C.orange]].forEach(function (d) {
        CO.force(board, function () { return V()[d[0]]; }, function () { return CO.sub(V()[d[0] + 1], V()[d[0]]); }, d[1], { width: 3 });
      });
      CO.text(board, [6.1, 5.3], 'Tam giác lực', C.muted);
    }
    lai();
    el.__debug = function () { return st; };
  });
})();
