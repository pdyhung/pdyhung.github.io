(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 3); };
  GeoWidget.register('ch22_cso_nhan', function (ui, el) {

    var D = { a: 3, q: 2, n: 5 };
    var st = { a: D.a, q: D.q, n: D.n };
    var sa = ui.slider({ label: 'a₁: số hạng đầu', min: -8, max: 8, step: 1, value: st.a, decimals: 0, onInput: function (v) { st.a = v; B.build(draw); } });
    var sq = ui.slider({ label: 'q: công bội', min: -3, max: 3, step: 0.5, value: st.q, decimals: 1, onInput: function (v) { st.q = v; B.build(draw); } });
    var sn = ui.slider({ label: 'n: vị trí số hạng', min: 1, max: 10, step: 1, value: st.n, decimals: 0, onInput: function (v) { st.n = Math.round(v); B.build(draw); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.a = D.a; st.q = D.q; st.n = D.n; sa.set(D.a); sq.set(D.q); sn.set(D.n); D.a; D.q; D.n; B.build(draw); }, 'btn secondary');
    var out = ui.readout([['ct', 'Công thức tường minh'], ['an', 'Số hạng thứ n'], ['th', 'Công thức truy hồi'], ['ds', 'Các số hạng đầu'], ['ti', 'Thương hai số hạng liên tiếp']]);
    var B = GeoWidget.board2d(ui, { bbox: [-1, 40, 11, -5], axis: true, grid: true, keepAspect: false, aria: 'Các số hạng của cấp số nhân' });
    function Y(k) { return st.a * Math.pow(st.q, k - 1); }
    function refresh() {
      out('ct', 'aₙ = ' + f(st.a) + ' · (' + f(st.q) + ')ⁿ⁻¹');
      out('an', 'a' + st.n + ' = ' + f(Y(st.n)));
      out('th', 'a₁ = ' + f(st.a) + '; aₙ = ' + f(st.q) + ' · aₙ₋₁');
      var L = [], k; for (k = 1; k <= Math.min(st.n, 6); k++) L.push(f(Y(k)));
      out('ds', L.join('; ') + (st.n > 6 ? '; …' : ''));
      out('ti', st.n > 1 && Y(st.n - 1) !== 0 ? f(Y(st.n) / Y(st.n - 1)) + ' (= q)' : 'không xác định');
    }
    function draw(board, C) {
      var lo = 0, hi = 0, k;
      for (k = 1; k <= 10; k++) { var v = Math.max(-1e4, Math.min(1e4, Y(k))); lo = Math.min(lo, v); hi = Math.max(hi, v); }

      var pad = Math.max(1, (hi - lo) * 0.15);
      board.setBoundingBox([-1, hi + pad, 11, lo - pad], false);

      for (k = 1; k <= 10; k++) board.create('point', [k, Y(k)], { name: '', size: k === st.n ? 6 : 3, color: k === st.n ? C.orange : (k < st.n ? C.blue : C.muted), fixed: true, highlight: false });
      board.create('text', [0, function () { return hi + pad * 0.5; }, function () { return 'a' + st.n + ' = ' + f(Y(st.n)); }], { color: C.text, fixed: true });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
