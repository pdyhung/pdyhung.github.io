(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  GeoWidget.register('ch15_tuyen_tinh_mu', function (ui, el) {
    var D = { A: 2, d: 6, r: 1.5, c: 1, x: 6 }, st = { A: 2, d: 6, r: 1.5, c: 1, x: 6 }, S = {};
    function mk(k, l, mn, mx, stp, dec) { S[k] = ui.slider({ label: l, min: mn, max: mx, step: stp, value: st[k], decimals: dec, onInput: function (v) { st[k] = v; B.build(draw); } }); }
    mk('A', 'A: giá trị ban đầu (cả ba mô hình)', 1, 10, 1, 0); mk('d', 'd: hiệu cố định (tuyến tính)', 0, 20, 1, 0); mk('r', 'r: tỉ số cố định (mũ)', 1.05, 2, 0.05, 2); mk('c', 'c: hệ số của x² (bậc hai)', 0, 5, 0.5, 1); mk('x', 'x: điểm so sánh', 0, 12, 1, 0);
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { Object.keys(D).forEach(function (k) { st[k] = D[k]; S[k].set(D[k]); }); B.build(draw); }, 'btn secondary');
    var out = ui.readout([['lin', 'Tuyến tính  A + d·x'], ['exp', 'Mũ  A·r^x'], ['qua', 'Bậc hai  A + c·x²'], ['dl', 'Hiệu liên tiếp (tuyến tính)'], ['rt', 'Tỉ số liên tiếp (mũ)'], ['dq', 'Hiệu liên tiếp (bậc hai)'], ['win', 'Mô hình lớn nhất tại x'], ['cross', 'Mũ vượt bậc hai từ x']]);
    var B = GeoWidget.board2d(ui, { bbox: [-0.5, 150, 12.5, -15], axis: true, grid: false, keepAspect: false, aria: 'So sánh đồ thị tuyến tính, mũ và bậc hai' });
    function Lf(x) { return st.A + st.d * x; } function Ef(x) { return st.A * Math.pow(st.r, x); } function Qf(x) { return st.A + st.c * x * x; }
    function refresh() {
      var x = st.x, v = [['tuyến tính', Lf(x)], ['mũ', Ef(x)], ['bậc hai', Qf(x)]];
      out('lin', f(st.A, 0) + ' + ' + f(st.d, 0) + 'x = ' + f(Lf(x), 1)); out('exp', f(st.A, 0) + '·' + f(st.r) + '^x = ' + f(Ef(x), 1)); out('qua', f(st.A, 0) + ' + ' + f(st.c, 1) + 'x² = ' + f(Qf(x), 1));
      out('dl', f(Lf(x + 1) - Lf(x), 2) + ' (luôn bằng d)'); out('rt', f(Ef(x + 1) / Ef(x), 3) + ' (luôn bằng r)'); out('dq', f(Qf(x + 1) - Qf(x), 2) + ' (tăng dần: ' + f(st.c * (2 * x + 1), 1) + ')');
      v.sort(function (a, b) { return b[1] - a[1]; }); out('win', v[0][0] + ' (' + f(v[0][1], 1) + ')');
      var k = -1; for (var i = 0; i <= 60; i++) { if (Ef(i) > Qf(i) && i > 0) { var okAll = true; for (var j = i; j <= 60; j++) if (Ef(j) <= Qf(j)) { okAll = false; break; } if (okAll) { k = i; break; } } }
      out('cross', k < 0 ? 'không trong 0…60' : 'x ≥ ' + k + ' (mũ luôn lớn hơn)');
    }
    function draw(board, C) {
      board.create('functiongraph', [Lf], { strokeColor: C.green, strokeWidth: 3, highlight: false });
      board.create('functiongraph', [Ef], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      board.create('functiongraph', [Qf], { strokeColor: C.purple, strokeWidth: 3, highlight: false });
      [[Lf, C.green], [Ef, C.blue], [Qf, C.purple]].forEach(function (q) { board.create('point', [function () { return st.x; }, function () { return q[0](st.x); }], { name: '', size: 5, color: q[1], fixed: true }); });
      board.create('text', [0.3, 140, 'xanh lá: tuyến tính · xanh dương: mũ · tím: bậc hai'], { color: C.muted, fixed: true });
      refresh();
    }
    B.build(draw); refresh();
    el.__debug = function () { return st; };
  });
})();
