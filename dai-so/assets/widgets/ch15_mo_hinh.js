(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  GeoWidget.register('ch15_mo_hinh', function (ui, el) {
    var D = { P: 200, p: 15, t: 4 }, st = { P: 200, p: 15, t: 4 };
    var sP = ui.slider({ label: 'P₀: giá trị ban đầu', min: 10, max: 1000, step: 10, value: st.P, decimals: 0, onInput: function (v) { st.P = v; B.build(draw); } });
    var sp = ui.slider({ label: 'p: % thay đổi mỗi kỳ (âm = giảm)', min: -50, max: 100, step: 1, value: st.p, decimals: 0, unit: '%', onInput: function (v) { st.p = v; B.build(draw); } });
    var st_ = ui.slider({ label: 't: số kỳ', min: 0, max: 20, step: 0.5, value: st.t, decimals: 1, onInput: function (v) { st.t = v; B.build(draw); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.P = D.P; st.p = D.p; st.t = D.t; sP.set(D.P); sp.set(D.p); st_.set(D.t); B.build(draw); }, 'btn secondary');
    var out = ui.readout([['fm', 'Mô hình'], ['r', 'Hệ số nhân mỗi kỳ r = 1 + p/100'], ['Pt', 'Giá trị tại t'], ['dl', 'Thay đổi trong 1 kỳ tại t'], ['dbl', 'Thời gian gấp đôi / giảm một nửa'], ['tab', 'Bảng t = 0, 1, 2, 3, 4']]);
    var B = GeoWidget.board2d(ui, { bbox: [-1, 2000, 21, -200], axis: true, grid: false, keepAspect: false, aria: 'Đồ thị mô hình mũ P(t) = P0·r^t' });
    function F(t) { return st.P * Math.pow(1 + st.p / 100, t); }
    function refresh() {
      var r = 1 + st.p / 100;
      out('fm', 'P(t) = ' + f(st.P, 0) + ' · ' + f(r, 2) + '^t');
      out('r', f(r, 3) + (st.p > 0 ? ' (tăng trưởng)' : st.p < 0 ? ' (suy giảm)' : ' (không đổi)'));
      out('Pt', f(F(st.t), 2));
      out('dl', f(F(st.t + 1) - F(st.t), 2) + ' (' + f(st.p, 0) + '% của ' + f(F(st.t), 2) + ')');
      out('dbl', st.p > 0 ? 'gấp đôi sau ≈ ' + f(Math.log(2) / Math.log(r), 2) + ' kỳ' : st.p < 0 ? 'giảm một nửa sau ≈ ' + f(Math.log(0.5) / Math.log(r), 2) + ' kỳ' : 'không đổi');
      out('tab', [0, 1, 2, 3, 4].map(function (k) { return f(F(k), 1); }).join(' ; '));
    }
    function draw(board, C) {
      var top = Math.max(st.P * 1.3, Math.min(F(20), st.P * 40) * 1.1);
      board.setBoundingBox([-1, top, 21, -top * 0.08], false);
      board.create('functiongraph', [F, 0, 20], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      board.create('line', [[0, st.P], [1, st.P]], { strokeColor: C.muted, dash: 2, strokeWidth: 1, fixed: true, highlight: false });
      board.create('point', [function () { return st.t; }, function () { return F(st.t); }], { name: '', size: 6, color: C.orange, fixed: true });
      board.create('point', [0, st.P], { name: '', size: 4, color: C.green, fixed: true });
      board.create('text', [function () { return st.t + 0.4; }, function () { return F(st.t) + top * 0.05; }, function () { return 't = ' + f(st.t, 1) + ', P = ' + f(F(st.t), 1); }], { color: C.orange, fixed: true });
      refresh();
    }
    B.build(draw); refresh();
    el.__debug = function () { return st; };
  });
})();
