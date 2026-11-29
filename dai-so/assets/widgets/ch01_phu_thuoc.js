(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 0); };
  GeoWidget.register('ch01_phu_thuoc', function (ui, el) {
    var D = { a: 30, b: 50, n: 4 };
    var st = { a: D.a, b: D.b, n: D.n };
    var sa = ui.slider({ label: 'a: giá mỗi vé', min: 5, max: 50, step: 5, value: st.a, decimals: 0, onInput: function (v) { st.a = v; B.build(draw); } });
    var sb = ui.slider({ label: 'b: phí cố định', min: 0, max: 100, step: 10, value: st.b, decimals: 0, onInput: function (v) { st.b = v; B.build(draw); } });
    var sn = ui.slider({ label: 'n: số vé (biến độc lập)', min: 0, max: 20, step: 1, value: st.n, decimals: 0, onInput: function (v) { st.n = v; refresh(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.a = D.a; st.b = D.b; st.n = D.n; sa.set(D.a); sb.set(D.b); sn.set(D.n); B.build(draw); }, 'btn secondary');
    var out = ui.readout([['T', 'T (biến phụ thuộc)'], ['ma', 'Ý nghĩa của a'], ['mb', 'Ý nghĩa của b'], ['tab', 'n → T']]);
    var B = GeoWidget.board2d(ui, { bbox: [-1.5, 1150, 21, -120], axis: true, grid: false, keepAspect: false, aria: 'Tổng tiền T theo số vé n' });
    function T(n) { return st.a * n + st.b; }
    function refresh() {
      out('T', f(T(st.n)) + ' nghìn đồng');
      out('ma', 'mỗi vé thêm, T tăng ' + f(st.a));
      out('mb', 'T khi n = 0 là ' + f(st.b));
      out('tab', [0, 1, 2, 3].map(function (n) { return n + '→' + f(T(n)); }).join(', '));
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      for (var n = 0; n <= 20; n++) board.create('point', [n, T(n)], { name: '', size: 2, color: C.blue, fixed: true, highlight: false });
      board.create('point', [function () { return st.n; }, function () { return T(st.n); }], { name: '', size: 6, color: C.orange, fixed: true });
      board.create('text', [function () { return st.n + 0.4; }, function () { return T(st.n) + 60; }, function () { return 'n = ' + st.n + ', T = ' + f(T(st.n)); }], { color: C.text, fixed: true });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
