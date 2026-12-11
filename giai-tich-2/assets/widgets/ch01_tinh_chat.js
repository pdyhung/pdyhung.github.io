/* ch01_tinh_chat — cộng đoạn ∫ₐᵇ = ∫ₐᶜ + ∫ᶜᵇ, đảo cận, nhân hằng số k. */
(function () {
  'use strict';
  var F = function (x, d) { return GeoWidget.fmt(x, d == null ? 4 : d); };
  function simpson(f, a, b, n) { n = n || 600; if (a === b) return 0; var h = (b - a) / n, s = f(a) + f(b); for (var i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * f(a + i * h); return s * h / 3; }
  function region(board, top, a, b, attrs) { var c = board.create('curve', [[], []], Object.assign({ strokeWidth: 0, highlight: false, fixed: true }, attrs)); c.updateDataArray = function () { var A = a(), Bb = b(), n = 120, X = [A], Y = [0], i, x; for (i = 0; i <= n; i++) { x = A + (Bb - A) * i / n; X.push(x); Y.push(top(x)); } X.push(Bb); Y.push(0); this.dataX = X; this.dataY = Y; }; return c; }

  var FS = {
    lin: { t: 'f(x) = x/2 + 1', f: function (x) { return x / 2 + 1; } },
    sin: { t: 'f(x) = 2 sin x', f: function (x) { return 2 * Math.sin(x); } },
    par: { t: 'f(x) = 3 − x²/2', f: function (x) { return 3 - x * x / 2; } }
  };
  GeoWidget.register('ch01_tinh_chat', function (ui, el) {
    var st = { k: 'lin', a: 0, c: 1.5, b: 4, m: 1 };
    var f = function (x) { return st.m * FS[st.k].f(x); };
    var I = function (p, q) { return simpson(f, p, q, 400); };
    var sel = ui.select({ label: 'Hàm f', value: st.k, options: Object.keys(FS).map(function (k) { return [k, FS[k].t]; }), onChange: function (v) { st.k = v; B.build(draw); refresh(); } });
    var grp = ui.group('Ba cận a, c, b (hoặc kéo trên trục hoành)');
    var opt = { min: -5, max: 6, step: 0.1 };
    var na = ui.number(Object.assign({ label: 'a', value: st.a, onChange: function (v) { st.a = v; mv(); } }, opt), grp);
    var nc = ui.number(Object.assign({ label: 'c', value: st.c, onChange: function (v) { st.c = v; mv(); } }, opt), grp);
    var nb = ui.number(Object.assign({ label: 'b', value: st.b, onChange: function (v) { st.b = v; mv(); } }, opt), grp);
    var sm = ui.slider({ label: 'Hệ số k (vẽ k·f)', min: -2, max: 2, step: 0.5, value: st.m, decimals: 1, onInput: function (v) { st.m = v; refresh(); } });
    var row = ui.row();
    ui.button(row, '⇄ Đổi chỗ a và b', function () { var t = st.a; st.a = st.b; st.b = t; sync(); mv(); });
    ui.button(row, '↺ Đặt lại', function () { st.k = 'lin'; sel.value = 'lin'; st.a = 0; st.c = 1.5; st.b = 4; st.m = 1; sm.set(1); sync(); B.build(draw); refresh(); }, 'btn secondary');
    var out = ui.readout([['ac', '∫ₐᶜ k·f (vùng xanh lá)'], ['cb', '∫ᶜᵇ k·f (vùng tím)'], ['sum', 'Tổng hai phần'], ['ab', '∫ₐᵇ k·f (tính trực tiếp)'], ['ba', '∫ᵇₐ k·f (đảo cận)'], ['kf', 'k · ∫ₐᵇ f']]);
    var B = GeoWidget.board2d(ui, { bbox: [-5.5, 6.5, 6.5, -4.5], axis: true, grid: true, keepAspect: false, aria: 'Tính chất cộng đoạn của tích phân' });
    var P = {};
    function sync() { na.value = st.a; nc.value = st.c; nb.value = st.b; }
    function mv() { ['a', 'b', 'c'].forEach(function (k) { if (P[k]) P[k].moveTo([st[k], 0]); }); refresh(); }
    function refresh() {
      var ac = I(st.a, st.c), cb = I(st.c, st.b);
      out('ac', F(ac)); out('cb', F(cb)); out('sum', F(ac + cb)); out('ab', F(I(st.a, st.b))); out('ba', F(I(st.b, st.a)));
      out('kf', F(st.m) + ' × ' + F(simpson(FS[st.k].f, st.a, st.b, 400)) + ' = ' + F(st.m * simpson(FS[st.k].f, st.a, st.b, 400)));
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      region(board, f, function () { return st.a; }, function () { return st.c; }, { fillColor: C.green, fillOpacity: 0.35 });
      region(board, f, function () { return st.c; }, function () { return st.b; }, { fillColor: C.purple, fillOpacity: 0.35 });
      board.create('functiongraph', [f], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      [['a', C.orange], ['c', C.green], ['b', C.orange]].forEach(function (q) {
        var g = board.create('glider', [st[q[0]], 0, board.defaultAxes.x], { name: q[0], size: 5, color: q[1], label: { offset: [-4, -16] } });
        g.on('drag', function () { st[q[0]] = Math.round(g.X() * 10) / 10; sync(); refresh(); });
        P[q[0]] = g;
      });
      refresh();
    }
    if (B) B.build(draw);
    sync(); refresh();
    el.__debug = function () { return { st: st, ac: I(st.a, st.c), cb: I(st.c, st.b), ab: I(st.a, st.b) }; };
  });
})();
