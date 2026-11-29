(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 3); };
  GeoWidget.register('ch22_tong_rieng', function (ui, el) {

    var E = {
      a: { t: 'Sₙ = n² + 2n', f: function (n) { return n * n + 2 * n; }, an: 'aₙ = 2n + 1' },
      b: { t: 'Sₙ = 3n² − n', f: function (n) { return 3 * n * n - n; }, an: 'aₙ = 6n − 4' },
      c: { t: 'Sₙ = 2ⁿ − 1', f: function (n) { return Math.pow(2, n) - 1; }, an: 'aₙ = 2ⁿ⁻¹' }
    };
    var D = { e: 'a', n: 5 };
    var st = { e: D.e, n: D.n };
    ui.select({ label: 'Tổng riêng Sₙ', value: st.e, options: Object.keys(E).map(function (k) { return [k, E[k].t]; }), onChange: function (v) { st.e = v; B.build(draw); } });
    var sn = ui.slider({ label: 'n', min: 2, max: 12, step: 1, value: st.n, decimals: 0, onInput: function (v) { st.n = Math.round(v); B.build(draw); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.e = D.e; st.n = D.n; el.querySelector('select').value = D.e; sn.set(D.n); D.e; D.n; B.build(draw); }, 'btn secondary');
    var out = ui.readout([['sn', 'Sₙ'], ['sp', 'Sₙ₋₁'], ['an', 'aₙ = Sₙ − Sₙ₋₁'], ['ct', 'Công thức aₙ (n ≥ 2)'], ['a1', 'a₁ = S₁']]);
    var B = GeoWidget.board2d(ui, { bbox: [-1, 40, 13, -5], axis: true, grid: true, keepAspect: false, aria: 'Tổng riêng và số hạng' });
    function refresh() {
      var S = E[st.e].f;
      out('sn', 'S' + st.n + ' = ' + f(S(st.n)));
      out('sp', 'S' + (st.n - 1) + ' = ' + f(S(st.n - 1)));
      out('an', 'a' + st.n + ' = ' + f(S(st.n) - S(st.n - 1)));
      out('ct', E[st.e].an);
      out('a1', f(S(1)));
    }
    function draw(board, C) {
      var S = E[st.e].f, hi = 0, k;
      for (k = 1; k <= 12; k++) hi = Math.max(hi, S(k));
      board.setBoundingBox([-1, hi * 1.15 + 2, 13, -hi * 0.1 - 1], false);
      for (k = 1; k <= 12; k++) board.create('point', [k, S(k)], { name: '', size: k === st.n || k === st.n - 1 ? 6 : 3, color: k === st.n ? C.orange : (k === st.n - 1 ? C.green : C.blue), fixed: true, highlight: false });
      board.create('text', [0, function () { return hi * 1.08 + 1; }, function () { return 'aₙ = Sₙ − Sₙ₋₁ = ' + f(S(st.n) - S(st.n - 1)); }], { color: C.text, fixed: true });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
