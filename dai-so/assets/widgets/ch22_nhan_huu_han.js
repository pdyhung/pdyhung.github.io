(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 3); };
  GeoWidget.register('ch22_nhan_huu_han', function (ui, el) {

    var D = { a: 2, q: 3, n: 6 };
    var st = { a: D.a, q: D.q, n: D.n };
    var sa = ui.slider({ label: 'a₁: số hạng đầu', min: -5, max: 10, step: 1, value: st.a, decimals: 0, onInput: function (v) { st.a = v; B.build(draw); } });
    var sq = ui.slider({ label: 'q: công bội', min: -2, max: 3, step: 0.5, value: st.q, decimals: 1, onInput: function (v) { st.q = v; B.build(draw); } });
    var sn = ui.slider({ label: 'n: số số hạng', min: 1, max: 12, step: 1, value: st.n, decimals: 0, onInput: function (v) { st.n = Math.round(v); B.build(draw); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.a = D.a; st.q = D.q; st.n = D.n; sa.set(D.a); sq.set(D.q); sn.set(D.n); D.a; D.q; D.n; B.build(draw); }, 'btn secondary');
    var out = ui.readout([['ds', 'Các số hạng'], ['ct', 'Công thức Sₙ'], ['tt', 'Cộng trực tiếp'], ['kt', 'Kiểm tra']]);
    var B = GeoWidget.board2d(ui, { bbox: [-1, 40, 13, -5], axis: true, grid: true, keepAspect: false, aria: 'Tổng riêng của cấp số nhân' });
    function a(k) { return st.a * Math.pow(st.q, k - 1); }
    function Y(n) { var s = 0; for (var k = 1; k <= n; k++) s += a(k); return s; }
    function form(n) { return st.q === 1 ? st.a * n : st.a * (1 - Math.pow(st.q, n)) / (1 - st.q); }
    function refresh() {
      var L = [], k; for (k = 1; k <= Math.min(st.n, 6); k++) L.push(f(a(k)));
      out('ds', L.join(' + ') + (st.n > 6 ? ' + …' : ''));
      out('ct', st.q === 1 ? 'q = 1: Sₙ = n · a₁ = ' + f(form(st.n)) : 'a₁(1 − qⁿ)/(1 − q) = ' + f(form(st.n)));
      out('tt', 'S' + st.n + ' = ' + f(Y(st.n)));
      out('kt', Math.abs(Y(st.n) - form(st.n)) < 1e-6 * Math.max(1, Math.abs(Y(st.n))) ? 'Hai cách cho cùng kết quả' : 'Lệch');
    }
    function draw(board, C) {
      var lo = 0, hi = 0, k;
      for (k = 1; k <= Math.max(st.n, 3); k++) { var v = Math.max(-1e4, Math.min(1e4, Y(k))); lo = Math.min(lo, v); hi = Math.max(hi, v); }

      var pad = Math.max(1, (hi - lo) * 0.15);
      board.setBoundingBox([-1, hi + pad, 13, lo - pad], false);

      for (k = 1; k <= 12; k++) board.create('point', [k, Y(k)], { name: '', size: k === st.n ? 6 : 3, color: k === st.n ? C.orange : (k < st.n ? C.blue : C.muted), fixed: true, highlight: false });
      board.create('text', [0, function () { return hi + pad * 0.5; }, function () { return 'S' + st.n + ' = ' + f(Y(st.n)) + ' (các điểm là Sₖ)'; }], { color: C.text, fixed: true });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
