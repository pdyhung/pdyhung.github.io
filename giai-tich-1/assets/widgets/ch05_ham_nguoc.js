/* ch05_ham_nguoc — đồ thị f và f⁻¹ đối xứng qua y = x; (f⁻¹)′(b) = 1 / f′(a) với b = f(a) */
(function () {
  'use strict';
  var F = function (x, d) { return GeoWidget.fmt(x, d == null ? 3 : d); };
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  var nd = function (fn, x) { var h = 1e-6; return (fn(x + h) - fn(x - h)) / (2 * h); };

  var EX = {
    cu: { t: 'f(x) = x³ + x', f: function (x) { return x * x * x + x; }, df: function (x) { return 3 * x * x + 1; }, dom: [-1.7, 1.7], lo: -3, hi: 3, bbox: [-5, 5, 5, -5], a0: 1 },
    ex: { t: 'f(x) = eˣ  (f⁻¹ = ln)', f: Math.exp, df: Math.exp, dom: [-5, 1.7], lo: -5, hi: 3, bbox: [-5, 5, 5, -5], a0: 0.693147 },
    cb: { t: 'f(x) = x³  (f⁻¹ = ∛)', f: function (x) { return x * x * x; }, df: function (x) { return 3 * x * x; }, dom: [-1.7, 1.7], lo: -3, hi: 3, bbox: [-5, 5, 5, -5], a0: 1.2 },
    sn: { t: 'f(x) = sin x trên [−π/2; π/2]  (f⁻¹ = arcsin)', f: Math.sin, df: Math.cos, dom: [-Math.PI / 2, Math.PI / 2], lo: -Math.PI / 2, hi: Math.PI / 2, bbox: [-2.6, 2.6, 2.6, -2.6], a0: 0.6 }
  };
  GeoWidget.register('ch05_ham_nguoc', function (ui, el) {
    var st = { ex: 'cu', a: 1 };
    var sel = ui.select({ label: 'Hàm số đồng biến f', value: st.ex, options: Object.keys(EX).map(function (k) { return [k, EX[k].t]; }), onChange: function (v) { st.ex = v; st.a = EX[v].a0; sync(); view(); } });
    var sa = ui.slider({ label: 'Hoành độ a của P', min: -1.6, max: 1.6, step: 0.01, value: st.a, decimals: 2, onInput: function (v) { st.a = clamp(v, ex().dom[0] + 0.05, ex().dom[1] - 0.05); if (st.a !== v) sa.set(st.a); sync(); place(); refresh(); } });
    var grp = ui.group('Hoặc nhập giá trị b = f(a)');
    var nb = ui.number({ label: 'b', value: 2, min: -4, max: 4, step: 0.1, onChange: function (v) { var o = ex(); var lo = o.f(o.dom[0] + 0.05), hi = o.f(o.dom[1] - 0.05); v = clamp(v, lo, hi); st.a = inv(v); sa.set(st.a); sync(); place(); refresh(); } }, grp);
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.ex = 'cu'; st.a = 1; sel.value = 'cu'; sa.set(1); sync(); view(); }, 'btn secondary');
    var out = ui.readout([['P', 'P(a; f(a)) trên đồ thị f'], ['Q', 'Q(b; a) trên đồ thị f⁻¹'], ['df', 'f′(a)'], ['di', '(f⁻¹)′(b) = 1 / f′(a)'], ['num', 'Kiểm tra: (f⁻¹(b+h) − f⁻¹(b−h)) / 2h'], ['pr', 'Tích f′(a) · (f⁻¹)′(b)']]);
    var B = GeoWidget.board2d(ui, { bbox: EX.cu.bbox, axis: true, grid: true, aria: 'Đồ thị f và f nghịch đảo đối xứng qua đường y = x' });
    var Q;
    function ex() { return EX[st.ex]; }
    function inv(y) { var o = ex(), l = o.lo, r = o.hi; for (var i = 0; i < 80; i++) { var m = (l + r) / 2; if (o.f(m) < y) l = m; else r = m; } return (l + r) / 2; }
    function sync() { nb.value = +ex().f(st.a).toFixed(3); }
    function place() { if (Q) Q.moveTo([st.a, ex().f(st.a)]); }
    function refresh() {
      var o = ex(), a = st.a, b = o.f(a), d = o.df(a);
      out('P', '(' + F(a, 3) + '; ' + F(b, 3) + ')'); out('Q', '(' + F(b, 3) + '; ' + F(a, 3) + ')');
      out('df', F(d, 4)); out('di', F(1 / d, 4));
      var h = 1e-5; out('num', F((inv(b + h) - inv(b - h)) / (2 * h), 4)); out('pr', F(d * (1 / d), 3));
      if (B && B.board) B.board.update();
    }
    function view() { if (B) { if (B.board) B.board.setBoundingBox(ex().bbox, true); B.build(draw); } refresh(); }
    function draw(board, C) {
      var o = ex();
      board.create('functiongraph', [o.f, o.dom[0], o.dom[1]], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      board.create('curve', [o.f, function (t) { return t; }, o.dom[0], o.dom[1]], { strokeColor: C.green, strokeWidth: 3, highlight: false });
      board.create('line', [[0, 0], [1, 1]], { strokeColor: C.muted, dash: 2, strokeWidth: 1.5, highlight: false });
      var gf = board.create('functiongraph', [o.f, o.dom[0], o.dom[1]], { visible: false });
      Q = board.create('glider', [st.a, o.f(st.a), gf], { name: 'P', size: 5, color: C.orange, label: { offset: [6, -16] } });
      var R2 = board.create('point', [function () { return o.f(Q.X()); }, function () { return Q.X(); }], { name: 'Q', size: 5, color: C.orange, fixed: true, label: { offset: [-16, 8] } });
      board.create('segment', [Q, R2], { strokeColor: C.orange, dash: 2, strokeWidth: 1.5, highlight: false });
      board.create('line', [Q, [function () { return Q.X() + 1; }, function () { return Q.Y() + o.df(Q.X()); }]], { strokeColor: C.yellow, strokeWidth: 1.8, highlight: false });
      board.create('line', [R2, [function () { return R2.X() + o.df(Q.X()); }, function () { return R2.Y() + 1; }]], { strokeColor: C.purple, strokeWidth: 1.8, highlight: false });
      Q.on('drag', function () { st.a = clamp(Math.round(Q.X() * 100) / 100, o.dom[0] + 0.05, o.dom[1] - 0.05); sa.set(st.a); sync(); refresh(); });
      refresh();
    }
    if (B) B.build(draw);
    sync(); refresh();
    el.__debug = function () { return st; };
  });
})();
