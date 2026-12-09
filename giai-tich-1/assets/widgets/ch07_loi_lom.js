/* ch07_loi_lom — tính lồi, lõm và điểm uốn của f(x) = ax³ + bx² + cx + d */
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

  GeoWidget.register('ch07_loi_lom', function (ui, el) {
    var D = { a: 0.15, b: -0.45, c: 0, d: 0, x: 3 };
    var st = { a: D.a, b: D.b, c: D.c, d: D.d, x: D.x };
    var S = {};
    S.a = ui.slider({ label: 'Hệ số a (x³)', min: -1, max: 1, step: 0.01, value: st.a, decimals: 2, onInput: function (v) { st.a = v; view(); } });
    S.b = ui.slider({ label: 'Hệ số b (x²)', min: -3, max: 3, step: 0.01, value: st.b, decimals: 2, onInput: function (v) { st.b = v; view(); } });
    S.c = ui.slider({ label: 'Hệ số c (x)', min: -3, max: 3, step: 0.01, value: st.c, decimals: 2, onInput: function (v) { st.c = v; view(); } });
    S.d = ui.slider({ label: 'Hệ số d', min: -4, max: 4, step: 0.01, value: st.d, decimals: 2, onInput: function (v) { st.d = v; view(); } });
    var sx = ui.slider({ label: 'Điểm xét x (kéo điểm P trên đồ thị)', min: -4.5, max: 4.5, step: 0.01, value: st.x, decimals: 2, onInput: function (v) { st.x = v; place(); refresh(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { ['a', 'b', 'c', 'd'].forEach(function (k) { st[k] = D[k]; S[k].set(D[k]); }); st.x = D.x; sx.set(D.x); view(); }, 'btn secondary');
    var out = ui.readout([['p', 'Điểm P (x ; f(x))'], ['d1', 'f′(x)'], ['d2', 'f″(x) = 6ax + 2b'], ['dang', 'Dạng đồ thị tại x'], ['tt', 'Tiếp tuyến tại P so với đồ thị'], ['u', 'Điểm uốn']]);
    var Bd = GeoWidget.board2d(ui, { bbox: [-5, 5, 6, -5], axis: true, grid: true, keepAspect: false, aria: 'Đồ thị đa thức bậc ba tô màu theo tính lồi lõm, kèm tiếp tuyến' });
    var Q;
    function f(x) { return ((st.a * x + st.b) * x + st.c) * x + st.d; }
    function df(x) { return (3 * st.a * x + 2 * st.b) * x + st.c; }
    function d2(x) { return 6 * st.a * x + 2 * st.b; }
    function infl() { return Math.abs(st.a) < 1e-9 ? null : -st.b / (3 * st.a); }
    function place() { if (Q) Q.moveTo([st.x, f(st.x)]); }
    function refresh() {
      var v = d2(st.x), u = infl();
      out('p', '(' + F(st.x, 2) + ' ; ' + F(f(st.x), 3) + ')'); out('d1', F(df(st.x), 4)); out('d2', F(v, 4));
      out('dang', Math.abs(v) < 1e-3 ? 'f″ ≈ 0: sát điểm uốn' : v > 0 ? 'f″ > 0: lõm (cong lên)' : 'f″ < 0: lồi (cong xuống)');
      out('tt', Math.abs(v) < 1e-3 ? 'tiếp tuyến xuyên qua đồ thị' : v > 0 ? 'nằm dưới đồ thị' : 'nằm trên đồ thị');
      out('u', u == null ? (Math.abs(st.b) < 1e-9 ? 'f″ ≡ 0: không có' : 'f″ không đổi dấu: không có') : '(' + F(u, 3) + ' ; ' + F(f(u), 3) + ')');
      if (Bd && Bd.board) Bd.board.update();
    }
    function view() { if (Bd) Bd.build(draw); refresh(); }
    function draw(board, C) {
      var u = infl(), cuts = [-6.5];
      if (u != null && u > -6.5 && u < 6.5) cuts.push(u);
      cuts.push(6.5);
      for (var i = 0; i < cuts.length - 1; i++) {
        var mid = (cuts[i] + cuts[i + 1]) / 2, v = d2(mid);
        board.create('functiongraph', [f, cuts[i], cuts[i + 1]], { strokeColor: Math.abs(v) < 1e-9 ? C.blue : v > 0 ? C.blue : C.orange, strokeWidth: 3.4, highlight: false });
      }
      if (u != null) board.create('point', [u, f(u)], { name: 'U', size: 5, color: C.red, fixed: true, label: { offset: [8, 10] } });
      Q = board.create('glider', [st.x, f(st.x), board.create('functiongraph', [f, -7, 7], { strokeOpacity: 0, highlight: false })], { name: 'P', size: 5, color: C.purple, label: { offset: [-14, 10] } });
      board.create('line', [[function () { return Q.X(); }, function () { return f(Q.X()); }], [function () { return Q.X() + 1; }, function () { return f(Q.X()) + df(Q.X()); }]], { strokeColor: C.yellow, strokeWidth: 2, highlight: false, fixed: true });
      Q.on('drag', function () { st.x = clamp(Math.round(Q.X() * 100) / 100, -4.5, 4.5); sx.set(st.x); refresh(); });
      refresh();
    }
    if (Bd) Bd.build(draw);
    refresh();
    el.__debug = function () { return { st: st, u: infl() }; };
  });
})();
