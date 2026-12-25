/* ch05_nhieu_tai.js — cáp ba tải, nhịp 20 m, điểm treo x = 4, 10, 15 m; biết độ võng tại D (tính từ dây cung). kN, m. */
(function () {
  'use strict';
  var kep = function (x, a, b) { return Math.max(a, Math.min(b, x)); };

  var X = [0, 4, 10, 15, 20], TEN = ['A', 'C', 'D', 'E', 'B'];
  GeoWidget.register('ch05_nhieu_tai', function (ui, el) {
    var dau = { p1: 4, p2: 8, p3: 6, f: 3, h: 0 }, st = Object.assign({}, dau), sl = {}, B, P;
    function truot(k, label, a, b, buoc, dv) { sl[k] = ui.slider({ label: label, min: a, max: b, step: buoc, value: st[k], decimals: 1, unit: dv, onInput: function (v) { st[k] = v; ve(); } }); }
    truot('p1', 'Tải tại C', 0, 12, 0.5, 'kN'); truot('p2', 'Tải tại D', 0, 12, 0.5, 'kN'); truot('p3', 'Tải tại E', 0, 12, 0.5, 'kN'); truot('f', 'Độ võng tại D (từ dây cung)', 0.5, 6, 0.1, 'm'); truot('h', 'Gối B cao hơn A: h', -3, 3, 0.5, 'm');
    ui.button(ui.row(), '↺ Đặt lại', function () { st = Object.assign({}, dau); Object.keys(sl).forEach(function (k) { sl[k].set(st[k]); }); B && B.resetView(); ve(); }, 'btn secondary');
    var out = ui.readout([['H', 'Thành phần ngang H'], ['A', 'A_y'], ['By', 'B_y'], ['T', 'Lực căng lớn nhất']]);
    B = GeoWidget.board2d(ui, { bbox: [-1.2, 6, 21.2, -14.4], aria: 'Cáp ba tải' }); P = CO.panel(ui);
    function R() {
      var c = { x: X, P: [st.p1, st.p2, st.p3], h: st.h };
      if (!(st.p1 + st.p2 + st.p3)) return { y: X.map(function (x) { return st.h * x / 20; }), T: [0, 0, 0, 0], H: 0, VA: 0, VB: 0, Tmax: 0, rong: true };
      c.H = KC.cableH({ x: X, P: c.P, h: st.h, i: 2, y: st.h / 2 - st.f }); return KC.cable(c);
    }
    var Q = function (i) { return [X[i], R().y[i]]; };
    function ve() {
      var r = R();
      out('H', r.rong ? '—' : CO.s(r.H) + ' kN'); out('A', CO.s(r.VA) + ' kN'); out('By', CO.s(r.VB) + ' kN'); out('T', r.rong ? '—' : CO.s(r.Tmax) + ' kN');
      var h = r.rong ? 'Chưa có tải: không xác định được lực căng.' : '<table class="tbl"><tr><th>Đoạn</th><th>T (kN)</th></tr>' + r.T.map(function (T, i) { return '<tr><td>' + TEN[i] + TEN[i + 1] + '</td><td>' + CO.s(T) + '</td></tr>'; }).join('') + '</table>' +
        'Độ võng dưới dây cung: C ' + CO.s(st.h * 4 / 20 - r.y[1]) + ' m; D ' + CO.s(st.f) + ' m; E ' + CO.s(st.h * 15 / 20 - r.y[3]) + ' m';
      P(h);
      B && B.board.update();
    }
    function draw(board, C) {
      CO.draw(board, CO.shape.fixed([0, 0], 0.8, 0), { color: C.muted });
      CO.draw(board, function () { return CO.shape.fixed([20, st.h], 0.8, 180); }, { color: C.muted });
      CO.draw(board, function () { return [[[0, 0], [20, st.h]]]; }, { color: C.muted, width: 1, dash: 2 });
      CO.draw(board, function () { return [X.map(function (x, i) { return Q(i); })]; }, { color: C.text, width: 3 });
      CO.draw(board, function () { return [[[10, st.h / 2], Q(2)]]; }, { color: C.purple, width: 1.5, dash: 2 });
      [1, 2, 3].forEach(function (i) {
        var k = 'p' + i;
        CO.force(board, function () { return Q(i); }, function () { return [0, -st[k]]; }, C.blue, { scale: 0.34, label: function () { return CO.s(st[k], 1) + ' kN'; }, off: 0.6 });
        CO.text(board, function () { return [X[i] - 0.7, R().y[i] - 0.6]; }, TEN[i], C.text);
      });
      CO.text(board, [0.2, 1], 'A', C.text); CO.text(board, function () { return [19.8, st.h + 1]; }, 'B', C.text);
      var p = board.create('point', Q(2), { name: '', size: 7, color: C.purple, fillOpacity: 0.4, withLabel: false });
      p.on('drag', function () { st.f = +kep(st.h / 2 - p.Y(), 0.5, 6).toFixed(1); sl.f.set(st.f); p.coords.setCoordinates(JXG.COORDS_BY_USER, Q(2)); ve(); });
      board.on('update', function () { var q = Q(2); if (Math.abs(p.Y() - q[1]) > 1e-9 || Math.abs(p.X() - q[0]) > 1e-9) p.coords.setCoordinates(JXG.COORDS_BY_USER, q); });
    }
    B.build(draw); ve();
    el.__debug = function () { var r = R(); return Object.assign({ H: r.H, T: r.T, y: r.y }, st); };
  });
})();
