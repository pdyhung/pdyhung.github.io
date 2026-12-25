/* ch06_b6.js — Biến dạng theo một phương: hai sợi trên tấm, độ dài và góc giữa chúng. */
(function () {
  'use strict';
  var D = Math.PI / 180;
  GeoWidget.register('ch06_b6', function (ui, el) {
    var dau = { x: 500, y: -200, g: 600, a: 36.87, b: 126.87, L: 500 }, st = Object.assign({}, dau), B, t1, t2, W = window.CH06, o = {};
    var f = GeoWidget.fmt;
    var g = ui.group('Biến dạng tấm (×10⁻⁶)'), g2 = ui.group('Hai sợi trên tấm');
    var so = function (k, label, min, max, step, gr) { o[k] = ui.number({ label: label, value: st[k], min: min, max: max, step: step, onChange: function (v) { st[k] = v; ve(); } }, gr); };
    so('x', 'εx', -2000, 2000, 10, g); so('y', 'εy', -2000, 2000, 10, g); so('g', 'γxy', -2000, 2000, 10, g);
    so('a', 'Góc sợi 1 (°)', -180, 180, 1, g2); so('b', 'Góc sợi 2 (°)', -180, 180, 1, g2); so('L', 'Chiều dài sợi (mm)', 10, 5000, 10, g2);
    ui.button(ui.row(), '↺ Đặt lại', function () { st = Object.assign({}, dau); Object.keys(o).forEach(function (k) { o[k].value = st[k]; }); if (B) B.resetView(); ve(); }, 'btn secondary');
    var out = ui.readout([['e1', 'ε theo sợi 1'], ['d1', 'Sợi 1 đổi dài'], ['e2', 'ε theo sợi 2'], ['d2', 'Sợi 2 đổi dài'], ['q', 'Góc giữa hai sợi'], ['dq', 'Góc đổi (dương: mở ra)']]);
    B = GeoWidget.board2d(ui, { bbox: CO.khung(ui, [-4.4, 3.8, 4.4, -3.8], 0.86), ratio: 0.86, aria: 'Hai sợi trên tấm biến dạng', hint: 'Kéo hai chấm để xoay sợi' });
    var rot = function (t) { return VL.rotE(st, t); };
    var goc = function () { var d = st.b - st.a; while (d > 180) d -= 360; while (d < -180) d += 360; return d; };
    function ve() {
      var r1 = rot(st.a), r2 = rot(st.b), d = goc();
      var dq = (r2.g - r1.g) / 2 * 1e-6 / D * (d < 0 ? -1 : 1);
      out('e1', f(r1.x, 0) + ' ×10⁻⁶'); out('d1', f(r1.x * 1e-6 * st.L, 3) + ' mm');
      out('e2', f(r2.x, 0) + ' ×10⁻⁶'); out('d2', f(r2.x * 1e-6 * st.L, 3) + ' mm');
      out('q', f(Math.abs(d), 1) + '°'); out('dq', f(dq, 4) + '°');
      if (B && B.board) { t1.dong(); t2.dong(); B.board.update(); }
    }
    B.build(function (board, C) {
      var k = function () { var p = VL.chinhE(st); return 0.2 / Math.max(Math.abs(p.e1), Math.abs(p.e2), 1); };
      var bd = function (x, y) { var s = k(); return [x * (1 + s * st.x) + s * st.g / 2 * y, y * (1 + s * st.y) + s * st.g / 2 * x]; };
      var v = [[-2.6, -2.6], [2.6, -2.6], [2.6, 2.6], [-2.6, 2.6], [-2.6, -2.6]];
      CO.draw(board, [v], { color: C.muted, width: 1.5, dash: 2 });
      CO.draw(board, function () { return [v.map(function (p) { return bd(p[0], p[1]); })]; }, { color: C.text, fill: C.muted, opacity: 0.14, width: 2 });
      var P = function (t, r) { return [r * Math.cos(t * D), r * Math.sin(t * D)]; };
      [['a', C.blue, '1'], ['b', C.orange, '2']].forEach(function (q) {
        CO.draw(board, function () { return [[[0, 0], P(st[q[0]], 2.2)]]; }, { color: q[1], width: 1.5, dash: 2 });
        CO.draw(board, function () { var p = P(st[q[0]], 2.2); return [[[0, 0], bd(p[0], p[1])]]; }, { color: q[1], width: 3.5 });
        CO.text(board, function () { return P(st[q[0]], 3.15); }, q[2], q[1], { fontSize: 16 });
      });
      var tay = function (key, color) {
        return W.keo(board, color, function () { return P(st[key], 2.2); }, function (x, y) { st[key] = Math.round(Math.atan2(y, x) / D); o[key].value = st[key]; ve(); });
      };
      t1 = tay('a', C.blue); t2 = tay('b', C.orange);
    });
    ve();
    el.__debug = function () { return st; };
  });
})();
