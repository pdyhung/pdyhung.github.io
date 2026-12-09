/* ch07_xet_dau — bảng xét dấu f′ tự sinh cho f(x) = ax³ + bx² + cx + d; đồng biến (lục), nghịch biến (đỏ) */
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

  GeoWidget.register('ch07_xet_dau', function (ui, el) {
    var D = { a: 0.25, b: -0.75, c: -2.25, d: 0, x: 0 };
    var st = { a: D.a, b: D.b, c: D.c, d: D.d, x: D.x };
    var S = {};
    S.a = ui.slider({ label: 'Hệ số a (x³)', min: -2, max: 2, step: 0.01, value: st.a, decimals: 2, onInput: function (v) { st.a = v; view(); } });
    S.b = ui.slider({ label: 'Hệ số b (x²)', min: -4, max: 4, step: 0.01, value: st.b, decimals: 2, onInput: function (v) { st.b = v; view(); } });
    S.c = ui.slider({ label: 'Hệ số c (x)', min: -9, max: 9, step: 0.01, value: st.c, decimals: 2, onInput: function (v) { st.c = v; view(); } });
    S.d = ui.slider({ label: 'Hệ số d', min: -5, max: 5, step: 0.01, value: st.d, decimals: 2, onInput: function (v) { st.d = v; view(); } });
    var sx = ui.slider({ label: 'Điểm xét x (kéo trên trục hoành)', min: -5, max: 5, step: 0.01, value: st.x, decimals: 2, onInput: function (v) { st.x = v; place(); refresh(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { ['a', 'b', 'c', 'd'].forEach(function (k) { st[k] = D[k]; S[k].set(D[k]); }); st.x = D.x; sx.set(D.x); view(); }, 'btn secondary');
    var out = ui.readout([['xs', 'Các nghiệm của f′'], ['dau', 'Dấu f′ trên từng khoảng'], ['tang', 'Đồng biến trên'], ['giam', 'Nghịch biến trên'], ['px', 'Tại điểm đang xét: f′(x)'], ['pd', 'Kết luận tại x']]);
    var Bd = GeoWidget.board2d(ui, { bbox: [-6, 6, 6, -8], axis: true, grid: true, keepAspect: false, aria: 'Đồ thị đa thức bậc ba tô màu theo chiều biến thiên' });
    var Q;
    function f(x) { return ((st.a * x + st.b) * x + st.c) * x + st.d; }
    function df(x) { return (3 * st.a * x + 2 * st.b) * x + st.c; }
    function intervals() {
      var r = qr(3 * st.a, 2 * st.b, st.c), pts = [-Infinity].concat(r, [Infinity]), res = [];
      for (var i = 0; i < pts.length - 1; i++) {
        var lo = pts[i], hi = pts[i + 1], mid = lo === -Infinity ? (hi === Infinity ? 0 : hi - 1) : (hi === Infinity ? lo + 1 : (lo + hi) / 2);
        var v = df(mid), sg = Math.abs(v) < 1e-9 ? 0 : (v > 0 ? 1 : -1);
        if (res.length && res[res.length - 1].s === sg) res[res.length - 1].hi = hi; else res.push({ lo: lo, hi: hi, s: sg });
      }
      return res;
    }
    var ep = function (v) { return v === -Infinity ? '−∞' : v === Infinity ? '+∞' : F(v, 2); };
    var itv = function (it) { return '(' + ep(it.lo) + ' ; ' + ep(it.hi) + ')'; };
    function place() { if (Q) Q.moveTo([st.x, 0]); }
    function refresh() {
      var r = qr(3 * st.a, 2 * st.b, st.c), iv = intervals();
      out('xs', r.length ? r.map(function (v) { return F(v, 3); }).join(' ; ') : 'f′ = 0 vô nghiệm');
      out('dau', iv.map(function (it) { return it.s > 0 ? '+' : it.s < 0 ? '−' : '0'; }).join(r.length === 2 ? '  |  ' : '  |  ') + ' (' + iv.map(itv).join(' ') + ')');
      var up = iv.filter(function (it) { return it.s > 0; }), dn = iv.filter(function (it) { return it.s < 0; });
      out('tang', up.length ? up.map(itv).join(' ∪ ') : 'không có'); out('giam', dn.length ? dn.map(itv).join(' ∪ ') : 'không có');
      var v = df(st.x);
      out('px', F(v, 4)); out('pd', Math.abs(v) < 1e-3 ? 'f′ ≈ 0: tiếp tuyến nằm ngang' : v > 0 ? 'f′ > 0: f đồng biến quanh x' : 'f′ < 0: f nghịch biến quanh x');
      if (Bd && Bd.board) Bd.board.update();
    }
    function view() { if (Bd) Bd.build(draw); refresh(); }
    function draw(board, C) {
      intervals().forEach(function (it) {
        var lo = Math.max(it.lo, -6.5), hi = Math.min(it.hi, 6.5);
        board.create('functiongraph', [f, lo, hi], { strokeColor: it.s > 0 ? C.green : it.s < 0 ? C.red : C.blue, strokeWidth: 3.2, highlight: false });
      });
      qr(3 * st.a, 2 * st.b, st.c).forEach(function (c) { board.create('point', [c, f(c)], { name: '', size: 4, color: C.yellow, fixed: true }); });
      Q = board.create('glider', [st.x, 0, board.defaultAxes.x], { name: 'x', size: 5, color: C.purple, label: { offset: [4, -16] } });
      var P = board.create('point', [function () { return Q.X(); }, function () { return f(Q.X()); }], { name: '', size: 4, color: C.blue, fixed: true });
      board.create('segment', [Q, P], { strokeColor: C.purple, dash: 2, strokeWidth: 1.2, highlight: false });
      board.create('line', [P, [function () { return Q.X() + 1; }, function () { return P.Y() + df(Q.X()); }]], { strokeColor: C.yellow, strokeWidth: 1.8, highlight: false });
      Q.on('drag', function () { st.x = clamp(Math.round(Q.X() * 100) / 100, -5, 5); sx.set(st.x); refresh(); });
      refresh();
    }
    if (Bd) Bd.build(draw);
    refresh();
    el.__debug = function () { return { st: st, iv: intervals() }; };
  });
})();
