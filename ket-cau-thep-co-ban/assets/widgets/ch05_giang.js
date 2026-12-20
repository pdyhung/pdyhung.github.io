/* ch05 bài 2: hệ giằng cánh trên và chiều dài tính toán ngoài mặt phẳng l_y của thanh cánh nén.
   Mặt bằng mái: ba dàn cách nhau 6 m, khoang giằng chữ thập giữa dàn 1 và dàn 2; các thanh chống / xà gồ nối vào hệ giằng giữ cánh trên
   ngoài mặt phẳng. Dạng mất ổn định của cánh trên dàn 3 vẽ phóng đại (các nửa sóng giữa hai điểm được giữ). */
(function () {
  'use strict';
  GeoWidget.register('ch05_giang', function (ui, el) {
    var S = GeoWidget.Steel, L5 = GeoWidget.ch05, fmt = GeoWidget.fmt;
    var SEC = { a: ['deu', 90, 90, 7, '2L 90×7'], b: ['deu', 100, 100, 8, '2L 100×8'], c: ['ngan', 125, 80, 8, '2L 125×80×8 (ghép cạnh ngắn)'] };
    var D = { sp: '3', sec: 'a', N: 255.4 };
    var st = Object.assign({}, D), ctl = {};
    ctl.sp = ui.select({ label: 'Điểm giữ cánh trên ngoài mặt phẳng', value: st.sp, options: [['24', 'Chỉ ở hai gối (không giằng)'], ['12', 'Thêm thanh chống ở đỉnh dàn'], ['6', 'Thanh chống / xà gồ cách 6 m'], ['3', 'Xà gồ tại mọi mắt, nối vào hệ giằng (3 m)']], onChange: function (v) { st.sp = v; redraw(); } });
    ctl.sec = ui.select({ label: 'Tiết diện cánh trên (bản mã 10 mm)', value: st.sec, options: Object.keys(SEC).map(function (k) { return [k, SEC[k][4]]; }), onChange: function (v) { st.sec = v; redraw(); } });
    ctl.N = ui.slider({ label: 'Lực nén cánh trên N', min: 50, max: 500, step: 0.1, value: st.N, decimals: 1, unit: 'kN', onInput: function (v) { st.N = v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Dàn mẫu', function () { st = Object.assign({}, D); ctl.N.set(st.N); ctl.sp.value = st.sp; ctl.sec.value = st.sec; redraw(); }, 'btn secondary');
    var out = ui.readout([['l', 'l_x ; l_y (theo phương dốc)'], ['i', 'A ; i_x ; i_y'], ['lam', 'λ_x ; λ_y  ([λ] = 120)'], ['phi', 'φ_min (CCT38, f = 230 MPa)'], ['u', 'N / (φ A f)'], ['cr', 'N_cr ngoài mặt phẳng (Euler)']]);
    var B = GeoWidget.board2d(ui, { bbox: [-2, 16, 26, -3], axis: false, grid: false, ratio: 0.62, maxH: 470,
      hint: 'Mặt bằng mái · Cam: khoang giằng chữ thập · Xanh lá: thanh chống/xà gồ nối vào hệ giằng · Đường xanh dương: dạng mất ổn định của cánh trên (phóng đại)', aria: 'Mặt bằng hệ giằng cánh trên và dạng mất ổn định ngoài mặt phẳng' });
    var cosA = Math.cos(Math.atan(0.1)), cur = {};
    function calc() {
      var sp = +st.sp, s = SEC[st.sec], sec = L5.twoL(s[0], s[1], s[2], s[3], 10);
      var lx = 3000 / cosA, ly = sp * 1000 / cosA;
      var lax = lx / sec.ix, lay = ly / sec.iy, lam = Math.max(lax, lay), phi = S.phi(lam, 230);
      var u = st.N * 1e3 / (phi * sec.A * 230), Ncr = Math.PI * Math.PI * S.E * sec.Iy / (ly * ly) / 1e3;
      return { sp: sp, sec: sec, lx: lx, ly: ly, lax: lax, lay: lay, lam: lam, phi: phi, u: u, Ncr: Ncr };
    }
    function draw(board, C) {
      var M = GeoWidget.mech(board, C), ys = [0, 6, 12], sp = cur.sp;
      // khoang giằng chữ thập giữa dàn 1 và dàn 2 (ô 6 m × 6 m)
      for (var x = 0; x < 24; x += 6) { M.line([x, 0], [x + 6, 6], { color: C.orange, width: 1.6 }); M.line([x, 6], [x + 6, 0], { color: C.orange, width: 1.6 }); }
      // xà gồ tại mọi mắt (mờ), thanh chống nối vào giằng (đậm)
      for (var k = 0; k <= 8; k++) {
        var xx = 3 * k, tied = (xx % sp === 0);
        M.line([xx, 0], [xx, 12], { color: tied ? C.green : C.border, width: tied ? 2.2 : 1, dash: tied ? 0 : 2 });
      }
      // ba dàn (cánh trên)
      ys.forEach(function (y, i) {
        if (i < 2) M.line([0, y], [24, y], { color: C.text, width: 3 });
        M.text([-1.2, y], 'Dàn ' + (i + 1), { size: 12, color: C.muted, ax: 'right' });
      });
      // dạng mất ổn định của cánh trên dàn 3: nửa sóng sin giữa các điểm được giữ, biên độ tỉ lệ l_y
      var amp = 0.35 + 1.5 * sp / 24, xs = [], yv = [];
      for (var j = 0; j <= 240; j++) { var xq = 24 * j / 240; xs.push(xq); yv.push(12 + amp * Math.sin(Math.PI * xq / sp)); }
      board.create('curve', [xs, yv], { strokeColor: C.blue, strokeWidth: 3, fixed: true, highlight: false });
      M.line([0, 12], [24, 12], { color: C.muted, width: 1, dash: 2 });
      for (var q = 0; q <= 24; q += sp) M.dot([q, 12], { size: 3, color: C.green });
      M.dim([0, 12], [sp, 12], 'l_y = ' + fmt(cur.ly / 1000, 3) + ' m', [0, 2.6], { ty: 0.45 });
      M.text([12, -1.0], 'tường đầu hồi: khoang giằng ở khoang đầu nhà', { size: 11, color: C.orange });
      M.text([12, -2.1], 'Mặt bằng mái (nhịp 24 m, bước dàn 6 m)', { size: 12, color: C.muted });
      void M;
    }
    function redraw() {
      cur = calc();
      var c = cur, ok = c.u <= 1 && c.lam <= 120;
      out('l', fmt(c.lx / 1000, 3) + ' m ; ' + fmt(c.ly / 1000, 3) + ' m');
      out('i', fmt(c.sec.A / 100, 2) + ' cm² ; ' + fmt(c.sec.ix / 10, 2) + ' cm ; ' + fmt(c.sec.iy / 10, 2) + ' cm');
      out('lam', fmt(c.lax, 1) + ' ; ' + fmt(c.lay, 1) + (c.lam > 120 ? '  ✗ vượt [λ]' : '  ✓'));
      out('phi', fmt(c.phi, 3) + (c.lay > c.lax ? ' (theo λ_y)' : ' (theo λ_x)'));
      out('u', fmt(c.u, 3) + (ok ? ' ✓' : ' ✗ không đạt'));
      out('cr', fmt(c.Ncr, 0) + ' kN');
      L5.view(ui, B, [-4.2, 16.6, 27.4, -2.6], 0.62, 470, draw);
    }
    redraw();
    el.__debug = function () { return { st: st, ly: cur.ly, lax: cur.lax, lay: cur.lay, phi: cur.phi, u: cur.u, Ncr: cur.Ncr }; };
  });
})();
