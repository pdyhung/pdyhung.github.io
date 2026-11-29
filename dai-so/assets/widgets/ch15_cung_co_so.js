(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  GeoWidget.register('ch15_cung_co_so', function (ui, el) {
    var D = { b: 2, m: 2, n: 1, k: 7 }, st = { b: 2, m: 2, n: 1, k: 7 }, N = {};
    var g = ui.group('Phương trình b^(m·x + n) = b^k');
    function mk(key, label, mn, mx, stp) { N[key] = ui.number({ label: label, value: st[key], min: mn, max: mx, step: stp, onChange: function (v) { st[key] = v; B.build(draw); } }, g); }
    mk('b', 'Cơ số b (b > 0, b ≠ 1)', 0.2, 10, 0.5); mk('m', 'Hệ số m (m ≠ 0)', -6, 6, 1); mk('n', 'Hằng số n', -10, 10, 1); mk('k', 'Số mũ vế phải k', -10, 10, 1);
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { Object.keys(D).forEach(function (q) { st[q] = D[q]; N[q].value = D[q]; }); B.build(draw); }, 'btn secondary');
    var out = ui.readout([['eq', 'Phương trình'], ['rule', 'Cùng cơ số ⇒ so sánh số mũ'], ['sol', 'Nghiệm x'], ['L', 'Vế trái tại nghiệm'], ['R', 'Vế phải'], ['tab', 'Bảng x → b^(mx+n)']]);
    var B = GeoWidget.board2d(ui, { bbox: [-6, 24, 8, -4], axis: true, grid: true, keepAspect: false, aria: 'Đồ thị y = b^(mx+n) và đường ngang y = b^k, giao điểm cho nghiệm' });
    function ok() { return st.b > 0 && Math.abs(st.b - 1) > 1e-9 && Math.abs(st.m) > 1e-9; }
    function L(x) { return Math.pow(st.b, st.m * x + st.n); }
    function refresh() {
      out('eq', f(st.b) + '^(' + f(st.m, 0) + 'x + ' + f(st.n, 0) + ') = ' + f(st.b) + '^' + f(st.k, 0));
      if (!ok()) { ['rule', 'sol', 'L', 'R', 'tab'].forEach(function (q) { out(q, 'cần b > 0, b ≠ 1, m ≠ 0'); }); return; }
      var x = (st.k - st.n) / st.m;
      out('rule', f(st.m, 0) + 'x + ' + f(st.n, 0) + ' = ' + f(st.k, 0));
      out('sol', 'x = ' + f(x, 3)); out('L', f(L(x), 4)); out('R', f(Math.pow(st.b, st.k), 4));
      out('tab', [-1, 0, 1, 2, 3].map(function (t) { return t + '→' + f(L(t), 2); }).join('; '));
    }
    function draw(board, C) {
      board.create('functiongraph', [L], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      var yk = Math.pow(st.b, st.k);
      board.create('line', [[0, yk], [1, yk]], { strokeColor: C.orange, strokeWidth: 2.5, fixed: true, highlight: false });
      if (ok()) { var x = (st.k - st.n) / st.m; board.create('point', [x, yk], { name: '', size: 6, color: C.red, fixed: true });
        board.create('text', [x + 0.3, yk + 1.2, 'x = ' + f(x, 2)], { color: C.red, fixed: true }); }
      refresh();
    }
    B.build(draw); refresh();
    el.__debug = function () { return st; };
  });
})();
