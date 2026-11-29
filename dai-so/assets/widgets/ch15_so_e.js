(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  GeoWidget.register('ch15_so_e', function (ui, el) {
    var D = { P: 1000, r: 100, n: 12 }, st = { P: 1000, r: 100, n: 12 };
    var g = ui.group('Lãi kép: A = P·(1 + r/n)^(n·t), với t = 1 năm');
    var nP = ui.number({ label: 'Vốn P (nghìn đồng)', value: st.P, min: 1, max: 100000, step: 100, onChange: function (v) { st.P = v; B.build(draw); } }, g);
    var nr = ui.number({ label: 'Lãi suất năm r (%)', value: st.r, min: 1, max: 200, step: 1, onChange: function (v) { st.r = v; B.build(draw); } }, g);
    var nn = ui.number({ label: 'Số kỳ ghép lãi n trong năm', value: st.n, min: 1, max: 10000000, step: 1, onChange: function (v) { st.n = Math.max(1, Math.round(v)); B.build(draw); } }, g);
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.P = D.P; st.r = D.r; st.n = D.n; nP.value = D.P; nr.value = D.r; nn.value = D.n; B.build(draw); }, 'btn secondary');
    [1, 2, 4, 12, 365, 1000000].forEach(function (k) { ui.button(row, 'n = ' + k, function () { st.n = k; nn.value = k; B.build(draw); }, 'chip'); });
    var out = ui.readout([['A', 'Số tiền sau 1 năm (n kỳ)'], ['cont', 'Lãi liên tục P·e^r'], ['gap', 'Chênh lệch (liên tục − n kỳ)'], ['e', '(1 + 1/n)^n so với e = 2,71828…'], ['tab', 'n → (1 + 1/n)^n']]);
    var B = GeoWidget.board2d(ui, { bbox: [-0.5, 2.9, 6.5, 1.9], axis: true, grid: false, keepAspect: false, aria: 'Đồ thị (1+1/n)^n theo log10 n tiến dần đến e' });
    function G(n) { return Math.pow(1 + 1 / n, n); }
    function refresh() {
      var r = st.r / 100, A = st.P * Math.pow(1 + r / st.n, st.n), C = st.P * Math.exp(r);
      out('A', f(A, 3)); out('cont', f(C, 3)); out('gap', f(C - A, 3));
      out('e', f(G(st.n), 6) + ' (e ≈ ' + f(Math.E, 6) + ')');
      out('tab', [1, 2, 10, 100, 1000, 1000000].map(function (k) { return k + ' → ' + f(G(k), 4); }).join('; '));
    }
    function draw(board, C) {
      board.create('functiongraph', [function (x) { return G(Math.pow(10, x)); }, 0, 6.5], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      board.create('line', [[0, Math.E], [1, Math.E]], { strokeColor: C.orange, dash: 2, strokeWidth: 2, fixed: true, highlight: false });
      board.create('text', [4.3, Math.E + 0.04, 'y = e ≈ 2,71828'], { color: C.orange, fixed: true });
      board.create('point', [function () { return Math.log10(st.n); }, function () { return G(st.n); }], { name: '', size: 6, color: C.red, fixed: true });
      board.create('text', [0.1, 2.85, 'Trục hoành: log₁₀ n (n = 1, 10, 100, …)'], { color: C.muted, fixed: true });
      refresh();
    }
    B.build(draw); refresh();
    el.__debug = function () { return st; };
  });
})();
