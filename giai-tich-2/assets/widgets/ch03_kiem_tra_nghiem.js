/* ch03_kiem_tra_nghiem — kiểm tra y = C·e^(m x) + D có là nghiệm của một phương trình vi phân không */
(function () {
  'use strict';
  var F = function (x, d) { return GeoWidget.fmt(x, d == null ? 3 : d); };
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };

  var ODE = {
    a: { name: "y' = 2y", f: function (x, y) { return 2 * y; } },
    b: { name: "y' = y + 1", f: function (x, y) { return y + 1; } },
    c: { name: "y' = 3 − y", f: function (x, y) { return 3 - y; } }
  };
  GeoWidget.register('ch03_kiem_tra_nghiem', function (ui, el) {
    var D = { ode: 'a', C: 1, m: 2, D: 0, x: 0.5 };
    var st = { ode: D.ode, C: D.C, m: D.m, D: D.D, x: D.x };
    var sel = ui.select({ label: 'Phương trình vi phân', value: st.ode, options: Object.keys(ODE).map(function (k) { return [k, ODE[k].name]; }), onChange: function (v) { st.ode = v; B.build(draw); } });
    var sC = ui.slider({ label: 'Hệ số C', min: -3, max: 3, step: 0.1, value: st.C, decimals: 1, onInput: function (v) { st.C = v; B.build(draw); } });
    var sm = ui.slider({ label: 'Số mũ m', min: -3, max: 3, step: 0.1, value: st.m, decimals: 1, onInput: function (v) { st.m = v; B.build(draw); } });
    var sD = ui.slider({ label: 'Hằng số D', min: -4, max: 4, step: 0.1, value: st.D, decimals: 1, onInput: function (v) { st.D = v; B.build(draw); } });
    var sx = ui.slider({ label: 'Điểm kiểm tra x', min: -1.5, max: 1.5, step: 0.05, value: st.x, decimals: 2, onInput: function (v) { st.x = v; B.build(draw); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.ode = D.ode; st.C = D.C; st.m = D.m; st.D = D.D; st.x = D.x; sel.value = st.ode; sC.set(st.C); sm.set(st.m); sD.set(st.D); sx.set(st.x); B.build(draw); }, 'btn secondary');
    var out = ui.readout([['y', 'Hàm thử y = C·e^(mx) + D'], ['yx', 'y(x)'], ['dy', "y′(x) (vế trái)"], ['f', 'f(x; y) (vế phải)'], ['res', 'Hiệu y′ − f(x; y)'], ['all', 'Kết luận trên [−1,5; 1,5]']]);
    var B = GeoWidget.board2d(ui, { bbox: [-2, 8, 2, -8], axis: true, grid: true, keepAspect: false, aria: 'Đồ thị hàm thử và tiếp tuyến' });
    function yf(x) { return st.C * Math.exp(st.m * x) + st.D; }
    function dyf(x) { return st.C * st.m * Math.exp(st.m * x); }
    function res(x) { return dyf(x) - ODE[st.ode].f(x, yf(x)); }
    function refresh() {
      var x = st.x, y = yf(x), d = dyf(x), r = res(x), mx = 0, i;
      for (i = 0; i <= 60; i++) mx = Math.max(mx, Math.abs(res(-1.5 + 3 * i / 60)));
      out('y', 'y = ' + F(st.C, 1) + '·e^(' + F(st.m, 1) + 'x) + ' + F(st.D, 1));
      out('yx', F(y, 4)); out('dy', F(d, 4)); out('f', F(ODE[st.ode].f(x, y), 4)); out('res', F(r, 4));
      out('all', mx < 1e-6 ? 'Là nghiệm (hiệu = 0 với mọi x)' : 'Không phải nghiệm (hiệu lớn nhất ≈ ' + F(mx, 2) + ')');
    }
    function draw(board, C) {
      var x = st.x, y = yf(x), L = 1;
      board.create('functiongraph', [yf, -2, 2], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      var m1 = dyf(x), m2 = ODE[st.ode].f(x, y);
      board.create('line', [[x, y], [x + L, y + m2]], { strokeColor: C.red, strokeWidth: 4, strokeOpacity: 0.55, highlight: false });
      board.create('line', [[x, y], [x + L, y + m1]], { strokeColor: C.green, strokeWidth: 2, dash: 2, highlight: false });
      board.create('point', [x, y], { name: 'P', size: 4, color: C.orange, fixed: true });
      refresh();
    }
    B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
