(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 3); };
  GeoWidget.register('ch22_binh_phuong', function (ui, el) {

    var D = { n: 5 };
    var st = { n: D.n };
    var sn = ui.slider({ label: 'n: số số chính phương', min: 1, max: 12, step: 1, value: st.n, decimals: 0, onInput: function (v) { st.n = Math.round(v); B.build(draw); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.n = D.n; sn.set(D.n); D.n; B.build(draw); }, 'btn secondary');
    var out = ui.readout([['ds', 'Các số hạng 1², 2², …'], ['tt', 'Cộng trực tiếp'], ['ct', 'n(n+1)(2n+1)/6'], ['kt', 'Kiểm tra'], ['cb', 'Bước quy nạp']]);
    var B = GeoWidget.board2d(ui, { bbox: [-1, 160, 13, -10], axis: true, grid: true, keepAspect: false, aria: 'Các cột k bình phương và tổng riêng' });
    function S(n) { var s = 0; for (var k = 1; k <= n; k++) s += k * k; return s; }
    function refresh() {
      var L = [], k; for (k = 1; k <= Math.min(st.n, 6); k++) L.push(String(k * k));
      var fo = st.n * (st.n + 1) * (2 * st.n + 1) / 6;
      out('ds', L.join(' + ') + (st.n > 6 ? ' + …' : ''));
      out('tt', 'S' + st.n + ' = ' + S(st.n));
      out('ct', f(fo));
      out('kt', S(st.n) === fo ? 'Hai cách bằng nhau' : 'Lệch');
      out('cb', st.n >= 2 ? 'S' + st.n + ' = S' + (st.n - 1) + ' + ' + st.n + '² = ' + S(st.n - 1) + ' + ' + st.n * st.n : 'S₁ = 1 (bước cơ sở)');
    }
    function draw(board, C) {
      for (var k = 1; k <= 12; k++) {
        var on = k <= st.n;
        board.create('polygon', [[k - 0.35, 0], [k + 0.35, 0], [k + 0.35, k * k], [k - 0.35, k * k]], { vertices: { visible: false }, borders: { strokeColor: on ? C.blue : C.muted, strokeWidth: 1 }, fillColor: on ? C.fillBlue : 'none', fillOpacity: on ? 0.5 : 0, highlight: false, fixed: true });
        board.create('point', [k, S(k)], { name: '', size: k === st.n ? 6 : 3, color: k === st.n ? C.orange : C.green, fixed: true, highlight: false });
      }
      board.create('text', [0, 150, function () { return 'Cột: k². Chấm: tổng riêng Sₖ. S' + st.n + ' = ' + S(st.n); }], { color: C.text, fixed: true });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
