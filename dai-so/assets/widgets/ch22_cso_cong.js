(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 3); };
  GeoWidget.register('ch22_cso_cong', function (ui, el) {

    var D = { a: 3, d: 4, n: 8 };
    var st = { a: D.a, d: D.d, n: D.n };
    var sa = ui.slider({ label: 'a₁: số hạng đầu', min: -10, max: 20, step: 1, value: st.a, decimals: 0, onInput: function (v) { st.a = v; B.build(draw); } });
    var sd = ui.slider({ label: 'd: công sai', min: -5, max: 8, step: 1, value: st.d, decimals: 0, onInput: function (v) { st.d = v; B.build(draw); } });
    var sn = ui.slider({ label: 'n: số số hạng', min: 1, max: 20, step: 1, value: st.n, decimals: 0, onInput: function (v) { st.n = Math.round(v); B.build(draw); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.a = D.a; st.d = D.d; st.n = D.n; sa.set(D.a); sd.set(D.d); sn.set(D.n); D.a; D.d; D.n; B.build(draw); }, 'btn secondary');
    var out = ui.readout([['an', 'Số hạng cuối aₙ = a₁ + (n−1)d'], ['ct', 'Sₙ = n(a₁ + aₙ)/2'], ['ct2', 'Sₙ = n[2a₁ + (n−1)d]/2'], ['tt', 'Cộng trực tiếp'], ['th', 'Truy hồi Sₙ = Sₙ₋₁ + aₙ'], ['kt', 'Kiểm tra']]);
    var B = GeoWidget.board2d(ui, { bbox: [-1, 40, 22, -5], axis: true, grid: true, keepAspect: false, aria: 'Tổng riêng của cấp số cộng' });
    function a(k) { return st.a + (k - 1) * st.d; }
    function Y(n) { var s = 0; for (var k = 1; k <= n; k++) s += a(k); return s; }
    function refresh() {
      var an = a(st.n), S = Y(st.n);
      out('an', 'a' + st.n + ' = ' + f(an));
      out('ct', f(st.n * (st.a + an) / 2));
      out('ct2', f(st.n * (2 * st.a + (st.n - 1) * st.d) / 2));
      out('tt', 'S' + st.n + ' = ' + f(S));
      out('th', 'S' + st.n + ' = ' + f(Y(st.n - 1)) + ' + ' + f(an) + ' = ' + f(Y(st.n - 1) + an));
      out('kt', Math.abs(S - st.n * (st.a + an) / 2) < 1e-9 ? 'Các cách cho cùng kết quả' : 'Lệch');
    }
    function draw(board, C) {
      var lo = 0, hi = 0, k;
      for (k = 1; k <= 20; k++) { var v = Math.max(-1e4, Math.min(1e4, Y(k))); lo = Math.min(lo, v); hi = Math.max(hi, v); }

      var pad = Math.max(1, (hi - lo) * 0.15);
      board.setBoundingBox([-1, hi + pad, 22, lo - pad], false);

      for (k = 1; k <= 20; k++) board.create('point', [k, Y(k)], { name: '', size: k === st.n ? 6 : 3, color: k === st.n ? C.orange : (k < st.n ? C.blue : C.muted), fixed: true, highlight: false });
      board.create('text', [0, function () { return hi + pad * 0.5; }, function () { return 'S' + st.n + ' = ' + f(Y(st.n)) + ' (các điểm là Sₖ)'; }], { color: C.text, fixed: true });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
