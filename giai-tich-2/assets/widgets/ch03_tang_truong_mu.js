/* ch03_tang_truong_mu — mô hình tăng trưởng mũ dP/dt = kP, P(t) = P0·e^(kt) */
(function () {
  'use strict';
  var F = function (x, d) { return GeoWidget.fmt(x, d == null ? 3 : d); };
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };

  GeoWidget.register('ch03_tang_truong_mu', function (ui, el) {
    var D = { P0: 10, k: 0.2, t: 4 };
    var st = { P0: D.P0, k: D.k, t: D.t };
    var s0 = ui.slider({ label: 'Giá trị đầu P₀', min: 1, max: 100, step: 1, value: st.P0, decimals: 0, onInput: function (v) { st.P0 = v; B.build(draw); } });
    var s1 = ui.slider({ label: 'Hằng số tỉ lệ k (mỗi đơn vị thời gian)', min: -0.5, max: 0.5, step: 0.01, value: st.k, decimals: 2, onInput: function (v) { st.k = v; B.build(draw); } });
    var s2 = ui.slider({ label: 'Thời điểm t', min: 0, max: 10, step: 0.1, value: st.t, decimals: 1, onInput: function (v) { st.t = v; B.build(draw); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.P0 = D.P0; st.k = D.k; st.t = D.t; s0.set(st.P0); s1.set(st.k); s2.set(st.t); B.build(draw); }, 'btn secondary');
    var out = ui.readout([['P', 'P(t) = P₀·e^(kt)'], ['dP', 'Tốc độ dP/dt = k·P(t)'], ['ratio', 'Tỉ số P(t) / P₀'], ['dbl', 'Thời gian gấp đôi / nửa chu kỳ'], ['pct', 'Thay đổi mỗi đơn vị thời gian']]);
    var B = GeoWidget.board2d(ui, { bbox: [-1, 100, 11, -10], axis: true, grid: true, keepAspect: false, aria: 'Đường cong tăng trưởng mũ' });
    function P(t) { return st.P0 * Math.exp(st.k * t); }
    function refresh() {
      var p = P(st.t);
      out('P', F(p, 3)); out('dP', F(st.k * p, 3)); out('ratio', F(p / st.P0, 4));
      out('dbl', st.k > 0 ? 'gấp đôi sau ' + F(Math.LN2 / st.k, 2) : (st.k < 0 ? 'giảm nửa sau ' + F(Math.LN2 / -st.k, 2) : 'không đổi'));
      out('pct', F(100 * (Math.exp(st.k) - 1), 2) + ' %');
    }
    function draw(board, C) {
      var top = Math.max(st.P0, P(10)) * 1.15;
      board.setBoundingBox([-1, top, 11, -0.12 * top], false);
      var G = board.create('functiongraph', [P, 0, 10], { strokeColor: C.blue, strokeWidth: 3.5, highlight: false });
      var p = P(st.t), m = st.k * p;
      var dx = 2, Lh = Math.sqrt(1 + 0.0) ;
      board.create('line', [[st.t, p], [st.t + 1, p + m]], { strokeColor: C.red, strokeWidth: 2, highlight: false });
      if (st.k > 0 && Math.LN2 / st.k <= 10) {
        var td = Math.LN2 / st.k;
        board.create('segment', [[0, 2 * st.P0], [td, 2 * st.P0]], { strokeColor: C.green, strokeWidth: 1.5, dash: 2, highlight: false });
        board.create('segment', [[td, 0], [td, 2 * st.P0]], { strokeColor: C.green, strokeWidth: 1.5, dash: 2, highlight: false });
        board.create('point', [td, 2 * st.P0], { name: '', size: 3, color: C.green, fixed: true, withLabel: false });
      }
      var g = board.create('glider', [st.t, p, G], { name: 'P', size: 5, color: C.orange });
      g.on('drag', function () { st.t = clamp(Math.round(g.X() * 10) / 10, 0, 10); s2.set(st.t); refresh(); });
      g.on('up', function () { B.build(draw); });
      refresh();
    }
    B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
