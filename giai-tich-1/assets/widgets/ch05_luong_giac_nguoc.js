/* ch05_luong_giac_nguoc — đạo hàm arcsin, arccos, arctan: đồ thị f, f′ và tiếp tuyến */
(function () {
  'use strict';
  var F = function (x, d) { return GeoWidget.fmt(x, d == null ? 3 : d); };
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  var nd = function (fn, x) { var h = 1e-6; return (fn(x + h) - fn(x - h)) / (2 * h); };

  var EX = {
    as: { t: 'y = arcsin x', f: Math.asin, df: function (x) { return 1 / Math.sqrt(1 - x * x); }, ft: "1/√(1 − x²)", dom: [-1, 1], xr: [-0.95, 0.95], x0: 0.5 },
    ac: { t: 'y = arccos x', f: Math.acos, df: function (x) { return -1 / Math.sqrt(1 - x * x); }, ft: "−1/√(1 − x²)", dom: [-1, 1], xr: [-0.95, 0.95], x0: -0.5 },
    at: { t: 'y = arctan x', f: Math.atan, df: function (x) { return 1 / (1 + x * x); }, ft: "1/(1 + x²)", dom: [-4, 4], xr: [-3, 3], x0: 1 }
  };
  GeoWidget.register('ch05_luong_giac_nguoc', function (ui, el) {
    var st = { ex: 'as', x: 0.5 };
    var sel = ui.select({ label: 'Hàm lượng giác ngược', value: st.ex, options: Object.keys(EX).map(function (k) { return [k, EX[k].t]; }), onChange: function (v) { st.ex = v; st.x = EX[v].x0; sx.set(st.x); view(); } });
    var sx = ui.slider({ label: 'Giá trị x', min: -3, max: 3, step: 0.01, value: st.x, decimals: 2, onInput: function (v) { st.x = clamp(v, ex().xr[0], ex().xr[1]); if (st.x !== v) sx.set(st.x); place(); refresh(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.ex = 'as'; st.x = 0.5; sel.value = 'as'; sx.set(0.5); view(); }, 'btn secondary');
    var out = ui.readout([['fx', 'y = f(x) (radian)'], ['deg', 'y theo độ'], ['fm', 'Công thức f′(x)'], ['df', 'f′(x) tính bằng công thức'], ['num', 'Kiểm tra: (f(x+h) − f(x−h)) / 2h'], ['dm', 'Miền xác định']]);
    var B = GeoWidget.board2d(ui, { bbox: [-4.5, 3.5, 4.5, -3.5], axis: true, grid: true, keepAspect: false, aria: 'Đồ thị hàm lượng giác ngược, đạo hàm và tiếp tuyến' });
    var Q;
    function ex() { return EX[st.ex]; }
    function place() { if (Q) Q.moveTo([st.x, 0]); }
    function refresh() {
      var o = ex(), x = st.x;
      out('fx', F(o.f(x), 4)); out('deg', F(o.f(x) * 180 / Math.PI, 2) + '°'); out('fm', o.ft); out('df', F(o.df(x), 4)); out('num', F(nd(o.f, x), 4));
      out('dm', st.ex === 'at' ? 'mọi x thuộc ℝ' : '[−1; 1] (đạo hàm chỉ có với −1 < x < 1)');
      if (B && B.board) B.board.update();
    }
    function view() { if (B) B.build(draw); refresh(); }
    function draw(board, C) {
      var o = ex();
      board.create('functiongraph', [o.f, o.dom[0], o.dom[1]], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      board.create('functiongraph', [o.df, o.dom[0] + (st.ex === 'at' ? 0 : 0.002), o.dom[1] - (st.ex === 'at' ? 0 : 0.002)], { strokeColor: C.orange, strokeWidth: 2.5, dash: 2, highlight: false });
      Q = board.create('glider', [st.x, 0, board.defaultAxes.x], { name: 'x', size: 5, color: C.green, label: { offset: [4, -16] } });
      var P = board.create('point', [function () { return Q.X(); }, function () { return o.f(Q.X()); }], { name: '', size: 4, color: C.blue, fixed: true });
      var D = board.create('point', [function () { return Q.X(); }, function () { return o.df(Q.X()); }], { name: '', size: 4, color: C.orange, fixed: true });
      board.create('segment', [Q, P], { strokeColor: C.green, dash: 2, strokeWidth: 1.2, highlight: false });
      board.create('segment', [P, D], { strokeColor: C.muted, dash: 2, strokeWidth: 1.2, highlight: false });
      board.create('line', [P, [function () { return Q.X() + 1; }, function () { return P.Y() + o.df(Q.X()); }]], { strokeColor: C.yellow, strokeWidth: 1.8, highlight: false });
      Q.on('drag', function () { st.x = clamp(Math.round(Q.X() * 100) / 100, ex().xr[0], ex().xr[1]); sx.set(st.x); refresh(); });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
