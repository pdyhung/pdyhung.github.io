(function () {
  'use strict';
  /* Thanh cứng dài L, chân khớp có lò xo xoắn K, đỉnh chịu lực nén P; so sánh Kθ với PL sin θ */
  GeoWidget.register('ch10_mo_hinh', function (ui, el) {
    var D = { P: 40, K: 50, L: 1, th: 2 };
    var st = Object.assign({}, D);
    var mk = function (k, lab, mn, mx, stp, dec, u) { return ui.slider({ label: lab, min: mn, max: mx, step: stp, value: st[k], decimals: dec, unit: u, onInput: function (v) { st[k] = v; redraw(); } }); };
    var sl = [mk('P', 'Lực nén P', 0, 120, 1, 0, 'kN'), mk('K', 'Độ cứng lò xo K', 10, 100, 1, 0, 'kN·m/rad'), mk('L', 'Chiều dài L', 0.5, 2, 0.05, 2, 'm'), mk('th', 'Độ lệch θ', 0.5, 25, 0.5, 1, '°')];
    var row = ui.row();
    ui.button(row, 'Đặt P = P_cr', function () { st.P = st.K / st.L; sl[0].set(st.P); redraw(); }, 'chip');
    ui.button(row, '↺ Đặt lại', function () { st = Object.assign({}, D); ['P', 'K', 'L', 'th'].forEach(function (k, i) { sl[i].set(st[k]); }); redraw(); }, 'btn secondary');
    var out = ui.readout([['c', 'Tải trọng tới hạn P_cr = K/L'], ['m', 'Mômen lò xo Kθ; mômen lật PL sin θ'], ['k', 'Kết luận']]);
    var B = GeoWidget.board2d(ui, { bbox: [-3.2, 3.3, 6.4, -1.4], axis: false, grid: false, keepAspect: true, ratio: 0.55, maxH: 360,
      hint: 'Trái: thanh lệch góc θ. Phải: mômen theo θ, xanh lá là lò xo, đỏ là mômen lật', aria: 'Mô hình ổn định thanh cứng có lò xo' });
    function draw(board, C) {
      var M = GeoWidget.mech(board, C), t = st.th * Math.PI / 180, H = 2.4, bx = -1.4, i;
      M.hatch([bx - 0.7, -0.15], [bx + 0.7, -0.15], [0, -1], 0.25, 7);
      M.line([bx, 0], [bx, H + 0.3], { color: C.border, width: 1, dash: 2 });
      var tip = [bx + H * Math.sin(t), H * Math.cos(t)];
      M.line([bx, 0], tip, { color: C.blue, width: 6 });
      M.dot([bx, 0], { color: C.text, size: 4, fill: C.bg });
      var sp = []; for (i = 0; i <= 40; i++) { var a = Math.PI / 2 + i / 40 * Math.PI * 1.4, r = 0.18 + 0.12 * i / 40; sp.push([bx + r * Math.cos(a), r * Math.sin(a) + 0.05]); }
      board.create('curve', [sp.map(function (p) { return p[0]; }), sp.map(function (p) { return p[1]; })], { strokeColor: C.green, strokeWidth: 2, fixed: true, highlight: false });
      M.force([tip[0], tip[1] + 0.9], [tip[0], tip[1] + 0.05], 'P', { lx: 0.25, ly: -0.2 });
      M.text([bx + 0.35, 0.4], 'K', { color: C.green, size: 13 });
      /* đồ thị mômen theo θ */
      var ox = 1.0, oy = 0, tm = 30 * Math.PI / 180, Mmax = Math.max(st.K * tm, st.P * st.L * Math.sin(tm), 1), sx = 5 / tm, sy = 2.8 / Mmax;
      M.line([ox, oy], [ox + 5.2, oy], { color: C.muted, width: 1 }); M.line([ox, oy], [ox, oy + 3], { color: C.muted, width: 1 });
      M.text([ox + 5.2, oy - 0.25], 'θ (30°)', { color: C.muted, size: 11, ax: 'right' }); M.text([ox + 0.1, oy + 3.05], 'mômen', { color: C.muted, size: 11, ax: 'left' });
      board.create('curve', [function (u) { return ox + u * sx; }, function (u) { return oy + st.K * u * sy; }, 0, tm], { strokeColor: C.green, strokeWidth: 2.5, fixed: true, highlight: false });
      board.create('curve', [function (u) { return ox + u * sx; }, function (u) { return oy + st.P * st.L * Math.sin(u) * sy; }, 0, tm], { strokeColor: C.red, strokeWidth: 2.5, fixed: true, highlight: false });
      M.line([ox + t * sx, oy], [ox + t * sx, oy + 3], { color: C.orange, width: 1, dash: 2 });
    }
    function redraw() {
      var t = st.th * Math.PI / 180, Mk = st.K * t, Mp = st.P * st.L * Math.sin(t), Pcr = st.K / st.L;
      out('c', GeoWidget.fmt(Pcr, 1) + ' kN');
      out('m', GeoWidget.fmt(Mk, 3) + '; ' + GeoWidget.fmt(Mp, 3) + ' kN·m');
      out('k', Mk > Mp + 1e-9 ? 'mômen lò xo thắng: thanh trở về (ổn định)' : 'mômen lật thắng: thanh lệch tiếp (mất ổn định)');
      if (B) B.build(draw);
    }
    redraw();
    el.__debug = function () { return { st: st }; };
  });
})();
