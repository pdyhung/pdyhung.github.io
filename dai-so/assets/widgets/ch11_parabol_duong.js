(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  GeoWidget.register('ch11_parabol_duong', function (ui, el) {
    var D = { a: 1, b: -4, c: 3, m: 1, n: -1 }, st = { a: 1, b: -4, c: 3, m: 1, n: -1 }, S = {};
    function mk(k, l, mn, mx, stp, dec) { S[k] = ui.slider({ label: l, min: mn, max: mx, step: stp, value: st[k], decimals: dec, onInput: function (v) { st[k] = v; B.build(draw); } }); }
    mk('a', 'Parabol: a', -3, 3, 0.25, 2); mk('b', 'b', -8, 8, 0.5, 1); mk('c', 'c', -8, 8, 0.5, 1);
    mk('m', 'Đường thẳng: hệ số góc m', -5, 5, 0.5, 1); mk('n', 'tung độ gốc n', -10, 10, 0.5, 1);
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { Object.keys(D).forEach(function (k) { st[k] = D[k]; S[k].set(D[k]); }); B.build(draw); }, 'btn secondary');
    var out = ui.readout([['sys', 'Hệ phương trình'], ['pt', 'Phương trình hoành độ'], ['dl', 'Δ'], ['so', 'Số nghiệm của hệ'], ['p1', 'Nghiệm / giao điểm']]);
    var B = GeoWidget.board2d(ui, { bbox: [-8, 12, 8, -12], axis: true, grid: true, keepAspect: false, aria: 'Parabol và đường thẳng, các giao điểm là nghiệm của hệ' });
    function P(x) { return st.a * x * x + st.b * x + st.c; }
    function L(x) { return st.m * x + st.n; }
    function sols() {
      var A = st.a, Bq = st.b - st.m, Cq = st.c - st.n, xs;
      if (Math.abs(A) < 1e-9) xs = Math.abs(Bq) < 1e-9 ? [] : [-Cq / Bq];
      else { var d = Bq * Bq - 4 * A * Cq; xs = d < -1e-9 ? [] : Math.abs(d) < 1e-9 ? [-Bq / (2 * A)] : [(-Bq - Math.sqrt(d)) / (2 * A), (-Bq + Math.sqrt(d)) / (2 * A)]; }
      return { xs: xs.sort(function (p, q) { return p - q; }), d: Bq * Bq - 4 * A * Cq, A: A, B: Bq, C: Cq };
    }
    function refresh() {
      var s = sols();
      out('sys', 'y = ' + f(st.a) + 'x² + ' + f(st.b) + 'x + ' + f(st.c) + ' và y = ' + f(st.m) + 'x + ' + f(st.n));
      out('pt', f(s.A) + 'x² + ' + f(s.B) + 'x + ' + f(s.C) + ' = 0');
      out('dl', Math.abs(s.A) < 1e-9 ? '(a = 0, phương trình bậc nhất)' : f(s.d));
      out('so', s.xs.length === 0 ? 'vô nghiệm (đồ thị không cắt nhau)' : s.xs.length === 1 ? '1 nghiệm (tiếp xúc hoặc cắt một điểm)' : '2 nghiệm');
      out('p1', s.xs.length ? s.xs.map(function (x) { return '(' + f(x) + '; ' + f(L(x)) + ')'; }).join(' và ') : 'không có');
    }
    function draw(board, C) {
      board.create('functiongraph', [P], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      board.create('functiongraph', [L], { strokeColor: C.orange, strokeWidth: 3, highlight: false });
      sols().xs.forEach(function (x) {
        board.create('point', [x, L(x)], { name: '', size: 6, color: C.green, fixed: true });
        board.create('text', [x + 0.3, L(x) + 0.8, '(' + f(x) + '; ' + f(L(x)) + ')'], { color: C.text, fixed: true });
      });
      refresh();
    }
    B.build(draw); refresh();
    el.__debug = function () { return st; };
  });
})();
