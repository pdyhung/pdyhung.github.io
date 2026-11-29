(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  var P = function (x) { return x < 0 ? '(' + f(x) + ')' : f(x); };
  var fin = function (v) { return isFinite(v) ? v : NaN; };
  var E = {
    a: { t: 'f(x) = √(x − 3)', f: function (x) { return Math.sqrt(x - 3); }, dom: '[3; +∞), tức x ≥ 3', bad: [3, 'x < 3'] },
    b: { t: 'f(x) = 1 / (x − 2)', f: function (x) { return 1 / (x - 2); }, dom: 'ℝ \\ {2}, tức x ≠ 2', bad: [2, 'x = 2'] },
    c: { t: 'f(x) = √(x + 1) / (x − 4)', f: function (x) { return Math.sqrt(x + 1) / (x - 4); }, dom: '[−1; +∞) \\ {4}', bad: [4, 'x < −1 hoặc x = 4'] },
    d: { t: 'f(x) = √(6 − 2x)', f: function (x) { return Math.sqrt(6 - 2 * x); }, dom: '(−∞; 3], tức x ≤ 3', bad: [3, 'x > 3'] }
  };
  GeoWidget.register('ch07_dk_xac_dinh', function (ui, el) {
    var st = { e: 'a', x: 5 };
    ui.select({ label: 'Hàm số', value: st.e, options: Object.keys(E).map(function (k) { return [k, E[k].t]; }), onChange: function (v) { st.e = v; B.build(draw); } });
    var sx = ui.slider({ label: 'Thử giá trị x', min: -4, max: 9, step: 0.5, value: st.x, decimals: 1, onInput: function (v) { st.x = v; B.build(draw); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.e = 'a'; st.x = 5; sx.set(5); el.querySelector('select').value = 'a'; B.build(draw); }, 'btn secondary');
    var out = ui.readout([['ht', 'Hàm số'], ['d', 'Tập xác định'], ['v', 'Giá trị tại x đã chọn'], ['kt', 'Tính được không?'], ['cam', 'Giá trị x bị loại']]);
    var B = GeoWidget.board2d(ui, { bbox: [-5, 6, 10, -6], axis: true, grid: true, keepAspect: false, aria: 'Đồ thị hàm số và điểm thử x' });
    function val(e, x) { return fin(e.f(x)); }
    function refresh() {
      var e = E[st.e], v = val(e, st.x);
      out('ht', e.t); out('d', e.dom); out('cam', e.bad[1]);
      out('v', isNaN(v) ? 'không xác định' : f(v));
      out('kt', isNaN(v) ? 'Không: x = ' + f(st.x) + ' nằm ngoài tập xác định' : 'Được: x = ' + f(st.x) + ' thuộc tập xác định');
    }
    function draw(board, C) {
      var e = E[st.e], v = val(e, st.x);
      board.create('functiongraph', [function (x) { return val(e, x); }], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      if (st.e === 'b' || st.e === 'c') board.create('line', [[st.e === 'b' ? 2 : 4, 0], [st.e === 'b' ? 2 : 4, 1]], { strokeColor: C.red, dash: 2, strokeWidth: 1.5, fixed: true, highlight: false });
      if (isNaN(v)) {
        board.create('point', [st.x, 0], { name: '', size: 6, color: C.red, face: 'cross', fixed: true });
        board.create('text', [st.x + 0.3, 0.8, 'không xác định'], { color: C.red, fixed: true });
      } else {
        board.create('point', [st.x, v], { name: '', size: 6, color: C.orange, fixed: true });
        board.create('text', [st.x + 0.3, v + 0.6, '(' + f(st.x) + '; ' + f(v) + ')'], { color: C.text, fixed: true });
      }
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
