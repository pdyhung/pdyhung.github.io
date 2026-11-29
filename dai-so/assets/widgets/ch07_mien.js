(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  var P = function (x) { return x < 0 ? '(' + f(x) + ')' : f(x); };
  var fin = function (v) { return isFinite(v) ? v : NaN; };
  var E = {
    a: { t: 'f(x) = x² − 2x', f: function (x) { return x * x - 2 * x; }, crit: [1], lo: -Infinity },
    b: { t: 'f(x) = 4 − x²', f: function (x) { return 4 - x * x; }, crit: [0], lo: -Infinity },
    c: { t: 'f(x) = √x', f: function (x) { return Math.sqrt(x); }, crit: [], lo: 0 },
    d: { t: 'f(x) = 2x − 1', f: function (x) { return 2 * x - 1; }, crit: [], lo: -Infinity }
  };
  function analyse(st) {
    var e = E[st.e], a = Math.min(st.a, st.b), b = Math.max(st.a, st.b), note = '';
    if (a < e.lo) { a = e.lo; note = ' (đã cắt về x ≥ 0 vì √x chỉ xác định khi x ≥ 0)'; }
    if (b < a) b = a;
    var xs = [a, b].concat(e.crit.filter(function (c) { return c > a && c < b; }));
    for (var i = 0; i <= 600; i++) xs.push(a + (b - a) * i / 600);
    var ys = xs.map(e.f);
    return { a: a, b: b, ymin: Math.min.apply(null, ys), ymax: Math.max.apply(null, ys), note: note };
  }
  GeoWidget.register('ch07_mien', function (ui, el) {
    var st = { e: 'a', a: -1, b: 3 };
    ui.select({ label: 'Hàm số', value: st.e, options: Object.keys(E).map(function (k) { return [k, E[k].t]; }), onChange: function (v) { st.e = v; B.build(draw); } });
    var sa = ui.slider({ label: 'Đầu mút trái a', min: -6, max: 6, step: 0.5, value: st.a, decimals: 1, onInput: function (v) { st.a = v; B.build(draw); } });
    var sb = ui.slider({ label: 'Đầu mút phải b', min: -6, max: 6, step: 0.5, value: st.b, decimals: 1, onInput: function (v) { st.b = v; B.build(draw); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.e = 'a'; st.a = -1; st.b = 3; sa.set(-1); sb.set(3); el.querySelector('select').value = 'a'; B.build(draw); }, 'btn secondary');
    var out = ui.readout([['ht', 'Hàm số'], ['d', 'Tập xác định đang xét'], ['min', 'Giá trị nhỏ nhất'], ['max', 'Giá trị lớn nhất'], ['r', 'Tập giá trị']]);
    var B = GeoWidget.board2d(ui, { bbox: [-7, 9, 7, -5], axis: true, grid: true, keepAspect: false, aria: 'Đồ thị hàm số với đoạn tập xác định và tập giá trị' });
    function refresh() {
      var e = E[st.e], A = analyse(st);
      out('ht', e.t); out('d', '[' + f(A.a, 1) + '; ' + f(A.b, 1) + ']' + A.note);
      out('min', f(A.ymin)); out('max', f(A.ymax));
      out('r', '[' + f(A.ymin) + '; ' + f(A.ymax) + ']');
    }
    function draw(board, C) {
      var e = E[st.e], A = analyse(st);
      board.create('functiongraph', [e.f], { strokeColor: C.muted, strokeWidth: 2, highlight: false });
      board.create('functiongraph', [e.f, A.a, A.b], { strokeColor: C.blue, strokeWidth: 4, highlight: false });
      board.create('segment', [[A.a, 0], [A.b, 0]], { strokeColor: C.orange, strokeWidth: 7, fixed: true, highlight: false });
      board.create('segment', [[0, A.ymin], [0, A.ymax]], { strokeColor: C.green, strokeWidth: 7, fixed: true, highlight: false });
      [A.a, A.b].forEach(function (x) { board.create('point', [x, e.f(x)], { name: '', size: 4, color: C.blue, fixed: true, highlight: false }); });
      board.create('text', [A.b + 0.2, 0.5, 'D'], { color: C.orange, fixed: true });
      board.create('text', [0.2, A.ymax + 0.4, 'T'], { color: C.green, fixed: true });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
