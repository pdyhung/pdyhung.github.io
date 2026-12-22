/* ch02 bài 2: đặc trưng tiết diện ống (O.tube), D/t, độ mảnh L/r, khối lượng; nhóm phần tử và joint can:
   so khối lượng một nhóm khi làm dày cả đoạn với khi chỉ làm dày đoạn can ở hai đầu. Kích thước ống mm, chiều dài m. */
(function () {
  'use strict';
  GeoWidget.register('ch02_tiet_dien', function (ui, el) {
    var O = GeoWidget.Off, J = GeoWidget.ch02, fmt = GeoWidget.fmt;
    var D = { D: 1524, t: 40, L: 20, tc: 60, Lc: 2.5, n: 4 };
    var st = Object.assign({}, D), ctl = {};
    function sl(k, label, min, max, step, dec, unit) { ctl[k] = ui.slider({ label: label, min: min, max: max, step: step, value: st[k], decimals: dec, unit: unit, onInput: function (v) { st[k] = v; redraw(); } }); }
    sl('D', 'Đường kính ngoài D', 168, 2500, 1, 0, 'mm');
    sl('t', 'Chiều dày danh nghĩa t', 6, 100, 0.5, 1, 'mm');
    sl('L', 'Chiều dài phần tử (nút tới nút) L', 2, 40, 0.5, 1, 'm');
    sl('tc', 'Chiều dày đoạn can t_c', 6, 120, 0.5, 1, 'mm');
    sl('Lc', 'Chiều dài mỗi đoạn can L_c', 0, 6, 0.1, 1, 'm');
    sl('n', 'Số phần tử trong nhóm', 1, 24, 1, 0, '');
    var row = ui.row();
    ui.button(row, '↺ Chân 1524×40, can 60 mm (Ví dụ 3)', function () { st = Object.assign({}, D); Object.keys(ctl).forEach(function (k) { ctl[k].set(st[k]); }); redraw(); }, 'btn secondary');
    ui.button(row, 'Giằng 762×19 (Ví dụ 2)', function () { st = { D: 762, t: 19, L: 22.1, tc: 19, Lc: 0, n: 8 }; Object.keys(ctl).forEach(function (k) { ctl[k].set(st[k]); }); redraw(); }, 'btn secondary');
    var out = ui.readout([['A', 'A (mm²) ; I (mm⁴)'], ['S', 'S = I/(D/2) (mm³) ; r (mm)'], ['m', 'Khối lượng ống danh nghĩa (kg/m)'], ['Dt', 'D/t ; mất ổn định cục bộ'],
      ['Lr', 'Độ mảnh L/r (chưa nhân K)'], ['can', 'Can: D/t_c ; dài tối thiểu gợi ý quá mép giằng'], ['grp', 'Khối lượng nhóm: cả đoạn dày t_c ; t + can'], ['sav', 'Tiết kiệm nhờ joint can']]);
    var B = GeoWidget.board2d(ui, { bbox: [-6, 3, 24, -3], axis: false, grid: false, ratio: 0.5, maxH: 380,
      hint: 'Trái: tiết diện ống (nét đứt cam: mặt trong của can) · Phải: một phần tử nhìn mặt bên, đoạn can (cam) ở hai đầu · Kích thước m', aria: 'Tiết diện ống và phần tử có joint can' });
    var cur = null;
    function calc() {
      var t = Math.min(st.t, st.D / 2 - 1), tc = Math.min(st.tc, st.D / 2 - 1);
      var s = O.tube(st.D, t), c = O.tube(st.D, tc), Lc = Math.min(st.Lc, st.L / 2);
      var loc = O.api.local(st.D, t, 345);
      var whole = c.m * st.L * st.n / 1000, mix = (s.m * (st.L - 2 * Lc) + c.m * 2 * Lc) * st.n / 1000;
      return { s: s, c: c, Lc: Lc, loc: loc, Lr: st.L * 1000 / s.r, whole: whole, mix: mix, nominal: s.m * st.L * st.n / 1000, minCan: Math.max(st.D / 4, 300) };
    }
    function draw(board, C) {
      var M = GeoWidget.mech(board, C), R = st.D / 2000, t = cur.s.t / 1000, tc = cur.c.t / 1000;
      // tiết diện (phóng to k lần để dễ nhìn)
      var k = Math.max(1, 0.13 * st.L / R), Rk = R * k, cx = -Rk - 1.0;
      board.create('circle', [[cx, 0], Rk], { fixed: true, highlight: false, strokeColor: C.blue, strokeWidth: 2, fillColor: C.fillBlue, fillOpacity: 1 });
      board.create('circle', [[cx, 0], Math.max(Rk - t * k, 0.001)], { fixed: true, highlight: false, strokeColor: C.blue, strokeWidth: 1.5, fillColor: C.bg, fillOpacity: 1 });
      if (cur.Lc > 0 && tc !== t) board.create('circle', [[cx, 0], Math.max(Rk - tc * k, 0.001)], { fixed: true, highlight: false, strokeColor: C.orange, strokeWidth: 1.5, dash: 2, fillColor: 'none' });
      M.text([cx, -Rk - 0.3], fmt(st.D, 0) + ' × ' + fmt(cur.s.t, 1) + (k > 1.05 ? ' (phóng to ×' + fmt(k, 1) + ')' : ''), { size: 12, ay: 'top' });
      M.line([cx - Rk * 1.1, 0], [cx + Rk * 1.1, 0], { color: C.muted, width: 1, dash: 2 });
      // phần tử
      var L = st.L, Lc = cur.Lc;
      M.poly([[0, R], [L, R], [L, -R], [0, -R]], { fill: C.fillBlue, color: C.blue, width: 1.5 });
      if (Lc > 0) [[0, Lc], [L - Lc, L]].forEach(function (p) { M.poly([[p[0], R], [p[1], R], [p[1], -R], [p[0], -R]], { fill: C.fillOrange, color: C.orange, width: 2 }); });
      M.line([-0.3, 0], [L + 0.3, 0], { color: C.muted, width: 1, dash: 2 });
      M.dot([0, 0], { size: 3 }); M.dot([L, 0], { size: 3 });
      M.dim([0, -R], [L, -R], 'L = ' + fmt(L, 1) + ' m', [0, -0.8], { ty: -0.35 });
      if (Lc > 0) { M.text([Lc / 2, R + 0.35], 'can ' + fmt(cur.c.t, 0), { size: 12, color: C.orange, ay: 'bottom' }); M.text([L - Lc / 2, R + 0.35], 'can ' + fmt(cur.c.t, 0), { size: 12, color: C.orange, ay: 'bottom' }); }
      M.text([L / 2, R + 0.35], 't = ' + fmt(cur.s.t, 1), { size: 12, color: C.blue, ay: 'bottom' });
    }
    function redraw() {
      cur = calc();
      var c = cur, s = c.s;
      out('A', fmt(s.A, 0) + ' ; ' + GeoWidget.sig(s.I / 1e9, 4) + '·10⁹');
      out('S', GeoWidget.sig(s.S / 1e6, 4) + '·10⁶ ; ' + fmt(s.r, 1));
      out('m', fmt(s.m, 1) + ' (' + fmt(s.m * O.g / 1000, 2) + ' kN/m)');
      out('Dt', fmt(s.Dt, 1) + ' ; ' + (s.Dt <= 60 ? 'D/t ≤ 60: không giảm F_y ✓' : 'D/t > 60: giảm còn ' + fmt(c.loc.Fyeff, 0) + ' MPa') + (s.Dt > 300 ? ' ✗ quá mỏng' : ''));
      out('Lr', fmt(c.Lr, 1) + (c.Lr > 120 ? ' (mảnh)' : ''));
      out('can', fmt(c.c.Dt, 1) + ' ; ' + fmt(c.minCan, 0) + ' mm');
      out('grp', fmt(c.whole, 2) + ' t ; ' + fmt(c.mix, 2) + ' t (danh nghĩa ' + fmt(c.nominal, 2) + ' t)');
      out('sav', fmt(c.whole - c.mix, 2) + ' t (' + fmt(100 * (1 - c.mix / c.whole), 1) + ' %)');
      var R = st.D / 2000, Rk = R * Math.max(1, 0.13 * st.L / R);
      J.view(ui, B, [-2 * Rk - 1.6, Rk + 0.6, st.L + 0.6, -Rk - 1.4], 0.5, 380, draw);
    }
    redraw();
    el.__debug = function () { return { A: cur.s.A, I: cur.s.I, r: cur.s.r, m: cur.s.m, Dt: cur.s.Dt, Lr: cur.Lr, whole: cur.whole, mix: cur.mix }; };
  });
})();
