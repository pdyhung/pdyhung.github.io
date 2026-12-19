(function () {
  'use strict';
  /* Chọn đường kính trục đặc chịu uốn hai phương và xoắn theo Tresca và von Mises */
  GeoWidget.register('ch08_truc_uon_xoan', function (ui, el) {
    var D = { My: 0.9, Mz: 0.8, T: 0.9, ta: 60 };
    var st = Object.assign({}, D);
    var s1 = ui.slider({ label: 'Mômen uốn M_y', min: 0, max: 5, step: 0.05, value: st.My, decimals: 2, unit: 'kN·m', onInput: function (v) { st.My = v; redraw(); } });
    var s2 = ui.slider({ label: 'Mômen uốn M_z', min: 0, max: 5, step: 0.05, value: st.Mz, decimals: 2, unit: 'kN·m', onInput: function (v) { st.Mz = v; redraw(); } });
    var s3 = ui.slider({ label: 'Mômen xoắn T', min: 0, max: 5, step: 0.05, value: st.T, decimals: 2, unit: 'kN·m', onInput: function (v) { st.T = v; redraw(); } });
    var s4 = ui.slider({ label: 'τ_cp (σ_cp = 2τ_cp)', min: 20, max: 150, step: 1, value: st.ta, unit: 'MPa', onInput: function (v) { st.ta = v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st = Object.assign({}, D); s1.set(st.My); s2.set(st.Mz); s3.set(st.T); s4.set(st.ta); redraw(); }, 'btn secondary');
    var out = ui.readout([['m', 'M tổng hợp; √(M² + T²)'], ['t', 'Đường kính theo Tresca'], ['v', 'Đường kính theo von Mises'], ['r', 'Tỉ lệ T/M']]);
    var B = GeoWidget.board2d(ui, { bbox: [-3.3, 2.2, 3.3, -2.2], axis: false, grid: false, keepAspect: true, ratio: 0.62, maxH: 340,
      hint: 'Trái: vectơ mômen uốn M_y, M_z và tổng hợp M. Phải: mặt cắt trục theo hai đường kính', aria: 'Mômen uốn tổng hợp và đường kính trục' });
    function calc() {
      var M = Math.hypot(st.My, st.Mz), e = Math.hypot(M, st.T), c = Math.cbrt(2 * e * 1e6 / (Math.PI * st.ta)), dv = Math.cbrt(32 * Math.sqrt(M * M + 0.75 * st.T * st.T) * 1e6 / (Math.PI * 2 * st.ta));
      return { M: M, e: e, dt: 2 * c, dv: dv };
    }
    function draw(board, C) {
      var M = GeoWidget.mech(board, C), r = calc(), k = 1.5 / Math.max(st.My, st.Mz, r.M, 0.1), ox = -1.9, oy = -0.9;
      M.line([ox - 0.3, oy], [ox + 1.8, oy], { color: C.muted, width: 1 }); M.line([ox, oy - 0.3], [ox, oy + 1.8], { color: C.muted, width: 1 });
      if (st.My > 0) M.force([ox, oy], [ox + st.My * k, oy], 'M_y', { color: C.blue, width: 2.5, labelAt: [ox + st.My * k, oy - 0.2], fontSize: 12 });
      if (st.Mz > 0) M.force([ox, oy], [ox, oy + st.Mz * k], 'M_z', { color: C.green, width: 2.5, labelAt: [ox - 0.3, oy + st.Mz * k], fontSize: 12 });
      if (r.M > 0) M.force([ox, oy], [ox + st.My * k, oy + st.Mz * k], 'M', { color: C.red, width: 3, labelAt: [ox + st.My * k + 0.2, oy + st.Mz * k + 0.15], fontSize: 13 });
      var cx = 1.6, sc = 1.7 / Math.max(r.dt, r.dv, 1);
      board.create('circle', [[cx, 0], r.dt / 2 * sc], { strokeColor: C.orange, strokeWidth: 2.5, fillColor: C.fillBlue, fillOpacity: 0.4, fixed: true, highlight: false });
      board.create('circle', [[cx, 0], r.dv / 2 * sc], { strokeColor: C.blue, strokeWidth: 2, dash: 2, fillColor: 'none', fixed: true, highlight: false });
      M.text([cx, -1.95], 'cam: Tresca; xanh: von Mises', { color: C.muted, size: 11 });
    }
    function redraw() {
      var r = calc(), f = function (v, n) { return GeoWidget.fmt(v, n); };
      out('m', f(r.M, 3) + '; ' + f(r.e, 3) + ' kN·m');
      out('t', f(r.dt, 1) + ' mm');
      out('v', f(r.dv, 1) + ' mm');
      out('r', r.M > 0 ? f(st.T / r.M, 2) : '—');
      if (B) B.build(draw);
    }
    redraw();
    el.__debug = function () { return { st: st, r: calc() }; };
  });
})();
