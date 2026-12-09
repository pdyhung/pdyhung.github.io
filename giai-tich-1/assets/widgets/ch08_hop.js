/* ch08_hop — hộp không nắp cắt từ tấm bìa vuông cạnh L: V(x) = x(L − 2x)², kéo x, thấy cực đại */
(function () {
  'use strict';
  var F = function (x, d) { return GeoWidget.fmt(x, d == null ? 3 : d); };
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  GeoWidget.register('ch08_hop', function (ui, el) {
    var D = { L: 12, x: 1.5 };
    var st = { L: D.L, x: D.x };
    var V = function (x) { return x * (st.L - 2 * x) * (st.L - 2 * x); };
    var Vp = function (x) { return (st.L - 2 * x) * (st.L - 6 * x); };
    var sL = ui.slider({ label: 'Cạnh tấm bìa L (cm)', min: 6, max: 30, step: 1, value: st.L, decimals: 0, onInput: function (v) { st.L = v; st.x = Math.min(st.x, v / 2 - 0.01); sx.set(st.x); rescale(); } });
    var sx = ui.slider({ label: 'Cạnh ô vuông cắt đi x (cm)', min: 0, max: 15, step: 0.01, value: st.x, decimals: 2, onInput: function (v) { st.x = clamp(v, 0, st.L / 2); if (st.x !== v) sx.set(st.x); place(); refresh(); } });
    var row = ui.row();
    ui.button(row, 'Đặt x tối ưu', function () { st.x = st.L / 6; sx.set(st.x); place(); refresh(); }, 'btn');
    ui.button(row, '↺ Đặt lại', function () { st.L = D.L; st.x = D.x; sL.set(st.L); sx.set(st.x); rescale(); }, 'btn secondary');
    var out = ui.readout([['b', 'Cạnh đáy L − 2x'], ['h', 'Chiều cao x'], ['v', 'Thể tích V(x)'], ['dv', "V′(x) = (L − 2x)(L − 6x)"], ['t', 'Trạng thái'], ['mx', 'Cực đại: x = L/6, V = 2L³/27']]);
    var B = GeoWidget.board2d(ui, { bbox: [-1, 160, 8, -30], axis: true, grid: true, keepAspect: false, aria: 'Đồ thị thể tích V theo x và điểm đang chọn' });
    var P;
    function vmax() { return 2 * st.L * st.L * st.L / 27; }
    function place() { if (P) P.moveTo([st.x, V(st.x)]); }
    function rescale() { if (B && B.board) B.board.setBoundingBox([-st.L / 12, vmax() * 1.25, st.L / 2 + st.L / 12, -vmax() * 0.2], false); if (B) B.build(draw); refresh(); }
    function refresh() {
      var x = st.x, d = Vp(x);
      out('b', F(st.L - 2 * x, 3) + ' cm'); out('h', F(x, 3) + ' cm'); out('v', F(V(x), 2) + ' cm³'); out('dv', F(d, 2));
      out('t', Math.abs(d) < 0.5 ? 'V′ ≈ 0: gần cực đại' : (d > 0 ? 'V′ > 0: V đang tăng' : 'V′ < 0: V đang giảm'));
      out('mx', 'x = ' + F(st.L / 6, 3) + ' cm, V = ' + F(vmax(), 2) + ' cm³');
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      var G = board.create('functiongraph', [V, 0, function () { return st.L / 2; }], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      board.create('point', [function () { return st.L / 6; }, vmax], { name: '', size: 4, color: C.red, fixed: true, withLabel: false, showInfobox: false });
      board.create('segment', [[function () { return st.x; }, 0], [function () { return st.x; }, function () { return V(st.x); }]], { strokeColor: C.muted, dash: 2, strokeWidth: 1.5, highlight: false });
      board.create('line', [[function () { return st.x; }, function () { return V(st.x); }], [function () { return st.x + 1; }, function () { return V(st.x) + Vp(st.x); }]], { strokeColor: C.orange, strokeWidth: 2, dash: 2, fixed: true, highlight: false });
      P = board.create('glider', [st.x, V(st.x), G], { name: 'V', size: 5, color: C.orange, label: { offset: [8, 10] } });
      P.on('drag', function () { st.x = clamp(+P.X().toFixed(2), 0, st.L / 2); sx.set(st.x); refresh(); });
      refresh();
    }
        rescale();
    el.__debug = function () { return st; };
  });
})();
