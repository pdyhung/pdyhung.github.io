(function () {
  'use strict';
  /* Thép góc L: mômen quán tính theo trục xoay u–v, trục chính, vòng Mohr quán tính */
  GeoWidget.register('ch12_chinh', function (ui, el) {
    var D = { a: 150, b: 100, t: 10, th: 0 };
    var st = Object.assign({}, D);
    var mk = function (k, lab, mn, mx, stp, u) { return ui.slider({ label: lab, min: mn, max: mx, step: stp, value: st[k], decimals: 0, unit: u, onInput: function (v) { st[k] = v; redraw(); } }); };
    var sl = [mk('a', 'Cánh đứng a', 40, 200, 5, 'mm'), mk('b', 'Cánh ngang b', 40, 200, 5, 'mm'), mk('t', 'Chiều dày t', 5, 25, 1, 'mm'), mk('th', 'Góc xoay trục θ', -90, 90, 1, '°')];
    var row = ui.row();
    ui.button(row, 'Xoay tới trục chính', function () { st.th = Math.round(calc().tp * 10) / 10; sl[3].set(st.th); redraw(); }, 'chip');
    ui.button(row, '↺ Đặt lại', function () { st = Object.assign({}, D); ['a', 'b', 't', 'th'].forEach(function (k, i) { sl[i].set(st[k]); }); redraw(); }, 'btn secondary');
    var out = ui.readout([['g', 'Trọng tâm (x̄; ȳ) từ góc ngoài'], ['x', 'I_x; I_y; I_xy (qua trọng tâm)'], ['u', 'I_u; I_v; I_uv tại θ'], ['p', 'I_max; I_min; θ_p']]);
    var B = GeoWidget.board2d(ui, { bbox: [-1.25, 1.25, 3.05, -1.25], axis: false, grid: false, keepAspect: true, ratio: 0.58, maxH: 380,
      hint: 'Trái: mặt cắt, trục x–y (xám), trục u–v (cam), trục chính (xanh lá). Phải: vòng Mohr quán tính, ngang là I, đứng là I_xy.', aria: 'Mômen quán tính chính của thép góc' });
    function calc() {
      var a = st.a, b = st.b, t = Math.min(st.t, a - 1, b - 1);
      var P = [[t, a, t / 2, a / 2], [b - t, t, t + (b - t) / 2, t / 2]], A = 0, Sx = 0, Sy = 0;
      P.forEach(function (p) { var ar = p[0] * p[1]; A += ar; Sx += ar * p[2]; Sy += ar * p[3]; });
      var xb = Sx / A, yb = Sy / A, Ix = 0, Iy = 0, Ixy = 0;
      P.forEach(function (p) { var ar = p[0] * p[1]; Ix += p[0] * Math.pow(p[1], 3) / 12 + ar * Math.pow(p[3] - yb, 2); Iy += p[1] * Math.pow(p[0], 3) / 12 + ar * Math.pow(p[2] - xb, 2); Ixy += ar * (p[2] - xb) * (p[3] - yb); });
      var Cc = (Ix + Iy) / 2, R = Math.sqrt(Math.pow((Ix - Iy) / 2, 2) + Ixy * Ixy), q = st.th * Math.PI / 180;
      var Iu = Cc + (Ix - Iy) / 2 * Math.cos(2 * q) - Ixy * Math.sin(2 * q), Iv = 2 * Cc - Iu, Iuv = (Ix - Iy) / 2 * Math.sin(2 * q) + Ixy * Math.cos(2 * q);
      var tp = 0.5 * Math.atan2(-2 * Ixy, Ix - Iy) * 180 / Math.PI;
      return { P: P, t: t, A: A, xb: xb, yb: yb, Ix: Ix, Iy: Iy, Ixy: Ixy, C: Cc, R: R, Iu: Iu, Iv: Iv, Iuv: Iuv, tp: tp };
    }
    function draw(board, C) {
      var M = GeoWidget.mech(board, C), r = calc(), s = 1.9 / Math.max(st.a, st.b), ox = -r.xb * s, oy = -r.yb * s;
      r.P.forEach(function (p) { M.poly([[ox + (p[2] - p[0] / 2) * s, oy + (p[3] - p[1] / 2) * s], [ox + (p[2] + p[0] / 2) * s, oy + (p[3] - p[1] / 2) * s], [ox + (p[2] + p[0] / 2) * s, oy + (p[3] + p[1] / 2) * s], [ox + (p[2] - p[0] / 2) * s, oy + (p[3] + p[1] / 2) * s]], { fill: C.fillBlue, opacity: 0.6, color: C.fillBlue, width: 0.5 }); });
      M.poly([[ox, oy], [ox + st.b * s, oy], [ox + st.b * s, oy + r.t * s], [ox + r.t * s, oy + r.t * s], [ox + r.t * s, oy + st.a * s], [ox, oy + st.a * s]], { fill: C.fillBlue, opacity: 0, color: C.text, width: 1.5 });
      var ax = function (deg, col, len, lab, dash) { var q = deg * Math.PI / 180, c = Math.cos(q), sn = Math.sin(q); M.line([-len * c, -len * sn], [len * c, len * sn], { color: col, width: 1.4, dash: dash }); M.text([(len + 0.08) * c, (len + 0.08) * sn], lab, { color: col, size: 12 }); };
      ax(0, C.muted, 1.1, 'x', 0); ax(90, C.muted, 1.1, 'y', 0);
      ax(r.tp, C.green, 1.15, '1', 2); ax(r.tp + 90, C.green, 1.15, '2', 2);
      ax(st.th, C.orange, 1.0, 'u', 0); ax(st.th + 90, C.orange, 1.0, 'v', 0);
      M.dot([0, 0], { color: C.red, size: 4 });
      /* vòng Mohr */
      var x0 = 1.0, k = 1.95 / (r.C + r.R), X = function (I) { return x0 + I * k; }, Y = function (J) { return -J * k; };
      M.line([x0, 0], [x0 + 2.0, 0], { color: C.muted, width: 1 }); M.line([x0, -1.1], [x0, 1.1], { color: C.muted, width: 1 });
      M.text([x0 + 2.0, 0.1], 'I', { color: C.muted, size: 12, ax: 'right' }); M.text([x0 + 0.08, 1.05], 'I_xy', { color: C.muted, size: 11, ax: 'left' });
      board.create('circle', [[X(r.C), 0], r.R * k], { fixed: true, highlight: false, strokeColor: C.blue, strokeWidth: 2, fillOpacity: 0 });
      M.line([X(r.Ix), Y(r.Ixy)], [X(r.Iy), Y(-r.Ixy)], { color: C.muted, width: 1.2 });
      M.dot([X(r.Ix), Y(r.Ixy)], { color: C.muted, size: 3 }); M.text([X(r.Ix) + 0.08, Y(r.Ixy) + 0.08], 'x', { color: C.muted, size: 12 });
      M.line([X(r.Iu), Y(r.Iuv)], [X(r.Iv), Y(-r.Iuv)], { color: C.orange, width: 1.5 });
      M.dot([X(r.Iu), Y(r.Iuv)], { color: C.orange, size: 4 }); M.text([X(r.Iu) + 0.08, Y(r.Iuv) - 0.1], 'u', { color: C.orange, size: 12 });
      M.dot([X(r.C + r.R), 0], { color: C.green, size: 3 }); M.dot([X(r.C - r.R), 0], { color: C.green, size: 3 });
    }
    function redraw() {
      var r = calc(), f = GeoWidget.fmt, m = function (v) { return f(v / 1e6, 3); };
      out('g', f(r.xb, 2) + '; ' + f(r.yb, 2) + ' mm');
      out('x', m(r.Ix) + '; ' + m(r.Iy) + '; ' + m(r.Ixy) + ' (·10⁶ mm⁴)');
      out('u', m(r.Iu) + '; ' + m(r.Iv) + '; ' + m(r.Iuv) + ' (·10⁶ mm⁴)');
      out('p', m(r.C + r.R) + '; ' + m(r.C - r.R) + ' (·10⁶ mm⁴); ' + f(r.tp, 1) + '°');
      if (B) B.build(draw);
    }
    redraw();
    el.__debug = function () { return calc(); };
  });
})();
