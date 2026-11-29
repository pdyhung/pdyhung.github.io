(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  var E = {
    a: { t: 'A = x', f: function (x) { return x; } },
    b: { t: 'A = x − 3', f: function (x) { return x - 3; } },
    c: { t: 'A = 2x + 1', f: function (x) { return 2 * x + 1; } },
    d: { t: 'A = 1 − x', f: function (x) { return 1 - x; } }
  };
  GeoWidget.register('ch14_tri_tuyet_doi', function (ui, el) {
    var st = { e: 'b', x: -2 };
    ui.select({ label: 'Biểu thức A', value: st.e, options: Object.keys(E).map(function (k) { return [k, E[k].t]; }), onChange: function (v) { st.e = v; B.build(draw); } });
    var sx = ui.slider({ label: 'Giá trị x', min: -6, max: 6, step: 0.5, value: st.x, decimals: 1, onInput: function (v) { st.x = v; B.build(draw); } });
    var out = ui.readout([['A', 'A'], ['A2', 'A²'], ['r', '√(A²)'], ['abs', '|A|'], ['sgn', 'Dấu của A'], ['kl', 'Kết luận']]);
    var B = GeoWidget.board2d(ui, { bbox: [-7, 8, 7, -8], axis: true, grid: true, aria: 'Đồ thị y = A và y = căn của A bình phương' });
    function refresh() {
      var A = E[st.e].f(st.x);
      out('A', f(A, 2)); out('A2', f(A * A, 2)); out('r', f(Math.sqrt(A * A), 2)); out('abs', f(Math.abs(A), 2));
      out('sgn', A > 0 ? 'dương' : A < 0 ? 'âm' : 'bằng 0');
      out('kl', A >= 0 ? '√(A²) = A (A ≥ 0)' : '√(A²) = −A = ' + f(-A, 2) + ' (A < 0)');
    }
    function draw(board, C) {
      var fn = E[st.e].f;
      board.create('functiongraph', [fn, -7, 7], { strokeColor: C.blue, strokeWidth: 2, dash: 2, highlight: false });
      board.create('functiongraph', [function (x) { return Math.sqrt(fn(x) * fn(x)); }, -7, 7], { strokeColor: C.orange, strokeWidth: 3, highlight: false });
      board.create('point', [function () { return st.x; }, function () { return Math.sqrt(fn(st.x) * fn(st.x)); }], { name: '', size: 5, color: C.orange, fixed: true });
      board.create('point', [function () { return st.x; }, function () { return fn(st.x); }], { name: '', size: 5, color: C.blue, fixed: true });
      board.create('text', [-6.5, 7, 'Xanh nét đứt: y = A · Cam: y = √(A²) = |A|'], { color: C.text, fixed: true });
      refresh();
    }
    B.build(draw); refresh();
    el.__debug = function () { return st; };
  });
})();
