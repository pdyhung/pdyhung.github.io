/* ch07_dao_ham_cap_hai — kiểm định đạo hàm cấp hai: parabol Taylor bậc hai tại c */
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
    q1: { name: 'f(x) = (x² − 1)²/2', f: function (x) { return Math.pow(x * x - 1, 2) / 2; }, d: function (x) { return 2 * x * x * x - 2 * x; }, d2: function (x) { return 6 * x * x - 2; }, cr: [-1, 0, 1], bb: [-3, 5, 3, -1.5] },
    q2: { name: 'f(x) = −x⁴/4 + x²', f: function (x) { return -x * x * x * x / 4 + x * x; }, d: function (x) { return -x * x * x + 2 * x; }, d2: function (x) { return -3 * x * x + 2; }, cr: [-S2, 0, S2], bb: [-3, 2.5, 3, -3.5] },
    x4: { name: 'f(x) = x⁴/4', f: function (x) { return x * x * x * x / 4; }, d: function (x) { return x * x * x; }, d2: function (x) { return 3 * x * x; }, cr: [0], bb: [-3, 5, 3, -1.5] },
    x3: { name: 'f(x) = x³/3', f: function (x) { return x * x * x / 3; }, d: function (x) { return x * x; }, d2: function (x) { return 2 * x; }, cr: [0], bb: [-3, 4, 3, -4] }
  };
  GeoWidget.register('ch07_dao_ham_cap_hai', function (ui, el) {
    var D = { fn: 'q1', x: 1 };
    var st = { fn: D.fn, x: D.x };
    var sel = ui.select({ label: 'Hàm số', value: st.fn, options: Object.keys(FN).map(function (k) { return [k, FN[k].name]; }), onChange: function (v) { st.fn = v; st.x = FN[v].cr[FN[v].cr.length - 1]; sx.set(st.x); view(); } });
    var sx = ui.slider({ label: 'Điểm xét c (gõ số hoặc kéo điểm P)', min: -2.5, max: 2.5, step: 0.01, value: st.x, decimals: 2, onInput: function (v) { st.x = v; place(); refresh(); } });
    var row = ui.row();
    ui.button(row, '→ Điểm tới hạn kế tiếp', function () {
      var cr = FN[st.fn].cr, nx = cr[0];
      for (var i = 0; i < cr.length; i++) if (cr[i] > st.x + 1e-6) { nx = cr[i]; break; }
      st.x = nx; sx.set(nx); place(); refresh();
    }, 'btn');
    ui.button(row, '↺ Đặt lại', function () { st.fn = D.fn; sel.value = D.fn; st.x = D.x; sx.set(D.x); view(); }, 'btn secondary');
    var out = ui.readout([['p', 'Điểm P (c ; f(c))'], ['d1', 'f′(c)'], ['d2', 'f″(c)'], ['kl', 'Kết luận bằng f″(c)']]);
    var Bd = GeoWidget.board2d(ui, { bbox: FN.q1.bb, axis: true, grid: true, keepAspect: false, aria: 'Đồ thị hàm số và parabol xấp xỉ bậc hai tại c' });
    var Q;
    var fn = function () { return FN[st.fn]; };
    function place() { if (Q) Q.moveTo([st.x, fn().f(st.x)]); }
    function refresh() {
      var g = fn(), v1 = g.d(st.x), v2 = g.d2(st.x);
      out('p', '(' + F(st.x, 2) + ' ; ' + F(g.f(st.x), 3) + ')'); out('d1', F(v1, 4)); out('d2', F(v2, 4));
      if (Math.abs(v1) > 1e-6) out('kl', 'f′(c) ≠ 0: c chưa là điểm tới hạn, hãy bấm nút bên trên');
      else if (v2 > 1e-9) out('kl', 'f″(c) > 0: cực tiểu địa phương');
      else if (v2 < -1e-9) out('kl', 'f″(c) < 0: cực đại địa phương');
      else out('kl', 'f″(c) = 0: chưa kết luận được, phải xét dấu f′');
      if (Bd && Bd.board) Bd.board.update();
    }
    function view() { if (Bd) { if (Bd.board) Bd.board.setBoundingBox(fn().bb, true); Bd.build(draw); } refresh(); }
    function draw(board, C) {
      var g = fn();
      var G = board.create('functiongraph', [g.f, -4, 4], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      board.create('functiongraph', [function (x) { var c = st.x; return g.f(c) + g.d(c) * (x - c) + g.d2(c) / 2 * (x - c) * (x - c); }, -4, 4], { strokeColor: C.purple, strokeWidth: 2, dash: 3, highlight: false });
      g.cr.forEach(function (c) { board.create('point', [c, g.f(c)], { name: '', size: 3, color: C.yellow, fixed: true }); });
      Q = board.create('glider', [st.x, g.f(st.x), G], { name: 'P', size: 5, color: C.orange, label: { offset: [-14, 10] } });
      board.create('line', [[function () { return Q.X(); }, function () { return g.f(Q.X()); }], [function () { return Q.X() + 1; }, function () { return g.f(Q.X()) + g.d(Q.X()); }]], { strokeColor: C.yellow, strokeWidth: 1.8, highlight: false, fixed: true });
      Q.on('drag', function () { st.x = clamp(Math.round(Q.X() * 100) / 100, -2.5, 2.5); sx.set(st.x); refresh(); });
      refresh();
    }
    if (Bd) Bd.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
