(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  GeoWidget.register('ch04_cap_so_cong', function (ui, el) {
    var D = { u1: 5, d: 3, n: 8 };
    var st = { u1: D.u1, d: D.d, n: D.n };
    var s1 = ui.slider({ label: 'u₁: số hạng đầu', min: -10, max: 20, step: 1, value: st.u1, decimals: 0, onInput: function (v) { st.u1 = v; B.build(draw); } });
    var sd = ui.slider({ label: 'd: công sai', min: -5, max: 5, step: 0.5, value: st.d, decimals: 1, onInput: function (v) { st.d = v; B.build(draw); } });
    var sn = ui.slider({ label: 'n: vị trí số hạng', min: 1, max: 15, step: 1, value: st.n, decimals: 0, onInput: function (v) { st.n = Math.round(v); B.build(draw); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.u1 = D.u1; st.d = D.d; st.n = D.n; s1.set(D.u1); sd.set(D.d); sn.set(D.n); B.build(draw); }, 'btn secondary');
    var out = ui.readout([['ct', 'Công thức tổng quát'], ['un', 'Số hạng thứ n'], ['ds', 'Các số hạng đầu'], ['hieu', 'Hiệu hai số hạng liên tiếp'], ['th', 'Công thức truy hồi']]);
    var B = GeoWidget.board2d(ui, { bbox: [-1, 30, 16, -5], axis: true, grid: true, keepAspect: false, aria: 'Các số hạng của cấp số cộng là các điểm thẳng hàng' });
    function u(k) { return st.u1 + (k - 1) * st.d; }
    function refresh() {
      out('ct', 'uₙ = ' + f(st.u1) + ' + (n − 1)·(' + f(st.d) + ')');
      out('un', 'u' + st.n + ' = ' + f(u(st.n)));
      var L = []; for (var k = 1; k <= Math.min(st.n, 8); k++) L.push(f(u(k)));
      out('ds', L.join('; ') + (st.n > 8 ? '; …' : ''));
      out('hieu', st.n > 1 ? 'u' + st.n + ' − u' + (st.n - 1) + ' = ' + f(u(st.n) - u(st.n - 1)) + ' (luôn bằng d)' : 'chưa có (n = 1)');
      out('th', 'u₁ = ' + f(st.u1) + '; uₙ = uₙ₋₁ ' + (st.d < 0 ? '− ' + f(-st.d) : '+ ' + f(st.d)));
    }
    function draw(board, C) {
      var lo = 0, hi = 0, k;
      for (k = 1; k <= 15; k++) { lo = Math.min(lo, u(k)); hi = Math.max(hi, u(k)); }
      var pad = Math.max(2, (hi - lo) * 0.12);
      board.setBoundingBox([-1, hi + pad, 16, lo - pad], false);
      board.create('functiongraph', [function (x) { return u(x); }, 0.5, 15.5], { strokeColor: C.muted, dash: 2, strokeWidth: 1.5, highlight: false });
      for (k = 1; k <= 15; k++) board.create('point', [k, u(k)], { name: '', size: k === st.n ? 6 : 3, color: k === st.n ? C.orange : (k < st.n ? C.blue : C.muted), fixed: true, highlight: false });
      board.create('text', [function () { return Math.min(st.n + 0.4, 11); }, function () { return u(st.n) + (hi - lo) * 0.06 + 0.5; }, function () { return 'u' + st.n + ' = ' + f(u(st.n)); }], { color: C.text, fixed: true });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
