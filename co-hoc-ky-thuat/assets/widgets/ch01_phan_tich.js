/* ch01_phan_tich.js — Phân tích một lực theo hệ trục x'y' xoay góc β. Kéo ngọn lực (xanh dương) hoặc đầu trục x' (cam). 1 ô = 150 N. */
(function () {
  'use strict';
  var TL = 150, MAX = 800, D = Math.PI / 180, r1 = function (x) { return Math.round(x * 10) / 10; };
  GeoWidget.register('ch01_phan_tich', function (ui, el) {
    var st = { F: 500, t: 40, b: 0, doc: false }, B, P;
    var sF = ui.slider({ label: 'Độ lớn F', min: 0, max: MAX, step: 1, value: st.F, unit: 'N', onInput: function (v) { st.F = v; upd(); } });
    var sT = ui.slider({ label: 'Góc lực θ (từ phương ngang)', min: 0, max: 360, step: 0.1, value: st.t, decimals: 1, unit: '°', onInput: function (v) { st.t = v; upd(); } });
    var sB = ui.slider({ label: "Góc xoay hệ trục β", min: -90, max: 90, step: 0.1, value: st.b, decimals: 1, unit: '°', onInput: function (v) { st.b = v; upd(); } });
    function dat(F, t, b, doc) { st.F = F; st.t = t; st.b = b; st.doc = doc; sF.set(F); sT.set(t); sB.set(b); if (B) B.build(draw); upd(); }
    var row = ui.row('Tình huống mẫu');
    ui.button(row, 'Vòng treo (Ví dụ 1)', function () { dat(500, 40, 0, false); }, 'chip');
    ui.button(row, 'Dốc 5-12-13', function () { dat(650, 360 - Math.atan2(5, 12) / D, 0, false); }, 'chip');
    ui.button(row, 'Vật trên dốc 20°', function () { dat(600, 270, 20, true); }, 'chip');
    var out = ui.readout([['x', "Thành phần F_x'"], ['y', "Thành phần F_y'"], ['s', "√(Fx'² + Fy'²)"], ['g', "Góc giữa lực và trục x'"]]);
    B = GeoWidget.board2d(ui, { bbox: [-7.6, 6.2, 7.6, -6.2], grid: false, aria: 'Lực và hai thành phần theo hệ trục xoay được' }); P = CO.panel(ui);
    var V = function () { return CO.polar(st.F, st.t); }, e1 = function () { return CO.polar(1, st.b); }, e2 = function () { return CO.polar(1, st.b + 90); };
    var tp = function () { return [CO.dot(V(), e1()), CO.dot(V(), e2())]; };
    function upd() {
      var q = tp(), g = ((st.t - st.b) % 360 + 360) % 360, k = st.b === 0 ? '' : "'";
      out('x', CO.s(q[0], 1) + ' N'); out('y', CO.s(q[1], 1) + ' N'); out('s', CO.s(Math.hypot(q[0], q[1]), 1) + ' N'); out('g', CO.s(g > 180 ? 360 - g : g, 1) + '°');
      P('$$F_{x' + k + '} = ' + CO.n(st.F, 1) + '\\cos ' + CO.n(g, 1) + '^\\circ \\approx ' + CO.n(q[0], 1) + '\\text{ N}, \\qquad F_{y' + k + '} = ' + CO.n(st.F, 1) + '\\sin ' + CO.n(g, 1) + '^\\circ \\approx ' + CO.n(q[1], 1) + '\\text{ N}$$');
      if (B && B.board && B.board.__dong) { B.board.__dong(); B.board.update(); }
    }
    function draw(board, C) {
      var s = 1 / TL, O = [0, 0], tr = function (e, a, b) { return [CO.mul(a, e), CO.mul(b, e)]; };
      if (st.doc) {                                                                 // mặt dốc trùng trục x', vật đặt trên dốc, tâm vật tại gốc
        CO.draw(board, function () { var m = CO.mul(-0.7, e2()), p = CO.add(m, CO.mul(-6, e1())), q = CO.add(m, CO.mul(6, e1())); return [[p, q, [q[0], p[1]], p]]; }, { color: C.muted, fill: C.muted, opacity: 0.15, layer: 1 });
        CO.draw(board, function () { return CO.shape.rect(O, 2.2, 1.4, st.b); }, { color: C.text, fill: C.muted, opacity: 0.25, layer: 2 });
      }
      CO.draw(board, [[[-7.4, 0], [7.4, 0]], [[0, -6], [0, 6]]], { color: C.border, width: 1.5, layer: 1 });
      CO.draw(board, function () { return [tr(e1(), -5.6, 6), tr(e2(), -5.4, 5.6)].concat(CO.shape.head(CO.mul(6, e1()), e1(), 0.3), CO.shape.head(CO.mul(5.6, e2()), e2(), 0.3)); }, { color: C.muted, width: 1.8 });
      CO.text(board, function () { return CO.add(CO.mul(6.3, e1()), CO.mul(-0.45, e2())); }, function () { return st.b ? "x'" : 'x'; }, C.muted, { fontSize: 16 });
      CO.text(board, function () { return CO.add(CO.mul(5.7, e2()), CO.mul(-0.45, e1())); }, function () { return st.b ? "y'" : 'y'; }, C.muted, { fontSize: 16 });
      var X = function () { return CO.mul(tp()[0], e1()); }, Y = function () { return CO.mul(tp()[1], e2()); };
      CO.draw(board, function () { var n = CO.mul(s, V()); return [[CO.mul(s, X()), n], [CO.mul(s, Y()), n]]; }, { color: C.muted, dash: 2, width: 1.5 });
      CO.force(board, O, X, C.blue, { scale: s, width: 3, dash: 2 }); CO.force(board, O, Y, C.blue, { scale: s, width: 3, dash: 2 });
      var ngoai = function (u, w) { return function () { var sg = CO.dot(V(), w()) >= 0 ? -1 : 1; return CO.add(CO.mul(0.55 * s, u()), CO.mul((st.doc && w === e2 ? 1.15 : 0.5) * sg, w())); }; };
      CO.text(board, ngoai(X, e2), function () { return Math.abs(tp()[0]) > 60 ? CO.s(tp()[0], 0) : ''; }, C.blue);
      CO.text(board, ngoai(Y, function () { return CO.mul(1.3, e1()); }), function () { return Math.abs(tp()[1]) > 60 ? CO.s(tp()[1], 0) : ''; }, C.blue);
      CO.force(board, O, V, C.blue, { scale: s, width: 5, label: 'F', off: 0.5 });
      var n = board.create('point', CO.mul(s, V()), { name: '', size: 7, color: C.blue, fillOpacity: 0.35, withLabel: false }), a = board.create('point', CO.mul(5, e1()), { name: '', size: 6, color: C.orange, withLabel: false });
      n.on('drag', function () { var v = [n.X() * TL, n.Y() * TL]; st.F = Math.round(Math.min(MAX, CO.len(v))); if (st.F) st.t = r1(CO.dir(v)); sF.set(st.F); sT.set(st.t); upd(); });
      a.on('drag', function () { var g = CO.dir([a.X(), a.Y()]); if (g > 180) g -= 360; st.b = r1(Math.max(-90, Math.min(90, g))); sB.set(st.b); upd(); });
      board.__dong = function () { n.setPosition(JXG.COORDS_BY_USER, CO.mul(s, V())); a.setPosition(JXG.COORDS_BY_USER, CO.mul(5, e1())); };
    }
    if (B) B.build(draw); upd();
    el.__debug = function () { return st; };
  });
})();
