/* ch05_day_chuyen — quy tắc dây chuyền: y = f(u), u = g(x); (f∘g)'(x) = f'(g(x))·g'(x) */
(function () {
  'use strict';
  var F = function (x, d) { return GeoWidget.fmt(x, d == null ? 3 : d); };
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  var nd = function (fn, x) { var h = 1e-6; return (fn(x + h) - fn(x - h)) / (2 * h); };

  var EX = {
    p: { t: '(x² + 1)³', gt: 'u = x² + 1', ft: 'y = u³', g: function (x) { return x * x + 1; }, dg: function (x) { return 2 * x; }, f: function (u) { return u * u * u; }, df: function (u) { return 3 * u * u; }, bbox: [-1.8, 40, 1.8, -6], xr: [-1.5, 1.5], x0: 1 },
    s: { t: 'sin(3x)', gt: 'u = 3x', ft: 'y = sin u', g: function (x) { return 3 * x; }, dg: function () { return 3; }, f: Math.sin, df: Math.cos, bbox: [-3, 3, 3, -3], xr: [-3, 3], x0: 0.5 },
    e: { t: 'e^(−x²)', gt: 'u = −x²', ft: 'y = eᵘ', g: function (x) { return -x * x; }, dg: function (x) { return -2 * x; }, f: Math.exp, df: Math.exp, bbox: [-3, 1.6, 3, -0.6], xr: [-3, 3], x0: 1 },
    r: { t: '√(x² + 1)', gt: 'u = x² + 1', ft: 'y = √u', g: function (x) { return x * x + 1; }, dg: function (x) { return 2 * x; }, f: Math.sqrt, df: function (u) { return 0.5 / Math.sqrt(u); }, bbox: [-4, 5, 4, -1], xr: [-4, 4], x0: 2 },
    l: { t: 'ln(x² + 1)', gt: 'u = x² + 1', ft: 'y = ln u', g: function (x) { return x * x + 1; }, dg: function (x) { return 2 * x; }, f: Math.log, df: function (u) { return 1 / u; }, bbox: [-3, 3, 3, -1], xr: [-3, 3], x0: 1 }
  };
  GeoWidget.register('ch05_day_chuyen', function (ui, el) {
    var st = { ex: 'p', x: EX.p.x0 };
    var sel = ui.select({ label: 'Hàm hợp y = f(g(x))', value: st.ex, options: Object.keys(EX).map(function (k) { return [k, 'y = ' + EX[k].t]; }), onChange: function (v) { st.ex = v; st.x = EX[v].x0; sx.set(st.x); view(); } });
    var sx = ui.slider({ label: 'Hoành độ x', min: -4, max: 4, step: 0.01, value: st.x, decimals: 2, onInput: function (v) { st.x = clamp(v, ex().xr[0], ex().xr[1]); if (st.x !== v) sx.set(st.x); place(); refresh(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.ex = 'p'; st.x = EX.p.x0; sel.value = 'p'; sx.set(st.x); view(); }, 'btn secondary');
    var out = ui.readout([['gt', 'Hàm trong'], ['ft', 'Hàm ngoài'], ['u', 'u = g(x)'], ['du', 'du/dx = g′(x)'], ['dy', 'dy/du = f′(u)'], ['pr', 'dy/du · du/dx'], ['num', 'Kiểm tra: (y(x+h) − y(x−h)) / 2h'], ['y', 'y = f(g(x))']]);
    var B = GeoWidget.board2d(ui, { bbox: EX.p.bbox, axis: true, grid: true, keepAspect: false, aria: 'Đồ thị hàm hợp, tiếp tuyến có hệ số góc bằng tích hai tốc độ biến thiên' });
    var Q, P;
    function ex() { return EX[st.ex]; }
    function h(x) { var o = ex(); return o.f(o.g(x)); }
    function place() { if (Q) Q.moveTo([st.x, 0]); }
    function refresh() {
      var o = ex(), u = o.g(st.x), a = o.dg(st.x), b = o.df(u);
      out('gt', o.gt); out('ft', o.ft); out('u', F(u, 4)); out('du', F(a, 4)); out('dy', F(b, 4));
      out('pr', F(b, 3) + ' × ' + F(a, 3) + ' = ' + F(a * b, 4)); out('num', F(nd(h, st.x), 4)); out('y', F(h(st.x), 4));
      if (B && B.board) B.board.update();
    }
    function view() { if (B) { if (B.board) B.board.setBoundingBox(ex().bbox, false); B.build(draw); } refresh(); }
    function draw(board, C) {
      board.create('functiongraph', [h, -6, 6], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      Q = board.create('glider', [st.x, 0, board.defaultAxes.x], { name: 'x', size: 5, color: C.orange, label: { offset: [4, -16] } });
      P = board.create('point', [function () { return Q.X(); }, function () { return h(Q.X()); }], { name: '', size: 4, color: C.orange, fixed: true });
      board.create('segment', [Q, P], { strokeColor: C.orange, dash: 2, strokeWidth: 1.5 });
      board.create('line', [P, [function () { return Q.X() + 1; }, function () { var o = ex(); return h(Q.X()) + o.df(o.g(Q.X())) * o.dg(Q.X()); }]], { strokeColor: C.yellow, strokeWidth: 2, highlight: false });
      Q.on('drag', function () { st.x = clamp(Math.round(Q.X() * 100) / 100, ex().xr[0], ex().xr[1]); sx.set(st.x); refresh(); });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
