(function () {
  'use strict';
  /* Tấm rộng D = 80 mm, dày t = 10 mm, lỗ tròn d; phân bố σ trên tiết diện qua tâm lỗ (dạng gần đúng) */
  GeoWidget.register('ch02_tap_trung_ung_suat', function (ui, el) {
    var Dw = 80, t = 10;
    var D = { d: 20, P: 60 };
    var st = Object.assign({}, D);
    var sd = ui.slider({ label: 'Đường kính lỗ d', min: 2, max: 60, step: 1, value: st.d, unit: 'mm', onInput: function (v) { st.d = v; redraw(); } });
    var sP = ui.slider({ label: 'Lực kéo P', min: 0, max: 150, step: 1, value: st.P, unit: 'kN', onInput: function (v) { st.P = v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st = Object.assign({}, D); sd.set(st.d); sP.set(st.P); redraw(); }, 'btn secondary');
    var out = ui.readout([['an', 'Tiết diện thực A_net = (D − d)t'], ['st', 'σ_tb = P/A_net'], ['k', 'K ≈ 2 + (1 − d/D)³'], ['sm', 'σ_max = K·σ_tb']]);
    var B = GeoWidget.board2d(ui, { bbox: [-6.6, 3.3, 6.6, -3.3], axis: false, grid: false, ratio: 0.62, maxH: 420,
      hint: 'Trái: nửa tấm đã cắt qua tâm lỗ. Phải: ứng suất pháp trên mặt cắt (dài hơn = lớn hơn)', aria: 'Tấm có lỗ tròn và phân bố ứng suất quanh lỗ' });
    function calc() {
      var An = (Dw - st.d) * t, s = st.P * 1000 / An, K = 2 + Math.pow(1 - st.d / Dw, 3);
      return { An: An, s: s, K: K, sm: K * s };
    }
    function profile(r, R, stb, smax) {        // σ(y) trên đoạn y ∈ [r, R]
      var f = function (y) { return 1 + r * r / (2 * y * y) + 3 * Math.pow(r, 4) / (2 * Math.pow(y, 4)); }, fR = f(R), n = 200, gbar = 0, i;
      for (i = 0; i < n; i++) { var y = r + (R - r) * (i + 0.5) / n; gbar += (f(y) - fR) / n; }
      var c = (smax - stb) / ((f(r) - fR) - gbar), b = stb - c * gbar;
      return function (y) { return c * (f(y) - fR) + b; };
    }
    function draw(board, C) {
      var M = GeoWidget.mech(board, C), r = calc(), k = 2.6 / (Dw / 2), R = Dw / 2 * k, rr = st.d / 2 * k;
      /* nửa tấm bên trái (cắt tại x = 0) */
      var arc = []; for (var i = 0; i <= 40; i++) { var a = -Math.PI / 2 + Math.PI * i / 40; arc.push([-rr * Math.cos(a), -rr * Math.sin(a)]); }
      M.poly([[-6, -R], [0, -R], [0, -rr]].concat(arc.slice().reverse()).concat([[0, rr], [0, R], [-6, R]]), { fill: C.fillBlue, color: C.text, width: 1.5 });
      if (st.P > 0) M.force([-6, 0], [-6.5, 0], 'P', { ly: 0.4, lx: -0.2 });
      M.line([0, -R - 0.3], [0, R + 0.3], { color: C.yellow, width: 1.5, dash: 3 });
      /* phân bố ứng suất bên phải */
      var f = profile(st.d / 2, Dw / 2, r.s, r.sm), scale = 5.8 / Math.max(r.sm, 1);
      [1, -1].forEach(function (sg) {
        board.create('curve', [function (u) { return f(u) * scale; }, function (u) { return sg * u * k; }, st.d / 2, Dw / 2], { strokeColor: C.orange, strokeWidth: 2.5, fixed: true, highlight: false });
        for (var j = 0; j <= 6; j++) {
          var y = st.d / 2 + (Dw / 2 - st.d / 2) * j / 6, L = f(y) * scale;
          if (L > 0.15) board.create('arrow', [[0, sg * y * k], [L, sg * y * k]], { fixed: true, highlight: false, strokeColor: C.orange, strokeWidth: 1.2, strokeOpacity: 0.6, lastArrow: { type: 2, size: 3 } });
        }
      });
      M.line([r.s * scale, -R], [r.s * scale, R], { color: C.blue, width: 1.5, dash: 2 });
      M.text([r.s * scale + 0.1, R + 0.35], 'σ_tb', { color: C.blue, size: 13, ax: 'left' });
      M.text([r.sm * scale, rr + 0.35], 'σ_max = ' + GeoWidget.fmt(r.sm, 0) + ' MPa', { color: C.orange, size: 13, ax: 'right' });
    }
    function redraw() {
      var r = calc();
      out('an', GeoWidget.fmt(r.An, 0) + ' mm²');
      out('st', GeoWidget.fmt(r.s, 1) + ' MPa');
      out('k', GeoWidget.fmt(r.K, 3));
      out('sm', GeoWidget.fmt(r.sm, 1) + ' MPa');
      if (B) B.build(draw);
    }
    redraw();
    el.__debug = function () { return { st: st, r: calc() }; };
  });
})();
