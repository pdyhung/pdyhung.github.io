/* ch02_doi_bien_luong_giac — x = a·sinθ: tam giác vuông tham chiếu và diện tích dưới cung tròn */
(function () {
  'use strict';
  var F = function (x, d) { return GeoWidget.fmt(x, d == null ? 3 : d); };
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  function simpson(f, a, b, n) { n = n || 600; if (a === b) return 0; var h = (b - a) / n, s = f(a) + f(b); for (var i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * f(a + i * h); return s * h / 3; }
  function region(board, top, a, b, attrs) { var c = board.create('curve', [[], []], Object.assign({ strokeWidth: 0, highlight: false, fixed: true }, attrs)); c.updateDataArray = function () { var A = a(), Bb = b(), n = 140, X = [], Y = [], i, x; for (i = 0; i <= n; i++) { x = A + (Bb - A) * i / n; X.push(x); Y.push(top(x)); } X.push(Bb); Y.push(0); X.push(A); Y.push(0); this.dataX = X; this.dataY = Y; }; return c; }
  GeoWidget.register('ch02_doi_bien_luong_giac', function (ui, el) {
    var st = { a: 3, th: 0.8 };
    var X = function () { return st.a * Math.sin(st.th); }, Y = function () { return st.a * Math.cos(st.th); };
    var sa = ui.slider({ label: 'Bán kính a', min: 1, max: 5, step: 0.1, value: st.a, decimals: 1, onInput: function (v) { st.a = v; view(); } });
    var sth = ui.slider({ label: 'Góc θ (rad)', min: 0.02, max: 1.55, step: 0.01, value: st.th, decimals: 2, onInput: function (v) { st.th = v; place(); refresh(); } });
    var out = ui.readout([['deg', 'θ (độ)'], ['x', 'x = a·sin θ'], ['y', '√(a² − x²) = a·cos θ'], ['dx', 'dx = a·cos θ dθ (hệ số của dθ)'], ['A', 'Diện tích dưới cung từ 0 đến x (số)'], ['Af', 'a²θ/2 + x·√(a² − x²)/2'], ['d', 'Chênh lệch']]);
    var B = GeoWidget.board2d(ui, { bbox: [-1, 5.8, 6.4, -1], axis: true, grid: true, keepAspect: true, aria: 'Một phần tư đường tròn, tam giác vuông với x = a sin θ' });
    var P, Q;
    function place() { if (P) { P.moveTo([X(), Y()]); Q.moveTo([X(), 0]); } }
    function refresh() {
      var x = X(), y = Y(), A = simpson(function (t) { return Math.sqrt(Math.max(0, st.a * st.a - t * t)); }, 0, x, 400);
      out('deg', F(st.th * 180 / Math.PI, 2) + '°'); out('x', F(x, 4)); out('y', F(y, 4)); out('dx', F(y, 4));
      var Af = st.a * st.a * st.th / 2 + x * y / 2;
      out('A', F(A, 5)); out('Af', F(Af, 5)); out('d', F(Math.abs(A - Af), 6));
      if (B && B.board) B.board.update();
    }
    function view() { if (B) B.build(draw); refresh(); }
    function draw(board, C) {
      var O = board.create('point', [0, 0], { name: 'O', size: 3, color: C.muted, fixed: true, label: { offset: [-14, -14] } });
      board.create('curve', [function (t) { return st.a * Math.cos(t); }, function (t) { return st.a * Math.sin(t); }, 0, Math.PI / 2], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      P = board.create('point', [X(), Y()], { name: 'P', size: 5, color: C.orange, label: { offset: [6, 6] }, showInfobox: false });
      Q = board.create('point', [X(), 0], { name: 'Q', size: 3, color: C.green, fixed: true, label: { offset: [2, -16] } });
      board.create('segment', [O, Q], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      board.create('segment', [Q, P], { strokeColor: C.green, strokeWidth: 3, highlight: false });
      board.create('segment', [O, P], { strokeColor: C.orange, strokeWidth: 3, highlight: false });
      board.create('text', [function () { return X() / 2 - 0.1; }, function () { return -0.5; }, 'x = a sin θ'], { color: C.blue, fontSize: 12, fixed: true });
      board.create('text', [function () { return X() + 0.1; }, function () { return Y() / 2; }, '√(a²−x²)'], { color: C.green, fontSize: 12, fixed: true });
      board.create('text', [function () { return X() / 2 - 1.3; }, function () { return Y() / 2 + 0.15; }, 'a'], { color: C.orange, fontSize: 13, fixed: true });
      board.create('angle', [O, P, Q], { radius: 0.7, name: 'θ', fillColor: C.fillOrange, strokeColor: C.orange });
      region(board, function (t) { return Math.sqrt(Math.max(0, st.a * st.a - t * t)); }, function () { return 0; }, function () { return X(); }, { fillColor: C.green, fillOpacity: 0.25 });
      P.on('drag', function () {
        var th = Math.atan2(P.X(), P.Y()); st.th = clamp(th, 0.02, 1.55); sth.set(st.th); P.moveTo([X(), Y()]); Q.moveTo([X(), 0]); refresh();
      });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
