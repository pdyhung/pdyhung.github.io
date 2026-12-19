(function () {
  'use strict';
  /* Định lý diện tích mômen: diện tích M/EI giữa C và D, θ_D/C và t_D/C, tiếp tuyến tại C trên đường đàn hồi (phóng đại) */
  var CASES = {
    ss: { name: 'Dầm đơn giản 4 m, lực P giữa nhịp', def: { L: 4, sup: 'ss', loads: [{ t: 'P', x: 2, v: 20 }] }, C: 2, D: 0 },
    cant: { name: 'Công xôn 2 m, lực P ở đầu', def: { L: 2, sup: 'cant', loads: [{ t: 'P', x: 2, v: 10 }] }, C: 0, D: 2 },
    cw: { name: 'Công xôn 3 m, tải đều 4 kN/m', def: { L: 3, sup: 'cant', loads: [{ t: 'w', x1: 0, x2: 3, v: 4 }] }, C: 0, D: 3 }
  };
  GeoWidget.register('ch09_dien_tich', function (ui, el) {
    var EI = 13940, st = { k: 'ss', C: 2, D: 0 };
    var sel = ui.select({ label: 'Dầm', value: st.k, options: Object.keys(CASES).map(function (k) { return [k, CASES[k].name]; }), onChange: function (v) { st.k = v; st.C = CASES[v].C; st.D = CASES[v].D; sC.set(st.C); sD.set(st.D); redraw(); } });
    var sC = ui.slider({ label: 'Điểm C (tiếp tuyến)', min: 0, max: 4, step: 0.05, value: st.C, decimals: 2, unit: 'm', onInput: function (v) { st.C = Math.min(v, CASES[st.k].def.L); redraw(); } });
    var sD = ui.slider({ label: 'Điểm D', min: 0, max: 4, step: 0.05, value: st.D, decimals: 2, unit: 'm', onInput: function (v) { st.D = Math.min(v, CASES[st.k].def.L); redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.C = CASES[st.k].C; st.D = CASES[st.k].D; sC.set(st.C); sD.set(st.D); redraw(); }, 'btn secondary');
    var out = ui.readout([['a', 'Diện tích M/EI từ C tới D = θ_D − θ_C'], ['t', 't_D/C (mômen tĩnh đối với D)'], ['y', 'Kiểm tra: y_D − y_C − θ_C(x_D − x_C)']]);
    var B = GeoWidget.board2d(ui, { bbox: [-0.5, 2.2, 4.5, -3.6], axis: false, grid: false, keepAspect: false, ratio: 0.7, maxH: 420,
      hint: 'Trên: biểu đồ M/EI, phần tô là diện tích giữa C và D. Dưới: đường đàn hồi phóng đại, tiếp tuyến tại C (cam), đoạn đỏ là t_D/C', aria: 'Định lý diện tích mômen' });
    function solve() { var d = JSON.parse(JSON.stringify(CASES[st.k].def)); d.EI = EI; return GeoWidget.beamSolve(d); }
    function calc() {
      var r = solve(), a = st.C, b = st.D, n = 400, A = 0, T = 0, i;
      for (i = 0; i < n; i++) { var x = a + (b - a) * (i + 0.5) / n, f = r.M(x) / EI * (b - a) / n; A += f; T += f * (b - x); }
      return { r: r, A: A, T: T, chk: r.y(b) - r.y(a) - r.th(a) * (b - a) };
    }
    function draw(board, C0) {
      var M = GeoWidget.mech(board, C0), c = calc(), r = c.r, L = r.L, sx = 4 / L, X = function (x) { return x * sx; }, i;
      var mm = 1e-12; r.xs.forEach(function (x) { mm = Math.max(mm, Math.abs(r.M(x))); });
      var ky = 1.3 / mm, y0 = 0.6;
      M.line([X(0), y0], [X(L), y0], { color: C0.muted, width: 1 });
      var pts = r.xs.map(function (x) { return [X(x), y0 + r.M(x) * ky]; });
      board.create('curve', [pts.map(function (p) { return p[0]; }), pts.map(function (p) { return p[1]; })], { strokeColor: C0.blue, strokeWidth: 2, fixed: true, highlight: false });
      var a = Math.min(st.C, st.D), b = Math.max(st.C, st.D), sh = [[X(a), y0]];
      for (i = 0; i <= 80; i++) { var x = a + (b - a) * i / 80; sh.push([X(x), y0 + r.M(x) * ky]); }
      sh.push([X(b), y0]); if (b - a > 1e-6) M.poly(sh, { fill: C0.orange, opacity: 0.4, color: C0.orange, width: 1 });
      M.text([X(0) - 0.15, y0 + 1.3], 'M/EI', { color: C0.blue, size: 12, ax: 'left' });
      /* đường đàn hồi phóng đại */
      var ym = 1e-12; r.xs.forEach(function (x) { ym = Math.max(ym, Math.abs(r.y(x))); });
      var kd = 1.2 / ym, yb = -1.6, Y = function (v) { return yb + v * kd; };
      M.line([X(0), yb], [X(L), yb], { color: C0.border, width: 1, dash: 2 });
      var cp = r.xs.map(function (x) { return [X(x), Y(r.y(x))]; });
      board.create('curve', [cp.map(function (p) { return p[0]; }), cp.map(function (p) { return p[1]; })], { strokeColor: C0.text, strokeWidth: 2.5, fixed: true, highlight: false });
      var yc = r.y(st.C), tc = r.th(st.C), tan = function (x) { return Y(yc + tc * (x - st.C)); };
      M.line([X(0), tan(0)], [X(L), tan(L)], { color: C0.orange, width: 1.5 });
      M.line([X(st.D), tan(st.D)], [X(st.D), Y(r.y(st.D))], { color: C0.red, width: 3 });
      M.dot([X(st.C), Y(yc)], { color: C0.orange, size: 4 }); M.dot([X(st.D), Y(r.y(st.D))], { color: C0.red, size: 4 });
      M.text([X(st.C), Y(yc) + 0.3], 'C', { color: C0.orange, size: 13 }); M.text([X(st.D) + 0.12, Y(r.y(st.D)) - 0.25], 'D', { color: C0.red, size: 13 });
      M.text([X(L / 2), -3.3], 'đường đàn hồi (phóng đại), tiếp tuyến tại C', { color: C0.muted, size: 11 });
    }
    function redraw() {
      var c = calc();
      out('a', GeoWidget.sig(c.A * 1000, 4) + '·10⁻³ rad');
      out('t', GeoWidget.fmt(c.T * 1000, 3) + ' mm');
      out('y', GeoWidget.fmt(c.chk * 1000, 3) + ' mm (khớp với t_D/C)');
      if (B) B.build(draw);
    }
    redraw();
    el.__debug = function () { return { st: st, c: calc() }; };
  });
})();
