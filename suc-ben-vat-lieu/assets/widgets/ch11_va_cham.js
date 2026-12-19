(function () {
  'use strict';
  /* Vật rơi va vào gờ ở đầu thanh thép treo: hệ số động, δ_m, σ_m */
  GeoWidget.register('ch11_va_cham', function (ui, el) {
    var E = 200000;
    var D = { m: 20, h: 50, L: 1, d: 20 };
    var st = Object.assign({}, D);
    var mk = function (k, lab, mn, mx, stp, dec, u) { return ui.slider({ label: lab, min: mn, max: mx, step: stp, value: st[k], decimals: dec, unit: u, onInput: function (v) { st[k] = v; redraw(); } }); };
    var sl = [mk('m', 'Khối lượng vật', 1, 100, 1, 0, 'kg'), mk('h', 'Độ cao rơi h', 0, 200, 1, 0, 'mm'), mk('L', 'Chiều dài thanh L', 0.3, 3, 0.05, 2, 'm'), mk('d', 'Đường kính thanh d', 10, 40, 1, 0, 'mm')];
    var row = ui.row();
    ui.button(row, 'Đặt đột ngột (h = 0)', function () { st.h = 0; sl[1].set(0); redraw(); }, 'chip');
    ui.button(row, '↺ Đặt lại', function () { st = Object.assign({}, D); ['m', 'h', 'L', 'd'].forEach(function (k, i) { sl[i].set(st[k]); }); redraw(); }, 'btn secondary');
    var out = ui.readout([['s', 'δ_st; σ_st (đặt tĩnh)'], ['k', 'Hệ số động'], ['m', 'δ_m; σ_m (va chạm)'], ['e', 'Năng lượng thanh hấp thụ']]);
    var B = GeoWidget.board2d(ui, { bbox: [-3, 3.4, 5, -3.4], axis: false, grid: false, keepAspect: true, ratio: 0.72, maxH: 380,
      hint: 'Trái: thanh và vật rơi. Phải: so sánh σ tĩnh và σ va chạm (thang log)', aria: 'Vật rơi va vào thanh' });
    function calc() { var W = st.m * 9.81, A = Math.PI * st.d * st.d / 4, Lm = st.L * 1000, dst = W * Lm / (E * A), f = 1 + Math.sqrt(1 + 2 * st.h / dst), dm = dst * f; return { W: W, A: A, dst: dst, f: f, dm: dm, sst: W / A, sm: E * dm / Lm, U: W * (st.h + dm) }; }
    function draw(board, C) {
      var M = GeoWidget.mech(board, C), r = calc(), H = 1.2 + st.L * 1.3, w = 0.08 + st.d / 120, x0 = -1.5, top = 3;
      M.hatch([x0 - 0.6, top], [x0 + 0.6, top], [0, 1], 0.2, 6);
      M.poly([[x0 - w / 2, top], [x0 + w / 2, top], [x0 + w / 2, top - H], [x0 - w / 2, top - H]], { fill: C.fillBlue, color: C.text, width: 1.3 });
      M.poly([[x0 - 0.45, top - H - 0.12], [x0 + 0.45, top - H - 0.12], [x0 + 0.45, top - H], [x0 - 0.45, top - H]], { fill: C.muted, color: C.text, width: 1.2 });
      var hy = Math.min(2.2, st.h / 100), mb = 0.25 + Math.cbrt(st.m) * 0.08;
      M.poly([[x0 - 0.5, top - H + 0.35 + hy], [x0 + 0.5, top - H + 0.35 + hy], [x0 + 0.5, top - H + 0.35 + hy + mb], [x0 - 0.5, top - H + 0.35 + hy + mb]], { fill: C.orange, color: C.text, width: 1.2 });
      M.line([x0 + 0.5, top - H + 0.35 + hy], [x0 + 0.5, top - H + 0.35 + hy], { color: C.text });
      M.text([x0 + 0.8, top - H + 0.35 + hy / 2], 'h', { size: 13, ax: 'left' });
      M.text([x0 - 0.75, top - H / 2], 'L', { size: 13 });
      /* cột so sánh ứng suất (thang log từ 0,1 tới 1000 MPa) */
      var bx = 2.2, Y = function (s) { return -3 + (Math.log10(Math.max(s, 0.1)) + 1) / 4 * 6; };
      M.line([bx - 0.2, -3], [bx + 2.4, -3], { color: C.muted, width: 1 });
      [0.1, 1, 10, 100, 1000].forEach(function (v) { M.line([bx - 0.25, Y(v)], [bx - 0.1, Y(v)], { color: C.muted, width: 1 }); M.text([bx - 0.35, Y(v)], GeoWidget.fmt(v, v < 1 ? 1 : 0), { color: C.muted, size: 10, ax: 'right' }); });
      M.poly([[bx, -3], [bx + 0.8, -3], [bx + 0.8, Y(r.sst)], [bx, Y(r.sst)]], { fill: C.blue, color: C.blue, width: 1 });
      M.poly([[bx + 1.2, -3], [bx + 2, -3], [bx + 2, Y(r.sm)], [bx + 1.2, Y(r.sm)]], { fill: C.red, color: C.red, width: 1 });
      M.line([bx - 0.1, Y(250)], [bx + 2.3, Y(250)], { color: C.orange, width: 1.5, dash: 2 }); M.text([bx + 2.35, Y(250)], 'σ_Y', { color: C.orange, size: 11, ax: 'left' });
      M.text([bx + 0.4, Y(r.sst) + 0.25], 'tĩnh', { color: C.blue, size: 11 }); M.text([bx + 1.6, Math.min(Y(r.sm), 2.9) + 0.25], 'va chạm', { color: C.red, size: 11 });
    }
    function redraw() {
      var r = calc(), f = function (v, n) { return GeoWidget.fmt(v, n); };
      out('s', GeoWidget.sig(r.dst, 3) + ' mm; ' + GeoWidget.sig(r.sst, 3) + ' MPa');
      out('k', f(r.f, 1));
      out('m', f(r.dm, 3) + ' mm; ' + f(r.sm, 1) + ' MPa' + (r.sm > 250 ? ' (vượt σ_Y, công thức đàn hồi không còn đúng)' : ''));
      out('e', f(r.U / 1000, 2) + ' J');
      if (B) B.build(draw);
    }
    redraw();
    el.__debug = function () { return { st: st, r: calc() }; };
  });
})();
