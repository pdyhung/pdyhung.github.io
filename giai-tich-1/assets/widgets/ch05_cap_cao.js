/* ch05_cap_cao — f, f′, f″, f‴ của đa thức bậc ba f(x) = ax³ + bx² + cx + d */
(function () {
  'use strict';
  var F = function (x, d) { return GeoWidget.fmt(x, d == null ? 3 : d); };
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  var nd = function (fn, x) { var h = 1e-6; return (fn(x + h) - fn(x - h)) / (2 * h); };

  GeoWidget.register('ch05_cap_cao', function (ui, el) {
    var D = { a: 0.5, b: 0, c: -1.5, d: 0, x: 1.5 };
    var st = { a: D.a, b: D.b, c: D.c, d: D.d, x: D.x, s1: true, s2: true };
    var grp = ui.group('Hệ số của f(x) = ax³ + bx² + cx + d');
    var inp = {};
    ['a', 'b', 'c', 'd'].forEach(function (k) { inp[k] = ui.number({ label: k, value: st[k], min: -3, max: 3, step: 0.1, onChange: function (v) { st[k] = v; view(); } }, grp); });
    var sx = ui.slider({ label: 'Hoành độ x', min: -4, max: 4, step: 0.01, value: st.x, decimals: 2, onInput: function (v) { st.x = v; place(); refresh(); } });
    ui.checkbox('Vẽ f′ (cam)', st.s1, function (v) { st.s1 = v; view(); });
    ui.checkbox('Vẽ f″ (lục)', st.s2, function (v) { st.s2 = v; view(); });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { ['a', 'b', 'c', 'd'].forEach(function (k) { st[k] = D[k]; inp[k].value = D[k]; }); st.x = D.x; sx.set(st.x); view(); }, 'btn secondary');
    var out = ui.readout([['f', 'f(x)'], ['f1', 'f′(x) = 3ax² + 2bx + c'], ['f2', 'f″(x) = 6ax + 2b'], ['f3', 'f‴(x) = 6a'], ['f4', 'f⁗(x)'], ['cc', 'Dáng đồ thị tại x'], ['ip', 'f″ đổi dấu tại x =']]);
    var B = GeoWidget.board2d(ui, { bbox: [-4.5, 10, 4.5, -10], axis: true, grid: true, keepAspect: false, aria: 'Đồ thị đa thức bậc ba cùng đạo hàm cấp một và cấp hai' });
    var Q;
    function f0(x) { return ((st.a * x + st.b) * x + st.c) * x + st.d; }
    function f1(x) { return (3 * st.a * x + 2 * st.b) * x + st.c; }
    function f2(x) { return 6 * st.a * x + 2 * st.b; }
    function place() { if (Q) Q.moveTo([st.x, 0]); }
    function refresh() {
      var x = st.x, v2 = f2(x);
      out('f', F(f0(x), 4)); out('f1', F(f1(x), 4)); out('f2', F(v2, 4)); out('f3', F(6 * st.a, 4)); out('f4', '0');
      out('cc', Math.abs(v2) < 1e-9 ? 'f″ = 0: có thể là điểm uốn' : v2 > 0 ? 'f″ > 0: cong lên (lõm)' : 'f″ < 0: cong xuống (lồi)');
      out('ip', Math.abs(st.a) < 1e-9 ? 'không có (a = 0)' : F(-st.b / (3 * st.a), 3));
      if (B && B.board) B.board.update();
    }
    function view() { if (B) B.build(draw); refresh(); }
    function draw(board, C) {
      board.create('functiongraph', [f0, -6, 6], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      if (st.s1) board.create('functiongraph', [f1, -6, 6], { strokeColor: C.orange, strokeWidth: 2.2, dash: 2, highlight: false });
      if (st.s2) board.create('functiongraph', [f2, -6, 6], { strokeColor: C.green, strokeWidth: 2.2, dash: 3, highlight: false });
      Q = board.create('glider', [st.x, 0, board.defaultAxes.x], { name: 'x', size: 5, color: C.purple, label: { offset: [4, -16] } });
      var P = board.create('point', [function () { return Q.X(); }, function () { return f0(Q.X()); }], { name: '', size: 4, color: C.blue, fixed: true });
      board.create('segment', [Q, P], { strokeColor: C.purple, dash: 2, strokeWidth: 1.2, highlight: false });
      board.create('line', [P, [function () { return Q.X() + 1; }, function () { return P.Y() + f1(Q.X()); }]], { strokeColor: C.yellow, strokeWidth: 1.8, highlight: false });
      if (Math.abs(st.a) > 1e-9) { var xi = -st.b / (3 * st.a); board.create('point', [xi, f0(xi)], { name: 'U', size: 4, color: C.red, fixed: true, label: { offset: [6, 8] } }); }
      Q.on('drag', function () { st.x = Math.round(Q.X() * 100) / 100; sx.set(st.x); refresh(); });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
