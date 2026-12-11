/* ch03_logistic — mô hình logistic dP/dt = kP(1 − P/M), đường cong chữ S và điểm uốn tại P = M/2 */
(function () {
  'use strict';
  var F = function (x, d) { return GeoWidget.fmt(x, d == null ? 3 : d); };
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };

  GeoWidget.register('ch03_logistic', function (ui, el) {
    var D = { k: 0.8, M: 10, P0: 1, t: 3 };
    var st = { k: D.k, M: D.M, P0: D.P0, t: D.t };
    var sk = ui.slider({ label: 'Hệ số tăng trưởng k', min: 0.1, max: 2, step: 0.05, value: st.k, decimals: 2, onInput: function (v) { st.k = v; B.build(draw); } });
    var sM = ui.slider({ label: 'Sức chứa M', min: 5, max: 50, step: 1, value: st.M, decimals: 0, onInput: function (v) { st.M = v; B.build(draw); } });
    var sP = ui.slider({ label: 'Giá trị đầu P₀', min: 0.1, max: 60, step: 0.1, value: st.P0, decimals: 1, onInput: function (v) { st.P0 = v; B.build(draw); } });
    var sT = ui.slider({ label: 'Thời điểm t', min: 0, max: 15, step: 0.1, value: st.t, decimals: 1, onInput: function (v) { st.t = v; B.build(draw); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.k = D.k; st.M = D.M; st.P0 = D.P0; st.t = D.t; sk.set(st.k); sM.set(st.M); sP.set(st.P0); sT.set(st.t); B.build(draw); }, 'btn secondary');
    var out = ui.readout([['P', 'P(t)'], ['dP', "P′(t) = kP(1 − P/M)"], ['max', 'Tốc độ lớn nhất kM/4'], ['ti', 'Thời điểm uốn t*'], ['pi', 'P tại điểm uốn'], ['lim', 'Giới hạn khi t → ∞']]);
    var B = GeoWidget.board2d(ui, { bbox: [-1, 12, 16, -1.2], axis: true, grid: true, keepAspect: false, aria: 'Đường cong logistic' });
    function P(t) { return st.M / (1 + ((st.M - st.P0) / st.P0) * Math.exp(-st.k * t)); }
    function tstar() { return st.P0 < st.M ? Math.log((st.M - st.P0) / st.P0) / st.k : NaN; }
    function refresh() {
      var p = P(st.t), ts = tstar();
      out('P', F(p, 3)); out('dP', F(st.k * p * (1 - p / st.M), 3)); out('max', F(st.k * st.M / 4, 3));
      out('ti', isFinite(ts) && ts >= 0 ? F(ts, 2) : 'không có (đã qua M/2 hoặc P₀ ≥ M)'); out('pi', isFinite(ts) && ts >= 0 ? F(st.M / 2, 2) : '–'); out('lim', F(st.M, 1));
    }
    function draw(board, C) {
      var top = Math.max(st.M, st.P0) * 1.12;
      board.setBoundingBox([-1, top, 16, -0.1 * top], false);
      var G = board.create('functiongraph', [P, 0, 15], { strokeColor: C.blue, strokeWidth: 3.5, highlight: false });
      board.create('line', [[0, st.M], [1, st.M]], { strokeColor: C.red, strokeWidth: 1.5, dash: 2, highlight: false });
      board.create('line', [[0, st.M / 2], [1, st.M / 2]], { strokeColor: C.green, strokeWidth: 1.5, dash: 2, highlight: false });
      var ts = tstar();
      if (isFinite(ts) && ts >= 0 && ts <= 15) board.create('point', [ts, st.M / 2], { name: 'U', size: 4, color: C.green, fixed: true });
      var g = board.create('glider', [st.t, P(st.t), G], { name: 'P', size: 5, color: C.orange });
      g.on('drag', function () { st.t = clamp(Math.round(g.X() * 10) / 10, 0, 15); sT.set(st.t); refresh(); });
      g.on('up', function () { B.build(draw); });
      refresh();
    }
    B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
