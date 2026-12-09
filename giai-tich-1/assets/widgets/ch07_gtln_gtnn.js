/* ch07_gtln_gtnn — GTLN, GTNN trên đoạn [a ; b]: so sánh f tại hai đầu mút và các điểm tới hạn */
(function () {
  'use strict';
  var F = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  var qr = function (A, B, C) {
    if (Math.abs(A) < 1e-12) return Math.abs(B) < 1e-12 ? [] : [-C / B];
    var D = B * B - 4 * A * C;
    if (D < -1e-12) return [];
    if (D < 1e-12) return [-B / (2 * A)];
    var s = Math.sqrt(D);
    return [(-B - s) / (2 * A), (-B + s) / (2 * A)].sort(function (u, v) { return u - v; });
  };

  var S2 = Math.sqrt(2);
  var FN = {
    c3: { name: 'f(x) = x³/3 − x + 1', f: function (x) { return x * x * x / 3 - x + 1; }, cr: [-1, 1], bb: [-4.5, 4, 4.5, -3] },
    c4: { name: 'f(x) = x⁴/4 − x²', f: function (x) { return x * x * x * x / 4 - x * x; }, cr: [-S2, 0, S2], bb: [-4.5, 3, 4.5, -2.5] },
    sn: { name: 'f(x) = sin x', f: function (x) { return Math.sin(x); }, cr: [-Math.PI / 2, Math.PI / 2], bb: [-4.5, 2, 4.5, -2] },
    rt: { name: 'f(x) = x/(x² + 1)', f: function (x) { return x / (x * x + 1); }, cr: [-1, 1], bb: [-4.5, 1.5, 4.5, -1.5] }
  };
  GeoWidget.register('ch07_gtln_gtnn', function (ui, el) {
    var D = { fn: 'c3', lo: -2.2, hi: 1.8 };
    var st = { fn: D.fn, lo: D.lo, hi: D.hi };
    var sel = ui.select({ label: 'Hàm số', value: st.fn, options: Object.keys(FN).map(function (k) { return [k, FN[k].name]; }), onChange: function (v) { st.fn = v; view(); } });
    var sl = ui.slider({ label: 'Đầu mút trái a', min: -4, max: 3.8, step: 0.01, value: st.lo, decimals: 2, onInput: function (v) { st.lo = Math.min(v, st.hi - 0.2); sl.set(st.lo); sync(); } });
    var sr = ui.slider({ label: 'Đầu mút phải b', min: -3.8, max: 4, step: 0.01, value: st.hi, decimals: 2, onInput: function (v) { st.hi = Math.max(v, st.lo + 0.2); sr.set(st.hi); sync(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.fn = D.fn; sel.value = D.fn; st.lo = D.lo; st.hi = D.hi; sl.set(D.lo); sr.set(D.hi); view(); }, 'btn secondary');
    var out = ui.readout([['ds', 'Điểm tới hạn trong (a ; b)'], ['uv', 'Các giá trị cần so sánh'], ['mx', 'Giá trị lớn nhất'], ['mn', 'Giá trị nhỏ nhất']]);
    var Bd = GeoWidget.board2d(ui, { bbox: FN.c3.bb, axis: true, grid: true, keepAspect: false, aria: 'Đồ thị hàm số trên đoạn [a ; b], điểm cực đại và cực tiểu toàn cục' });
    var L, R;
    var fn = function () { return FN[st.fn]; };
    function cands() {
      var g = fn(), xs = [st.lo].concat(g.cr.filter(function (c) { return c > st.lo + 1e-9 && c < st.hi - 1e-9; }), [st.hi]);
      var cs = xs.map(function (x) { return { x: x, y: g.f(x) }; });
      var mx = cs[0], mn = cs[0];
      cs.forEach(function (c) { if (c.y > mx.y) mx = c; if (c.y < mn.y) mn = c; });
      return { cs: cs, mx: mx, mn: mn };
    }
    function place() { if (L) { L.moveTo([st.lo, 0]); R.moveTo([st.hi, 0]); } }
    function sync() { place(); refresh(); }
    function refresh() {
      var g = fn(), r = cands(), inn = g.cr.filter(function (c) { return c > st.lo + 1e-9 && c < st.hi - 1e-9; });
      out('ds', inn.length ? inn.map(function (c) { return F(c, 3); }).join(' ; ') : 'không có');
      out('uv', r.cs.map(function (c) { return 'f(' + F(c.x, 2) + ') = ' + F(c.y, 3); }).join(' ; '));
      out('mx', F(r.mx.y, 4) + ' tại x = ' + F(r.mx.x, 3)); out('mn', F(r.mn.y, 4) + ' tại x = ' + F(r.mn.x, 3));
      if (Bd && Bd.board) Bd.board.update();
    }
    function view() { if (Bd) { if (Bd.board) Bd.board.setBoundingBox(fn().bb, true); Bd.build(draw); } refresh(); }
    function draw(board, C) {
      var g = fn();
      board.create('functiongraph', [g.f, -4.6, 4.6], { strokeColor: C.fillBlue || C.blue, strokeWidth: 2, highlight: false, opacity: 0.45 });
      board.create('functiongraph', [g.f, function () { return st.lo; }, function () { return st.hi; }], { strokeColor: C.blue, strokeWidth: 3.5, highlight: false });
      L = board.create('glider', [st.lo, 0, board.defaultAxes.x], { name: 'a', size: 5, color: C.purple, label: { offset: [-4, -16] } });
      R = board.create('glider', [st.hi, 0, board.defaultAxes.x], { name: 'b', size: 5, color: C.purple, label: { offset: [4, -16] } });
      [L, R].forEach(function (P) { board.create('segment', [P, [function () { return P.X(); }, function () { return g.f(P.X()); }]], { strokeColor: C.purple, dash: 2, strokeWidth: 1.2, highlight: false, fixed: true }); });
      g.cr.forEach(function (c, i) { board.create('point', [function () { return c > st.lo && c < st.hi ? c : NaN; }, function () { return g.f(c); }], { name: '', size: 4, color: C.yellow, fixed: true }); });
      board.create('point', [function () { return st.lo; }, function () { return g.f(st.lo); }], { name: '', size: 4, color: C.yellow, fixed: true });
      board.create('point', [function () { return st.hi; }, function () { return g.f(st.hi); }], { name: '', size: 4, color: C.yellow, fixed: true });
      board.create('point', [function () { return cands().mx.x; }, function () { return cands().mx.y; }], { name: 'max', size: 7, color: C.red, fixed: true, label: { offset: [8, 8] } });
      board.create('point', [function () { return cands().mn.x; }, function () { return cands().mn.y; }], { name: 'min', size: 7, color: C.green, fixed: true, label: { offset: [8, -14] } });
      L.on('drag', function () { st.lo = clamp(+L.X().toFixed(2), -4, st.hi - 0.2); sl.set(st.lo); sync(); });
      R.on('drag', function () { st.hi = clamp(+R.X().toFixed(2), st.lo + 0.2, 4); sr.set(st.hi); sync(); });
      refresh();
    }
    if (Bd) Bd.build(draw);
    refresh();
    el.__debug = function () { return { st: st, c: cands() }; };
  });
})();
