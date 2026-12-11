/* ch03_truong_huong — trường hướng của y' = f(x, y) và đường cong nghiệm qua điểm đầu */
(function () {
  'use strict';
  var F = function (x, d) { return GeoWidget.fmt(x, d == null ? 3 : d); };
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };

  var ODE = {
    a: { name: "y' = x − y", f: function (x, y) { return x - y; } },
    b: { name: "y' = x + y", f: function (x, y) { return x + y; } },
    c: { name: "y' = x·y", f: function (x, y) { return x * y; } },
    d: { name: "y' = y(1 − y/3)", f: function (x, y) { return y * (1 - y / 3); } },
    e: { name: "y' = sin x", f: function (x, y) { return Math.sin(x); } }
  };
  function rk4(f, x, y, h) {
    var k1 = f(x, y), k2 = f(x + h / 2, y + h / 2 * k1), k3 = f(x + h / 2, y + h / 2 * k2), k4 = f(x + h, y + h * k3);
    return y + h / 6 * (k1 + 2 * k2 + 2 * k3 + k4);
  }
  GeoWidget.register('ch03_truong_huong', function (ui, el) {
    var D = { ode: 'a', x0: 0, y0: 2, field: true };
    var st = { ode: D.ode, x0: D.x0, y0: D.y0, field: D.field };
    var sel = ui.select({ label: 'Phương trình y′ = f(x; y)', value: st.ode, options: Object.keys(ODE).map(function (k) { return [k, ODE[k].name]; }), onChange: function (v) { st.ode = v; B.build(draw); } });
    var sx = ui.slider({ label: 'Điểm đầu x₀', min: -4, max: 4, step: 0.1, value: st.x0, decimals: 1, onInput: function (v) { st.x0 = v; B.build(draw); } });
    var sy = ui.slider({ label: 'Điểm đầu y₀', min: -4, max: 4, step: 0.1, value: st.y0, decimals: 1, onInput: function (v) { st.y0 = v; B.build(draw); } });
    ui.checkbox('Hiện trường hướng', st.field, function (c) { st.field = c; B.build(draw); });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.ode = D.ode; st.x0 = D.x0; st.y0 = D.y0; st.field = D.field; sel.value = st.ode; sx.set(st.x0); sy.set(st.y0); B.build(draw); }, 'btn secondary');
    var out = ui.readout([['p', 'Điểm đầu (x₀; y₀)'], ['m', 'Độ dốc f(x₀; y₀)'], ['ang', 'Góc nghiêng so với trục Ox'], ['y1', 'Nghiệm tại x = x₀ + 1']]);
    var B = GeoWidget.board2d(ui, { bbox: [-5, 5, 5, -5], axis: true, grid: false, aria: 'Trường hướng và đường cong nghiệm' });
    function refresh() {
      var f = ODE[st.ode].f, m = f(st.x0, st.y0), y = st.y0, x = st.x0, i, n = 100, h = 1 / n;
      for (i = 0; i < n; i++) { y = rk4(f, x, y, h); x += h; }
      out('p', '(' + F(st.x0, 1) + '; ' + F(st.y0, 1) + ')'); out('m', F(m, 3)); out('ang', F(Math.atan(m) * 180 / Math.PI, 1) + '°');
      out('y1', isFinite(y) && Math.abs(y) < 1e6 ? F(y, 3) : 'rất lớn');
    }
    function branch(f, dir) {
      var pts = [[st.x0, st.y0]], x = st.x0, y = st.y0, h = 0.02 * dir, i;
      for (i = 0; i < 600; i++) {
        y = rk4(f, x, y, h); x += h;
        if (!isFinite(y) || Math.abs(y) > 30 || Math.abs(x) > 6) break;
        pts.push([x, y]);
      }
      return pts;
    }
    function draw(board, C) {
      var f = ODE[st.ode].f, i, j, x, y, m, d, s = 0.6, hl = 0.2;
      if (st.field) {
        for (i = -8; i <= 8; i++) for (j = -8; j <= 8; j++) {
          x = i * s; y = j * s; m = f(x, y); d = hl / Math.sqrt(1 + m * m);
          if (!isFinite(m)) continue;
          board.create('segment', [[x - d, y - m * d], [x + d, y + m * d]], { strokeColor: C.muted, strokeWidth: 1.5, strokeOpacity: 0.75, fixed: true, highlight: false });
        }
      }
      var fw = branch(f, 1), bw = branch(f, -1).reverse(), all = bw.concat(fw);
      board.create('curve', [all.map(function (p) { return p[0]; }), all.map(function (p) { return p[1]; })], { strokeColor: C.blue, strokeWidth: 3.5, highlight: false });
      var P = board.create('point', [st.x0, st.y0], { name: 'A', size: 5, color: C.orange });
      P.on('drag', function () { st.x0 = clamp(Math.round(P.X() * 10) / 10, -4, 4); st.y0 = clamp(Math.round(P.Y() * 10) / 10, -4, 4); sx.set(st.x0); sy.set(st.y0); refresh(); });
      P.on('up', function () { P.moveTo([st.x0, st.y0]); B.build(draw); });
      refresh();
    }
    B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
