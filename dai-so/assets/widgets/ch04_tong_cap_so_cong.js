(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  GeoWidget.register('ch04_tong_cap_so_cong', function (ui, el) {
    var D = { u1: 2, d: 3, n: 10 };
    var st = { u1: D.u1, d: D.d, n: D.n };
    var s1 = ui.slider({ label: 'u₁: số hạng đầu', min: -5, max: 20, step: 1, value: st.u1, decimals: 0, onInput: function (v) { st.u1 = v; B.build(draw); } });
    var sd = ui.slider({ label: 'd: công sai', min: -3, max: 6, step: 1, value: st.d, decimals: 0, onInput: function (v) { st.d = v; B.build(draw); } });
    var sn = ui.slider({ label: 'n: số số hạng cộng', min: 1, max: 20, step: 1, value: st.n, decimals: 0, onInput: function (v) { st.n = Math.round(v); B.build(draw); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.u1 = D.u1; st.d = D.d; st.n = D.n; s1.set(D.u1); sd.set(D.d); sn.set(D.n); B.build(draw); }, 'btn secondary');
    var out = ui.readout([['un', 'Số hạng cuối uₙ'], ['cap', 'Tổng một cặp đầu–cuối'], ['so', 'Số cặp'], ['ct', 'Sₙ = n(u₁ + uₙ)/2'], ['cong', 'Cộng trực tiếp'], ['kt', 'Kiểm tra']]);
    var B = GeoWidget.board2d(ui, { bbox: [-1, 40, 22, -5], axis: true, grid: true, keepAspect: false, aria: 'Các cột là các số hạng của cấp số cộng' });
    function u(k) { return st.u1 + (k - 1) * st.d; }
    function sum() { var s = 0; for (var k = 1; k <= st.n; k++) s += u(k); return s; }
    function refresh() {
      var un = u(st.n);
      out('un', 'u' + st.n + ' = ' + f(un));
      out('cap', 'u₁ + u' + st.n + ' = ' + f(st.u1 + un));
      out('so', f(st.n / 2) + ' cặp (mỗi cặp cùng tổng)');
      out('ct', f(st.n * (st.u1 + un) / 2));
      out('cong', 'S' + st.n + ' = ' + f(sum()));
      out('kt', Math.abs(sum() - st.n * (st.u1 + un) / 2) < 1e-9 ? 'Hai cách cho cùng kết quả' : 'Lệch');
    }
    function draw(board, C) {
      var lo = 0, hi = 0, k;
      for (k = 1; k <= 20; k++) { lo = Math.min(lo, u(k)); hi = Math.max(hi, u(k)); }
      var pad = Math.max(2, (hi - lo) * 0.12);
      board.setBoundingBox([-1, hi + pad, 22, lo - pad], false);
      for (k = 1; k <= st.n; k++) {
        var h = u(k), pair = (k <= st.n / 2);
        board.create('polygon', [[k - 0.4, 0], [k + 0.4, 0], [k + 0.4, h], [k - 0.4, h]], { vertices: { visible: false }, borders: { strokeColor: C.blue, strokeWidth: 1 }, fillColor: pair ? C.fillBlue : C.fillOrange, highlight: false, fixed: true });
      }
      for (k = 1; k <= st.n; k++) board.create('point', [k, u(k)], { name: '', size: 3, color: C.blue, fixed: true, highlight: false });
      board.create('text', [0, function () { return hi + pad * 0.5; }, function () { return 'S' + st.n + ' = ' + f(sum()); }], { color: C.text, fixed: true });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
