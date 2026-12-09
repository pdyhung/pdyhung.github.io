/* ch07_cuc_tri — dấu hiệu 1: f′ đổi dấu khi qua điểm tới hạn c */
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

  var FN = {
    cu: { name: 'f(x) = x³/3 − x', f: function (x) { return x * x * x / 3 - x; }, d: function (x) { return x * x - 1; }, cr: [-1, 1] },
    x3: { name: 'f(x) = x³/4', f: function (x) { return x * x * x / 4; }, d: function (x) { return 0.75 * x * x; }, cr: [0] },
    x4: { name: 'f(x) = (x⁴ − 2x²)/4', f: function (x) { return (x * x * x * x - 2 * x * x) / 4; }, d: function (x) { return x * x * x - x; }, cr: [-1, 0, 1] },
    ab: { name: 'f(x) = |x| − 1', f: function (x) { return Math.abs(x) - 1; }, d: function (x) { return x === 0 ? NaN : (x > 0 ? 1 : -1); }, cr: [0] }
  };
  GeoWidget.register('ch07_cuc_tri', function (ui, el) {
    var D = { fn: 'cu', c: -1, h: 0.5 };
    var st = { fn: D.fn, c: D.c, h: D.h };
    var sel = ui.select({ label: 'Hàm số', value: st.fn, options: Object.keys(FN).map(function (k) { return [k, FN[k].name]; }), onChange: function (v) { st.fn = v; st.c = FN[v].cr[0]; sc.set(st.c); view(); } });
    var sc = ui.slider({ label: 'Điểm xét c', min: -3, max: 3, step: 0.01, value: st.c, decimals: 2, onInput: function (v) { st.c = v; sync(); } });
    var sh = ui.slider({ label: 'Khoảng cách h (xét c − h và c + h)', min: 0.05, max: 1.5, step: 0.01, value: st.h, decimals: 2, onInput: function (v) { st.h = v; sync(); } });
    var row = ui.row();
    ui.button(row, '→ Điểm tới hạn kế tiếp', function () {
      var cr = FN[st.fn].cr, nx = cr[0];
      for (var i = 0; i < cr.length; i++) if (cr[i] > st.c + 1e-6) { nx = cr[i]; break; }
      st.c = nx; sc.set(nx); sync();
    }, 'btn');
    ui.button(row, '↺ Đặt lại', function () { st.fn = D.fn; sel.value = D.fn; st.c = D.c; st.h = D.h; sc.set(D.c); sh.set(D.h); view(); }, 'btn secondary');
    var out = ui.readout([['c', 'Điểm c: f′(c)'], ['l', 'f′(c − h) (tiếp tuyến cam)'], ['r', 'f′(c + h) (tiếp tuyến xanh lá)'], ['dd', 'Dấu f′ khi qua c'], ['kl', 'Kết luận']]);
    var Bd = GeoWidget.board2d(ui, { bbox: [-3.5, 3, 3.5, -2.5], axis: true, grid: true, keepAspect: false, aria: 'Đồ thị hàm số và dấu của đạo hàm hai bên điểm c' });
    var Q;
    var fn = function () { return FN[st.fn]; };
    var sg = function (v) { return v > 1e-9 ? 1 : v < -1e-9 ? -1 : 0; };
    function place() { if (Q) Q.moveTo([st.c, 0]); }
    function sync() { place(); refresh(); }
    function refresh() {
      var g = fn(), dc = g.d(st.c), dl = g.d(st.c - st.h), dr = g.d(st.c + st.h);
      var isCr = isNaN(dc) || Math.abs(dc) < 1e-6;
      out('c', '(' + F(st.c, 2) + ') : ' + (isNaN(dc) ? 'không tồn tại' : F(dc, 4)));
      out('l', F(dl, 4)); out('r', F(dr, 4));
      var s1 = sg(dl), s2 = sg(dr), t = function (s) { return s > 0 ? '+' : s < 0 ? '−' : '0'; };
      out('dd', t(s1) + ' → ' + t(s2));
      var other = g.cr.some(function (x) { return Math.abs(x - st.c) > 1e-6 && Math.abs(x - st.c) <= st.h; });
      if (!isCr) out('kl', 'c chưa là điểm tới hạn (f′(c) ≠ 0): bấm “Điểm tới hạn kế tiếp”');
      else if (other) out('kl', 'h quá lớn: còn điểm tới hạn khác trong [c − h ; c + h], hãy giảm h');
      else if (s1 < 0 && s2 > 0) out('kl', 'f′ đổi dấu từ − sang +: f đạt cực tiểu tại c');
      else if (s1 > 0 && s2 < 0) out('kl', 'f′ đổi dấu từ + sang −: f đạt cực đại tại c');
      else out('kl', 'f′ không đổi dấu: c không là điểm cực trị');
      if (Bd && Bd.board) Bd.board.update();
    }
    function view() { if (Bd) Bd.build(draw); refresh(); }
    function draw(board, C) {
      var g = fn();
      board.create('functiongraph', [g.f, -4, 4], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      g.cr.forEach(function (c) { board.create('point', [c, g.f(c)], { name: '', size: 4, color: C.yellow, fixed: true }); });
      Q = board.create('glider', [st.c, 0, board.defaultAxes.x], { name: 'c', size: 5, color: C.purple, label: { offset: [4, -16] } });
      [[-1, C.orange], [1, C.green]].forEach(function (z) {
        var px = function () { return Q.X() + z[0] * st.h; };
        var P = board.create('point', [px, function () { return g.f(px()); }], { name: '', size: 4, color: z[1], fixed: true });
        board.create('line', [P, [function () { return px() + 1; }, function () { return g.f(px()) + g.d(px()); }]], { strokeColor: z[1], strokeWidth: 2, highlight: false, fixed: true });
      });
      Q.on('drag', function () { st.c = clamp(Math.round(Q.X() * 100) / 100, -3, 3); sc.set(st.c); refresh(); });
      refresh();
    }
    if (Bd) Bd.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
