/* ch03_euler — phương pháp Euler với bước h, so với nghiệm đúng */
(function () {
  'use strict';
  var F = function (x, d) { return GeoWidget.fmt(x, d == null ? 3 : d); };
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };

  var ODE = {
    a: { name: "y' = y, y(0) = 1", f: function (x, y) { return y; }, ex: function (x) { return Math.exp(x); } },
    b: { name: "y' = x + y, y(0) = 1", f: function (x, y) { return x + y; }, ex: function (x) { return 2 * Math.exp(x) - x - 1; } },
    c: { name: "y' = x − y, y(0) = 1", f: function (x, y) { return x - y; }, ex: function (x) { return x - 1 + 2 * Math.exp(-x); } },
    d: { name: "y' = −2y, y(0) = 1", f: function (x, y) { return -2 * y; }, ex: function (x) { return Math.exp(-2 * x); } }
  };
  function euler(f, h, n) { var p = [[0, 1]], x = 0, y = 1, i; for (i = 0; i < n; i++) { y = y + h * f(x, y); x = (i + 1) * h; p.push([x, y]); } return p; }
  GeoWidget.register('ch03_euler', function (ui, el) {
    var D = { ode: 'a', h: 0.5, xe: 2 };
    var st = { ode: D.ode, h: D.h, xe: D.xe };
    var sel = ui.select({ label: 'Bài toán giá trị đầu', value: st.ode, options: Object.keys(ODE).map(function (k) { return [k, ODE[k].name]; }), onChange: function (v) { st.ode = v; B.build(draw); } });
    var sh = ui.slider({ label: 'Bước h', min: 0.05, max: 1, step: 0.05, value: st.h, decimals: 2, onInput: function (v) { st.h = v; B.build(draw); } });
    var sx = ui.slider({ label: 'Điểm cuối x', min: 1, max: 3, step: 0.5, value: st.xe, decimals: 1, onInput: function (v) { st.xe = v; B.build(draw); } });
    var row = ui.row();
    ui.button(row, 'h : 2', function () { st.h = Math.max(0.05, +(st.h / 2).toFixed(3)); sh.set(st.h); B.build(draw); }, 'btn secondary');
    ui.button(row, '↺ Đặt lại', function () { st.ode = D.ode; st.h = D.h; st.xe = D.xe; sel.value = st.ode; sh.set(st.h); sx.set(st.xe); B.build(draw); }, 'btn secondary');
    var out = ui.readout([['n', 'Số bước n và điểm cuối xₙ'], ['ye', 'Xấp xỉ Euler yₙ'], ['yt', 'Nghiệm đúng y(xₙ)'], ['er', 'Sai số tuyệt đối'], ['er2', 'Sai số khi dùng bước h/2'], ['ratio', 'Tỉ số hai sai số']]);
    var B = GeoWidget.board2d(ui, { bbox: [-0.5, 12, 3.5, -1], axis: true, grid: true, keepAspect: false, aria: 'Đường gấp khúc Euler và nghiệm đúng' });
    function nsteps(h) { return Math.max(1, Math.round(st.xe / h)); }
    function err(h) { var o = ODE[st.ode], n = nsteps(h), p = euler(o.f, h, n), q = p[n]; return { n: n, ye: q[1], xn: q[0], yt: o.ex(q[0]), e: Math.abs(q[1] - o.ex(q[0])) }; }
    function refresh() {
      var a = err(st.h), b = err(st.h / 2);
      out('n', a.n + ' bước, xₙ = ' + F(a.xn, 2)); out('ye', F(a.ye, 5)); out('yt', F(a.yt, 5)); out('er', F(a.e, 5)); out('er2', F(b.e, 5));
      out('ratio', b.e > 1e-12 ? F(a.e / b.e, 2) : '–');
    }
    function draw(board, C) {
      var o = ODE[st.ode], a = err(st.h), p = euler(o.f, st.h, a.n), ymax = 1, i;
      for (i = 0; i < p.length; i++) ymax = Math.max(ymax, p[i][1], o.ex(p[i][0]));
      var hi = Math.max(3, ymax * 1.15), lo = -0.12 * hi;
      board.setBoundingBox([-0.4, hi, st.xe + 0.6, lo], false);
      board.create('functiongraph', [o.ex, -0.4, st.xe + 0.6], { strokeColor: C.green, strokeWidth: 3, highlight: false });
      board.create('curve', [p.map(function (q) { return q[0]; }), p.map(function (q) { return q[1]; })], { strokeColor: C.orange, strokeWidth: 2.5, highlight: false });
      p.forEach(function (q) { board.create('point', [q[0], q[1]], { size: 3, color: C.orange, name: '', fixed: true, withLabel: false }); });
      board.create('point', [a.xn, a.yt], { size: 4, color: C.green, name: '', fixed: true, withLabel: false });
      refresh();
    }
    B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
