(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  GeoWidget.register('ch11_tron_duong', function (ui, el) {
    var D = { r: 5, m: 1, n: 1 }, st = { r: 5, m: 1, n: 1 }, S = {};
    function mk(k, l, mn, mx, stp, dec) { S[k] = ui.slider({ label: l, min: mn, max: mx, step: stp, value: st[k], decimals: dec, onInput: function (v) { st[k] = v; B.build(draw); } }); }
    mk('r', 'Bán kính r của x² + y² = r²', 1, 7, 0.5, 1); mk('m', 'Đường thẳng y = mx + n: m', -4, 4, 0.5, 1); mk('n', 'n', -9, 9, 0.5, 1);
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { Object.keys(D).forEach(function (k) { st[k] = D[k]; S[k].set(D[k]); }); B.build(draw); }, 'btn secondary');
    var out = ui.readout([['sys', 'Hệ phương trình'], ['pt', 'Thế y vào đường tròn'], ['dl', 'Δ'], ['so', 'Vị trí tương đối'], ['p1', 'Nghiệm (x; y)'], ['dist', 'Khoảng cách từ O đến đường thẳng']]);
    var B = GeoWidget.board2d(ui, { bbox: [-9, 9, 9, -9], axis: true, grid: true, aria: 'Đường tròn tâm O và đường thẳng, các giao điểm là nghiệm của hệ' });
    function sols() {
      var A = 1 + st.m * st.m, Bq = 2 * st.m * st.n, Cq = st.n * st.n - st.r * st.r, d = Bq * Bq - 4 * A * Cq;
      var xs = d < -1e-9 ? [] : Math.abs(d) < 1e-9 ? [-Bq / (2 * A)] : [(-Bq - Math.sqrt(d)) / (2 * A), (-Bq + Math.sqrt(d)) / (2 * A)];
      return { A: A, B: Bq, C: Cq, d: d, xs: xs };
    }
    function refresh() {
      var s = sols();
      out('sys', 'x² + y² = ' + f(st.r * st.r) + ' và y = ' + f(st.m) + 'x + ' + f(st.n));
      out('pt', f(s.A) + 'x² + ' + f(s.B) + 'x + ' + f(s.C) + ' = 0');
      out('dl', f(s.d));
      out('so', s.xs.length === 0 ? 'không cắt: hệ vô nghiệm' : s.xs.length === 1 ? 'tiếp xúc: 1 nghiệm' : 'cắt tại 2 điểm: 2 nghiệm');
      out('p1', s.xs.length ? s.xs.map(function (x) { return '(' + f(x) + '; ' + f(st.m * x + st.n) + ')'; }).join(' và ') : 'không có');
      out('dist', f(Math.abs(st.n) / Math.sqrt(1 + st.m * st.m)) + ' (so với r = ' + f(st.r, 1) + ')');
    }
    function draw(board, C) {
      board.create('circle', [[0, 0], st.r], { strokeColor: C.blue, strokeWidth: 3, fillColor: C.fillBlue, highlight: false, fixed: true });
      board.create('functiongraph', [function (x) { return st.m * x + st.n; }], { strokeColor: C.orange, strokeWidth: 3, highlight: false });
      sols().xs.forEach(function (x) {
        var y = st.m * x + st.n;
        board.create('point', [x, y], { name: '', size: 6, color: C.green, fixed: true });
        board.create('text', [x + 0.3, y + 0.5, '(' + f(x) + '; ' + f(y) + ')'], { color: C.text, fixed: true });
      });
      refresh();
    }
    B.build(draw); refresh();
    el.__debug = function () { return st; };
  });
})();
