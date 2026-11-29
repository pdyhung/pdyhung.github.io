(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 3); };
  GeoWidget.register('ch04_cap_so_nhan', function (ui, el) {
    var D = { u1: 2, q: 1.5, n: 6 };
    var st = { u1: D.u1, q: D.q, n: D.n };
    var s1 = ui.slider({ label: 'u₁: số hạng đầu', min: -8, max: 8, step: 0.5, value: st.u1, decimals: 1, onInput: function (v) { st.u1 = v; B.build(draw); } });
    var sq = ui.slider({ label: 'q: công bội', min: -2, max: 2, step: 0.1, value: st.q, decimals: 1, onInput: function (v) { st.q = v; B.build(draw); } });
    var sn = ui.slider({ label: 'n: vị trí số hạng', min: 1, max: 10, step: 1, value: st.n, decimals: 0, onInput: function (v) { st.n = Math.round(v); B.build(draw); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.u1 = D.u1; st.q = D.q; st.n = D.n; s1.set(D.u1); sq.set(D.q); sn.set(D.n); B.build(draw); }, 'btn secondary');
    var out = ui.readout([['ct', 'Công thức tổng quát'], ['un', 'Số hạng thứ n'], ['ds', 'Các số hạng đầu'], ['ti', 'Thương hai số hạng liên tiếp'], ['th', 'Công thức truy hồi'], ['xu', 'Xu hướng']]);
    var B = GeoWidget.board2d(ui, { bbox: [-1, 10, 11, -10], axis: true, grid: true, keepAspect: false, aria: 'Các số hạng của cấp số nhân' });
    function u(k) { return st.u1 * Math.pow(st.q, k - 1); }
    function refresh() {
      out('ct', 'uₙ = ' + f(st.u1) + ' · (' + f(st.q) + ')ⁿ⁻¹');
      out('un', 'u' + st.n + ' = ' + f(u(st.n)));
      var L = []; for (var k = 1; k <= Math.min(st.n, 7); k++) L.push(f(u(k)));
      out('ds', L.join('; ') + (st.n > 7 ? '; …' : ''));
      out('ti', st.n > 1 && u(st.n - 1) !== 0 ? 'u' + st.n + ' : u' + (st.n - 1) + ' = ' + f(u(st.n) / u(st.n - 1)) + ' (luôn bằng q)' : 'không xác định (n = 1 hoặc số hạng trước bằng 0)');
      out('th', 'u₁ = ' + f(st.u1) + '; uₙ = ' + f(st.q) + ' · uₙ₋₁');
      out('xu', st.u1 === 0 || st.q === 0 ? 'mọi số hạng sau đều bằng 0' : (st.q < 0 ? 'dấu đổi luân phiên; ' : '') + (Math.abs(st.q) > 1 ? 'độ lớn tăng dần' : (Math.abs(st.q) === 1 ? 'độ lớn không đổi' : 'độ lớn giảm dần về 0')));
    }
    function draw(board, C) {
      var lo = 0, hi = 0, k;
      for (k = 1; k <= 10; k++) { lo = Math.min(lo, u(k)); hi = Math.max(hi, u(k)); }
      var pad = Math.max(1, (hi - lo) * 0.12);
      board.setBoundingBox([-1, hi + pad, 11, lo - pad], false);
      for (k = 1; k <= 10; k++) board.create('point', [k, u(k)], { name: '', size: k === st.n ? 6 : 3, color: k === st.n ? C.orange : (k < st.n ? C.blue : C.muted), fixed: true, highlight: false });
      board.create('text', [function () { return Math.min(st.n + 0.3, 7.5); }, function () { return u(st.n) + (hi - lo) * 0.06 + 0.3; }, function () { return 'u' + st.n + ' = ' + f(u(st.n)); }], { color: C.text, fixed: true });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
