(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 3); };
  GeoWidget.register('ch22_nhan_vo_han', function (ui, el) {

    var D = { a: 4, q: 0.5, n: 6 };
    var st = { a: D.a, q: D.q, n: D.n };
    var sa = ui.slider({ label: 'a₁: số hạng đầu', min: -8, max: 10, step: 1, value: st.a, decimals: 0, onInput: function (v) { st.a = v; B.build(draw); } });
    var sq = ui.slider({ label: 'q: công bội', min: -1.5, max: 1.5, step: 0.05, value: st.q, decimals: 2, onInput: function (v) { st.q = Math.round(v * 100) / 100; B.build(draw); } });
    var sn = ui.slider({ label: 'n: số số hạng đã cộng', min: 1, max: 20, step: 1, value: st.n, decimals: 0, onInput: function (v) { st.n = Math.round(v); B.build(draw); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.a = D.a; st.q = D.q; st.n = D.n; sa.set(D.a); sq.set(D.q); sn.set(D.n); D.a; D.q; D.n; B.build(draw); }, 'btn secondary');
    var out = ui.readout([['sn', 'Tổng riêng Sₙ'], ['kl', '|q| < 1 ?'], ['lim', 'a₁/(1 − q)'], ['gap', 'Sai lệch so với a₁/(1−q)'], ['kq', 'Kết luận']]);
    var B = GeoWidget.board2d(ui, { bbox: [-1, 40, 21, -5], axis: true, grid: true, keepAspect: false, aria: 'Tổng riêng của chuỗi nhân vô hạn' });
    function Y(n) { var s = 0, t = st.a; for (var k = 1; k <= n; k++) { s += t; t *= st.q; } return s; }
    function conv() { return Math.abs(st.q) < 1; }
    function lim() { return st.a / (1 - st.q); }
    function refresh() {
      out('sn', 'S' + st.n + ' = ' + f(Y(st.n)));
      out('kl', conv() ? 'Đúng' : 'Sai');
      out('lim', conv() ? f(lim()) : 'không có nghĩa (chuỗi không hội tụ)');
      out('gap', conv() ? f(Math.abs(Y(st.n) - lim())) : '—');
      out('kq', conv() ? 'Hội tụ, tổng = ' + f(lim()) : 'Phân kỳ');
    }
    function draw(board, C) {
      var lo = 0, hi = 0, k;
      for (k = 1; k <= 20; k++) { var v = Math.max(-1e4, Math.min(1e4, Y(k))); lo = Math.min(lo, v); hi = Math.max(hi, v); }
      if (conv()) { lo = Math.min(lo, lim()); hi = Math.max(hi, lim()); }
      var pad = Math.max(1, (hi - lo) * 0.15);
      board.setBoundingBox([-1, hi + pad, 21, lo - pad], false);
      if (conv()) board.create('line', [[0, lim()], [1, lim()]], { strokeColor: C.green, dash: 2, strokeWidth: 2, highlight: false, fixed: true });
      for (k = 1; k <= 20; k++) board.create('point', [k, Y(k)], { name: '', size: k === st.n ? 6 : 3, color: k === st.n ? C.orange : (k < st.n ? C.blue : C.muted), fixed: true, highlight: false });
      board.create('text', [0, function () { return hi + pad * 0.5; }, function () { return conv() ? 'Đường nét đứt: giới hạn ' + f(lim()) : 'Phân kỳ: Sₙ không tiến về một số'; }], { color: C.text, fixed: true });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
