(function () {
  'use strict';
  /* Mặt cắt trục tròn đặc/rỗng chịu xoắn: mũi tên ứng suất tiếp tỉ lệ ρ, biểu đồ τ(ρ) */
  GeoWidget.register('ch03_truc_xoan', function (ui, el) {
    var D = { T: 2, d: 50, k: 0 };
    var st = Object.assign({}, D);
    var sT = ui.slider({ label: 'Mômen xoắn T', min: 0, max: 10, step: 0.1, value: st.T, decimals: 1, unit: 'kN·m', onInput: function (v) { st.T = v; redraw(); } });
    var sd = ui.slider({ label: 'Đường kính ngoài d', min: 20, max: 120, step: 1, value: st.d, unit: 'mm', onInput: function (v) { st.d = v; redraw(); } });
    var sk = ui.slider({ label: 'Tỉ số đường kính trong / ngoài', min: 0, max: 0.9, step: 0.01, value: st.k, decimals: 2, onInput: function (v) { st.k = v; redraw(); } });
    var row = ui.row();
    ui.button(row, 'Ví dụ 2', function () { st.T = 3; st.d = 60; st.k = 2 / 3; sT.set(3); sd.set(60); sk.set(2 / 3); redraw(); }, 'chip');
    ui.button(row, '↺ Đặt lại', function () { st = Object.assign({}, D); sT.set(st.T); sd.set(st.d); sk.set(st.k); redraw(); }, 'btn secondary');
    var out = ui.readout([['J', 'J'], ['tmax', 'τ_max (mặt ngoài)'], ['tmin', 'τ ở mặt trong'], ['r', 'So với trục đặc cùng d: J / khối lượng']]);
    var B = GeoWidget.board2d(ui, { bbox: [-3.4, 3, 7.6, -3], axis: false, grid: false, ratio: 0.55, maxH: 400,
      hint: 'Trái: mặt cắt, mũi tên là ứng suất tiếp. Phải: τ theo khoảng cách ρ tới tâm', aria: 'Mặt cắt trục tròn chịu xoắn và biểu đồ ứng suất tiếp' });
    function calc() {
      var c = st.d / 2, c1 = st.k * c, J = Math.PI / 2 * (Math.pow(c, 4) - Math.pow(c1, 4)), T = st.T * 1e6;
      return { c: c, c1: c1, J: J, tmax: T * c / J, tmin: T * c1 / J, rJ: 1 - Math.pow(st.k, 4), rA: 1 - st.k * st.k };
    }
    function draw(board, C) {
      var M = GeoWidget.mech(board, C), r = calc(), R = 2.5, R1 = R * st.k;
      board.create('circle', [[0, 0], R], { fixed: true, highlight: false, strokeColor: C.text, strokeWidth: 2, fillColor: C.fillBlue, fillOpacity: 1 });
      if (R1 > 0.01) board.create('circle', [[0, 0], R1], { fixed: true, highlight: false, strokeColor: C.text, strokeWidth: 1.5, fillColor: C.bg, fillOpacity: 1 });
      var Lmax = 1.1;
      for (var a = 0; a < 4; a++) {
        var ang = a * Math.PI / 2 + Math.PI / 4, ux = Math.cos(ang), uy = Math.sin(ang), tx = -uy, ty = ux;
        M.line([R1 * ux, R1 * uy], [R * ux, R * uy], { color: C.muted, width: 1, dash: 2 });
        for (var j = 0; j <= 4; j++) {
          var rho = R1 + (R - R1) * j / 4, L = Lmax * rho / R * Math.min(1, st.T / 4 + 0.15);
          if (rho < 0.05 || L < 0.05) continue;
          var p = [rho * ux, rho * uy];
          board.create('arrow', [p, [p[0] + L * tx, p[1] + L * ty]], { fixed: true, highlight: false, strokeColor: C.orange, strokeWidth: 1.8, lastArrow: { type: 2, size: 3 } });
        }
      }
      M.text([0, -R - 0.3], 'T = ' + GeoWidget.fmt(st.T, 1) + ' kN·m', { size: 13 });
      /* biểu đồ τ(ρ) */
      var x0 = 3.6, x1 = 7.2, H = 2.4, y0 = -2.2;
      M.line([x0, y0], [x1, y0], { color: C.muted, width: 1 }); M.line([x0, y0], [x0, y0 + H + 0.3], { color: C.muted, width: 1 });
      M.text([x1, y0 - 0.25], 'ρ', { color: C.muted, size: 13 }); M.text([x0 - 0.3, y0 + H + 0.3], 'τ', { color: C.muted, size: 13 });
      var X = function (rho) { return x0 + (x1 - x0) * rho / r.c; };
      var Y = function (t) { return y0 + H * t / Math.max(r.tmax, 1e-9); };
      M.line([X(0), Y(0)], [X(r.c), Y(r.tmax)], { color: C.muted, width: 1, dash: 2 });
      if (st.T > 0) M.poly([[X(r.c1), y0], [X(r.c), y0], [X(r.c), Y(r.tmax)], [X(r.c1), Y(r.tmin)]], { fill: C.fillOrange, color: C.orange });
      M.text([X(r.c), Y(r.tmax) + 0.25], GeoWidget.fmt(r.tmax, 1) + ' MPa', { color: C.orange, size: 12, ax: 'right' });
      if (st.k > 0) M.text([X(r.c1), Y(r.tmin) + 0.25], GeoWidget.fmt(r.tmin, 1), { color: C.orange, size: 12 });
    }
    function redraw() {
      var r = calc();
      out('J', GeoWidget.fmt(r.J / 1e4, 1) + ' cm⁴');
      out('tmax', GeoWidget.fmt(r.tmax, 1) + ' MPa');
      out('tmin', st.k > 0 ? GeoWidget.fmt(r.tmin, 1) + ' MPa' : '0 (trục đặc, ở tâm)');
      out('r', GeoWidget.fmt(r.rJ * 100, 1) + ' % / ' + GeoWidget.fmt(r.rA * 100, 1) + ' %');
      if (B) B.build(draw);
    }
    redraw();
    el.__debug = function () { return { st: st, r: calc() }; };
  });
})();
