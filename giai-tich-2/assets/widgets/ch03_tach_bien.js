/* ch03_tach_bien — nghiệm tổng quát của phương trình tách biến và kiểm tra dy/dx = f */
(function () {
  'use strict';
  var F = function (x, d) { return GeoWidget.fmt(x, d == null ? 3 : d); };
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };

  var ODE = {
    a: { name: "dy/dx = x·y  (nghiệm y = C·e^(x²/2))", f: function (x, y) { return x * y; }, y: function (x, C) { return C * Math.exp(x * x / 2); }, c: [-3, 3, 1, 0.1], form: function (C) { return 'y = ' + F(C, 1) + '·e^(x²/2)'; } },
    b: { name: "dy/dx = y²  (nghiệm y = −1/(x + C))", f: function (x, y) { return y * y; }, y: function (x, C) { var d = x + C; return Math.abs(d) < 0.12 ? NaN : -1 / d; }, c: [-3, 3, 0, 0.1], form: function (C) { return 'y = −1/(x + ' + F(C, 1) + ')'; } },
    c: { name: "dy/dx = −x/y  (nghiệm x² + y² = C)", f: function (x, y) { return -x / y; }, y: function (x, C) { return C - x * x > 0 ? Math.sqrt(C - x * x) : NaN; }, c: [0.5, 9, 4, 0.1], form: function (C) { return 'x² + y² = ' + F(C, 1) + ' (y > 0)'; } }
  };
  GeoWidget.register('ch03_tach_bien', function (ui, el) {
    var D = { ode: 'a', C: 1, x: 1 };
    var st = { ode: D.ode, C: D.C, x: D.x };
    var sel = ui.select({ label: 'Phương trình tách biến', value: st.ode, options: Object.keys(ODE).map(function (k) { return [k, ODE[k].name]; }), onChange: function (v) { st.ode = v; var c = ODE[v].c; st.C = c[2]; sC.input.min = c[0]; sC.input.max = c[1]; sC.set(st.C); B.build(draw); } });
    var sC = ui.slider({ label: 'Hằng số C', min: -3, max: 9, step: 0.1, value: st.C, decimals: 1, onInput: function (v) { st.C = v; B.build(draw); } });
    var sx = ui.slider({ label: 'Điểm kiểm tra x', min: -2.5, max: 2.5, step: 0.05, value: st.x, decimals: 2, onInput: function (v) { st.x = v; B.build(draw); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.ode = D.ode; st.C = D.C; st.x = D.x; sel.value = st.ode; sC.input.min = -3; sC.input.max = 9; sC.set(st.C); sx.set(st.x); B.build(draw); }, 'btn secondary');
    var out = ui.readout([['form', 'Nghiệm'], ['y', 'y(x)'], ['dy', 'dy/dx (đo bằng số)'], ['f', 'Vế phải f(x; y)'], ['d', 'Chênh lệch']]);
    var B = GeoWidget.board2d(ui, { bbox: [-4, 6, 4, -6], axis: true, grid: true, keepAspect: false, aria: 'Nghiệm của phương trình tách biến' });
    function refresh() {
      var o = ODE[st.ode], x = st.x, y = o.y(x, st.C), h = 1e-5, d = (o.y(x + h, st.C) - o.y(x - h, st.C)) / (2 * h);
      out('form', o.form(st.C));
      if (!isFinite(y)) { out('y', 'không xác định tại x này'); out('dy', '–'); out('f', '–'); out('d', '–'); return; }
      var f = o.f(x, y);
      out('y', F(y, 4)); out('dy', F(d, 4)); out('f', F(f, 4)); out('d', F(Math.abs(d - f), 6));
    }
    function draw(board, C) {
      var o = ODE[st.ode], x = st.x, y = o.y(x, st.C), cl = function (v) { return Math.abs(v) > 12 ? NaN : v; };
      board.create('functiongraph', [function (t) { return cl(o.y(t, st.C)); }, -4, 4], { strokeColor: C.blue, strokeWidth: 3, highlight: false, numberPointsHigh: 600 });
      if (st.ode === 'c') board.create('functiongraph', [function (t) { var v = o.y(t, st.C); return isFinite(v) ? -v : NaN; }, -4, 4], { strokeColor: C.muted, strokeWidth: 1.5, dash: 2, highlight: false });
      if (isFinite(y) && Math.abs(y) < 12) {
        var m = o.f(x, y);
        board.create('line', [[x, y], [x + 1, y + m]], { strokeColor: C.red, strokeWidth: 2, highlight: false });
        board.create('point', [x, y], { name: 'P', size: 4, color: C.orange, fixed: true });
      }
      refresh();
    }
    B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
