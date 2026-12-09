/* ch04_ham_co_ban — sin, cos, eˣ, ln x: đồ thị, đạo hàm và tiếp tuyến */
(function () {
  'use strict';
  var F = function (x, d) { return GeoWidget.fmt(x, d == null ? 3 : d); };
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  var fin = function (v) { return isFinite(v) ? v : NaN; };

  var FN = {
    sin: { f: Math.sin, d: Math.cos, name: 'sin x', dn: 'cos x', lo: -6.28, hi: 6.28, x0: 1, bbox: [-7, 2.6, 7, -2.6] },
    cos: { f: Math.cos, d: function (x) { return -Math.sin(x); }, name: 'cos x', dn: '−sin x', lo: -6.28, hi: 6.28, x0: 1, bbox: [-7, 2.6, 7, -2.6] },
    exp: { f: Math.exp, d: Math.exp, name: 'eˣ', dn: 'eˣ', lo: -3, hi: 2, x0: 0.5, bbox: [-4, 8, 3, -2] },
    ln: { f: Math.log, d: function (x) { return 1 / x; }, name: 'ln x', dn: '1/x', lo: 0.1, hi: 6, x0: 2, bbox: [-1, 3.5, 7, -3.5] }
  };
  GeoWidget.register('ch04_ham_co_ban', function (ui, el) {
    var st = { fn: 'sin', x0: 1 };
    var sel = ui.select({ label: 'Hàm số', value: st.fn, options: [['sin', 'f(x) = sin x'], ['cos', 'f(x) = cos x'], ['exp', 'f(x) = eˣ'], ['ln', 'f(x) = ln x']], onChange: function (v) { st.fn = v; st.x0 = FN[v].x0; sx.set(st.x0); view(); } });
    var sx = ui.slider({ label: 'Hoành độ x₀', min: -6.28, max: 6.28, step: 0.05, value: st.x0, decimals: 2, onInput: function (v) { st.x0 = clamp(v, cur().lo, cur().hi); if (st.x0 !== v) sx.set(st.x0); place(); refresh(); } });
    var out = ui.readout([['rule', 'Công thức đạo hàm'], ['f', 'f(x₀)'], ['d', 'f′(x₀) theo công thức'], ['num', 'Thương sai phân (h = 0,0001)'], ['gap', 'Chênh lệch']]);
    var B = GeoWidget.board2d(ui, { bbox: FN.sin.bbox, axis: true, grid: true, keepAspect: false, aria: 'Đồ thị hàm cơ bản, đạo hàm của nó và tiếp tuyến' });
    var Q;
    function cur() { return FN[st.fn]; }
    function f(x) { return fin(cur().f(x)); }
    function df(x) { return fin(cur().d(x)); }
    function place() { if (Q) Q.moveTo([st.x0, 0]); }
    function refresh() {
      var x = st.x0, h = 0.0001, nm = (f(x + h) - f(x - h)) / (2 * h);
      out('rule', '(' + cur().name + ')′ = ' + cur().dn);
      out('f', F(f(x), 4)); out('d', F(df(x), 4)); out('num', F(nm, 4)); out('gap', F(Math.abs(nm - df(x)), 5));
      if (B && B.board) B.board.update();
    }
    function view() { if (B) { if (B.board) B.board.setBoundingBox(cur().bbox, false); B.build(draw); } refresh(); }
    function draw(board, C) {
      board.create('functiongraph', [f, cur().lo - 1, cur().hi + 1], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      board.create('functiongraph', [df, cur().lo - 1, cur().hi + 1], { strokeColor: C.green, strokeWidth: 2.5, dash: 2, highlight: false });
      Q = board.create('glider', [st.x0, 0, board.defaultAxes.x], { name: 'x₀', size: 5, color: C.orange, label: { offset: [6, -16] } });
      var P = board.create('point', [function () { return st.x0; }, function () { return f(st.x0); }], { name: '', size: 4, color: C.blue, fixed: true });
      var G = board.create('point', [function () { return st.x0; }, function () { return df(st.x0); }], { name: '', size: 4, color: C.green, fixed: true });
      board.create('segment', [Q, P], { strokeColor: C.blue, dash: 2, strokeWidth: 1.2, highlight: false });
      board.create('segment', [P, G], { strokeColor: C.green, dash: 2, strokeWidth: 1.2, highlight: false });
      board.create('line', [[function () { return st.x0 - 1; }, function () { return f(st.x0) - df(st.x0); }], [function () { return st.x0 + 1; }, function () { return f(st.x0) + df(st.x0); }]], { strokeColor: C.orange, strokeWidth: 2, highlight: false });
      Q.on('drag', function () { st.x0 = clamp(+Q.X().toFixed(2), cur().lo, cur().hi); sx.set(st.x0); refresh(); });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
