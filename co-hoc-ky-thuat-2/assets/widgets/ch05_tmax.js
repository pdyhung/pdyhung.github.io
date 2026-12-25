/* ch05_tmax.js — cáp hai tải, nhịp 12 m (x = 4, 8 m), cho trước lực căng lớn nhất. kN, m. */
(function () {
  'use strict';
  var kep = function (x, a, b) { return Math.max(a, Math.min(b, x)); };

  var X = [0, 4, 8, 12], TEN = ['A', 'C', 'D', 'B'];
  GeoWidget.register('ch05_tmax', function (ui, el) {
    var dau = { p1: 12, p2: 9, T: 20, h: 0 }, st = Object.assign({}, dau), sl = {}, B, P;
    function truot(k, label, a, b, buoc, dv) { sl[k] = ui.slider({ label: label, min: a, max: b, step: buoc, value: st[k], decimals: 1, unit: dv, onInput: function (v) { st[k] = v; ve(); } }); }
    truot('T', 'Lực căng lớn nhất cho phép', 8, 60, 0.5, 'kN'); truot('p1', 'Tải tại C', 1, 15, 0.5, 'kN'); truot('p2', 'Tải tại D', 1, 15, 0.5, 'kN'); truot('h', 'Gối B cao hơn A: h', -3, 3, 0.5, 'm');
    ui.button(ui.row(), '↺ Đặt lại', function () { st = Object.assign({}, dau); Object.keys(sl).forEach(function (k) { sl[k].set(st[k]); }); B && B.resetView(); ve(); }, 'btn secondary');
    var out = ui.readout([['H', 'Thành phần ngang H'], ['A', 'A_y'], ['By', 'B_y'], ['m', 'Đoạn căng nhất']]);
    B = GeoWidget.board2d(ui, { bbox: [-1.8, 5.5, 13.8, -9.5], aria: 'Cáp hai tải theo lực căng lớn nhất' }); P = CO.panel(ui);
    function R() {
      var c = { x: X, P: [st.p1, st.p2], h: st.h }; c.H = KC.cableHmax({ x: X, P: c.P, h: st.h, T: st.T });
      if (!c.H) return null;
      var r = KC.cable(c); if (Math.abs(r.Tmax - st.T) > 1e-4 * st.T) return null; r.k = r.T.indexOf(r.Tmax); return r;
    }
    var Q = function (i) { var r = R(); return [X[i], r ? r.y[i] : st.h * X[i] / 12]; };
    function ve() {
      var r = R();
      out('H', r ? CO.s(r.H) + ' kN' : '—'); out('A', r ? CO.s(r.VA) + ' kN' : '—'); out('By', r ? CO.s(r.VB) + ' kN' : '—'); out('m', r ? TEN[r.k] + TEN[r.k + 1] : 'Không có lời giải');
      if (!r) P('Lực căng cho phép quá nhỏ so với tải: dây võng sâu bao nhiêu cũng không đủ. Hãy tăng $T_{max}$.');
      else P('<table class="tbl"><tr><th>Đoạn</th><th>T (kN)</th></tr>' + r.T.map(function (T, i) { return '<tr><td>' + TEN[i] + TEN[i + 1] + '</td><td>' + CO.s(T) + (i === r.k ? ' (lớn nhất)' : '') + '</td></tr>'; }).join('') + '</table>Cao độ so với A: C ' + CO.s(r.y[1]) + ' m; D ' + CO.s(r.y[2]) + ' m' + (Math.min(r.y[1], r.y[2]) < -11 ? ' (dây võng ra ngoài khung hình)' : ''));
      B && B.board.update();
    }
    function draw(board, C) {
      CO.draw(board, CO.shape.fixed([0, 0], 0.6, 0), { color: C.muted });
      CO.draw(board, function () { return CO.shape.fixed([12, st.h], 0.6, 180); }, { color: C.muted });
      CO.draw(board, function () { return [[[0, 0], [12, st.h]]]; }, { color: C.muted, width: 1, dash: 2 });
      CO.draw(board, function () { return R() ? [X.map(function (x, i) { return Q(i); })] : []; }, { color: C.text, width: 3 });
      CO.draw(board, function () { var r = R(); return r ? [[Q(r.k), Q(r.k + 1)]] : []; }, { color: C.green, width: 6 });
      [1, 2].forEach(function (i) {
        var k = 'p' + i;
        CO.force(board, function () { return Q(i); }, function () { return [0, -st[k]]; }, C.blue, { scale: 0.18, label: function () { return CO.s(st[k], 1) + ' kN'; }, off: 0.55 });
        CO.text(board, function () { return [X[i] - 0.45, Q(i)[1] - 0.45]; }, TEN[i], C.text);
      });
      CO.text(board, [0.2, 0.8], 'A', C.text); CO.text(board, function () { return [11.8, st.h + 0.8]; }, 'B', C.text);
      CO.text(board, [6, 3.4], function () { var r = R(); return r ? 'Đoạn ' + TEN[r.k] + TEN[r.k + 1] + ' căng ' + CO.s(st.T, 1) + ' kN' : 'Lực cho phép quá nhỏ'; }, C.green);
    }
    B.build(draw); ve();
    el.__debug = function () { var r = R(); return Object.assign({ H: r && r.H, Ts: r && r.T }, st); };
  });
})();
