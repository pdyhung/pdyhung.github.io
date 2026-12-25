/* ch05_mot_tai.js — cáp một tải: nhịp L, vị trí a, tải P, độ võng f tại điểm treo. kN, m. */
(function () {
  'use strict';
  var kep = function (x, a, b) { return Math.max(a, Math.min(b, x)); };

  GeoWidget.register('ch05_mot_tai', function (ui, el) {
    var dau = { L: 10, a: 3, P: 5, f: 1.2 }, st = Object.assign({}, dau), sl = {}, B, P;
    function truot(k, label, a, b, buoc, dv) { sl[k] = ui.slider({ label: label, min: a, max: b, step: buoc, value: st[k], decimals: 1, unit: dv, onInput: function (v) { st[k] = v; if (k === 'L') { st.a = +kep(st.a, 0.5, v - 0.5).toFixed(1); sl.a.set(st.a); } if (k === 'a') { st.a = +kep(v, 0.5, st.L - 0.5).toFixed(1); sl.a.set(st.a); } ve(); } }); }
    truot('L', 'Nhịp L', 6, 14, 0.5, 'm'); truot('a', 'Vị trí tải a (từ A)', 0.5, 13.5, 0.1, 'm'); truot('P', 'Tải P', 0.5, 10, 0.5, 'kN'); truot('f', 'Độ võng f tại tải', 0.2, 3, 0.1, 'm');
    ui.button(ui.row(), '↺ Đặt lại', function () { st = Object.assign({}, dau); Object.keys(sl).forEach(function (k) { sl[k].set(st[k]); }); B && B.resetView(); ve(); }, 'btn secondary');
    var out = ui.readout([['H', 'Thành phần ngang H'], ['A', 'Phản lực đứng A_y'], ['By', 'Phản lực đứng B_y'], ['T1', 'Lực căng đoạn AC'], ['T2', 'Lực căng đoạn CB']]);
    B = GeoWidget.board2d(ui, { bbox: [-8.4, 5, 8.4, -10], aria: 'Cáp một tải, kéo được điểm treo' }); P = CO.panel(ui);
    var R = function () { var c = { x: [0, st.a, st.L], P: [st.P] }; c.H = KC.cableH({ x: c.x, P: c.P, i: 1, y: -st.f }); return KC.cable(c); };
    var A = function () { return [-st.L / 2, 0]; }, Bq = function () { return [st.L / 2, 0]; }, Cq = function () { return [-st.L / 2 + st.a, -st.f]; };
    function ve() {
      var r = R();
      out('H', CO.s(r.H) + ' kN'); out('A', CO.s(r.VA) + ' kN'); out('By', CO.s(r.VB) + ' kN'); out('T1', CO.s(r.T[0]) + ' kN'); out('T2', CO.s(r.T[1]) + ' kN');
      P('$$A_y = \\frac{P(L-a)}{L} = ' + CO.n(r.VA) + '\\text{ kN}$$$$H = \\frac{A_y\\, a}{f} = ' + CO.n(r.H) + '\\text{ kN}$$$$T_{AC} = \\sqrt{H^2 + A_y^2} = ' + CO.n(r.T[0]) + '\\text{ kN}$$');
      B && B.board.update();
    }
    function draw(board, C) {
      CO.draw(board, function () { return CO.shape.fixed(A(), 0.5, 0); }, { color: C.muted });
      CO.draw(board, function () { return CO.shape.fixed(Bq(), 0.5, 180); }, { color: C.muted });
      CO.draw(board, function () { return [[A(), Bq()]]; }, { color: C.muted, width: 1, dash: 2 });
      CO.draw(board, function () { return [[A(), Cq(), Bq()]]; }, { color: C.text, width: 3 });
      CO.draw(board, function () { return [[Cq(), [Cq()[0], 0]]]; }, { color: C.purple, width: 1.5, dash: 2 });
      CO.text(board, function () { return [Cq()[0], 0.6]; }, function () { return 'f = ' + CO.s(st.f, 1) + ' m'; }, C.purple);
      CO.force(board, Cq, function () { return [0, -st.P]; }, C.blue, { scale: 0.2, label: function () { return CO.s(st.P, 1) + ' kN'; }, off: 0.35 });
      [[A, 0], [Bq, 1]].forEach(function (d) {
        var v = function () { var r = R(), F = d[1] ? [r.H, r.VB] : [-r.H, r.VA]; return CO.mul(Math.min(1.8, 0.4 + 0.14 * CO.len(F)) / CO.len(F), F); };
        CO.force(board, d[0], v, C.orange, { scale: 1 });
        CO.text(board, function () { return [d[0]()[0], 1.9]; }, function () { return 'T = ' + CO.s(R().T[d[1]]) + ' kN'; }, C.orange);
        CO.text(board, function () { return [d[0]()[0] + (d[1] ? -0.35 : 0.35), -0.55]; }, d[1] ? 'B' : 'A', C.text);
      });
      CO.text(board, function () { return [Cq()[0] - 0.7, -st.f - 0.55]; }, 'C', C.text);
      var p = board.create('point', Cq(), { name: '', size: 7, color: C.blue, fillOpacity: 0.4, withLabel: false });
      p.on('drag', function () { st.a = +kep(p.X() + st.L / 2, 0.5, st.L - 0.5).toFixed(1); st.f = +kep(-p.Y(), 0.2, 3).toFixed(1); sl.a.set(st.a); sl.f.set(st.f); p.coords.setCoordinates(JXG.COORDS_BY_USER, Cq()); ve(); });
      board.on('update', function () { var q = Cq(); if (Math.abs(p.X() - q[0]) > 1e-9 || Math.abs(p.Y() - q[1]) > 1e-9) p.coords.setCoordinates(JXG.COORDS_BY_USER, q); });
    }
    B.build(draw); ve();
    el.__debug = function () { var r = R(); return Object.assign({ H: r.H, T: r.T }, st); };
  });
})();
