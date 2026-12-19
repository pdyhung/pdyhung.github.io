(function () {
  'use strict';
  /* Từ công suất, tốc độ → mômen xoắn → đường kính trục đặc / rỗng */
  GeoWidget.register('ch03_thiet_ke_truc', function (ui, el) {
    var D = { P: 15, n: 1450, tau: 40, k: 0 };
    var st = Object.assign({}, D);
    var s1 = ui.slider({ label: 'Công suất P', min: 0.5, max: 300, step: 0.5, value: st.P, decimals: 1, unit: 'kW', onInput: function (v) { st.P = v; redraw(); } });
    var s2 = ui.slider({ label: 'Tốc độ quay n', min: 50, max: 3000, step: 10, value: st.n, unit: 'vòng/phút', onInput: function (v) { st.n = v; redraw(); } });
    var s3 = ui.slider({ label: 'τ cho phép', min: 20, max: 120, step: 1, value: st.tau, unit: 'MPa', onInput: function (v) { st.tau = v; redraw(); } });
    var s4 = ui.slider({ label: 'Tỉ số d trong / d ngoài', min: 0, max: 0.9, step: 0.05, value: st.k, decimals: 2, onInput: function (v) { st.k = v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st = Object.assign({}, D); s1.set(st.P); s2.set(st.n); s3.set(st.tau); s4.set(st.k); redraw(); }, 'btn secondary');
    var out = ui.readout([['f', 'Tần số f = n/60'], ['T', 'Mômen xoắn T = P/(2πf)'], ['d', 'Đường kính ngoài cần (làm tròn lên)'], ['m', 'Khối lượng so với trục đặc cùng khả năng']]);
    var B = GeoWidget.board2d(ui, { bbox: [-4, 3.2, 4, -3.2], axis: false, grid: false, ratio: 0.7, maxH: 380,
      hint: 'Mặt cắt trục cần dùng, vẽ theo tỉ lệ (lưới 10 mm)', aria: 'Mặt cắt trục được chọn' });
    function calc() {
      var f = st.n / 60, T = st.P * 1000 / (2 * Math.PI * f), c = Math.cbrt(2 * T * 1000 / (Math.PI * st.tau * (1 - Math.pow(st.k, 4))));
      var d = Math.ceil(2 * c - 1e-9), cs = Math.cbrt(2 * T * 1000 / (Math.PI * st.tau));
      var mass = (1 - st.k * st.k) * c * c / (cs * cs);
      return { f: f, T: T, d: d, di: st.k * d, mass: mass };
    }
    function draw(board, C) {
      var M = GeoWidget.mech(board, C), r = calc(), s = 2.8 / Math.max(60, r.d / 2 * 1.05);   // mm → đơn vị vẽ
      for (var g = -150; g <= 150; g += 10) { if (Math.abs(g * s) > 3.1) continue; M.line([g * s, -3.1], [g * s, 3.1], { color: C.border, width: 0.4 }); M.line([-3.1, g * s], [3.1, g * s], { color: C.border, width: 0.4 }); }
      board.create('circle', [[0, 0], r.d / 2 * s], { fixed: true, highlight: false, strokeColor: C.text, strokeWidth: 2, fillColor: C.fillBlue, fillOpacity: 1 });
      if (st.k > 0) board.create('circle', [[0, 0], r.di / 2 * s], { fixed: true, highlight: false, strokeColor: C.text, strokeWidth: 1.5, fillColor: C.bg, fillOpacity: 1 });
      M.text([0, -r.d / 2 * s - 0.3], 'd = ' + r.d + ' mm' + (st.k > 0 ? ', d trong ≈ ' + GeoWidget.fmt(r.di, 1) + ' mm' : ''), { size: 13 });
    }
    function redraw() {
      var r = calc();
      out('f', GeoWidget.fmt(r.f, 2) + ' Hz');
      out('T', GeoWidget.fmt(r.T, 1) + ' N·m');
      out('d', r.d + ' mm');
      out('m', GeoWidget.fmt(r.mass * 100, 0) + ' %');
      if (B) B.build(draw);
    }
    redraw();
    el.__debug = function () { return { st: st, r: calc() }; };
  });
})();
