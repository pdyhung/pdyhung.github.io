/* ch05 bài 5: lực ở bốn chân tháp (gió theo mặt / gió chéo), bulông neo chống nhổ và khối móng chống nhổ */
(function () {
  'use strict';
  GeoWidget.register('ch05_chan_thap', function (ui, el) {
    var fmt = GeoWidget.fmt;
    var BOLT = [['20', 2.45], ['24', 3.53], ['27', 4.59], ['30', 5.61], ['36', 8.17]];
    var D = { M: 1489, Gtc: 145, b0: 5, dir: 'cheo', n: 4, d: '27', a: 2.7, h: 1.5 };
    var st = Object.assign({}, D), S = {}, fba = 190, kn = 1.5, gbt = 25;
    S.M = ui.slider({ label: 'Mômen gió ở chân M₀', min: 0, max: 3000, step: 1, value: st.M, unit: 'kN·m', onInput: function (v) { st.M = v; redraw(); } });
    S.Gtc = ui.slider({ label: 'Trọng lượng tiêu chuẩn tháp và thiết bị Gᵗᶜ', min: 0, max: 400, step: 1, value: st.Gtc, unit: 'kN', onInput: function (v) { st.Gtc = v; redraw(); } });
    S.b0 = ui.slider({ label: 'Bề rộng chân b₀', min: 2, max: 8, step: 0.1, value: st.b0, decimals: 1, unit: 'm', onInput: function (v) { st.b0 = v; redraw(); } });
    var sD = ui.select({ label: 'Hướng gió', value: st.dir, options: [['mat', 'vuông góc một mặt'], ['cheo', 'theo đường chéo']], onChange: function (v) { st.dir = v; redraw(); } });
    S.n = ui.slider({ label: 'Số bulông neo mỗi chân', min: 2, max: 8, step: 1, value: st.n, onInput: function (v) { st.n = v; redraw(); } });
    var sB = ui.select({ label: 'Đường kính bulông neo', value: st.d, options: BOLT.map(function (b) { return [b[0], 'M' + b[0] + ' (diện tích thực ' + fmt(b[1], 2) + ' cm²)']; }), onChange: function (v) { st.d = v; redraw(); } });
    S.a = ui.slider({ label: 'Cạnh khối móng a (vuông)', min: 1, max: 4, step: 0.1, value: st.a, decimals: 1, unit: 'm', onInput: function (v) { st.a = v; redraw(); } });
    S.h = ui.slider({ label: 'Chiều cao khối móng h', min: 0.8, max: 3, step: 0.1, value: st.h, decimals: 1, unit: 'm', onInput: function (v) { st.h = v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st = Object.assign({}, D); sD.value = st.dir; sB.value = st.d; Object.keys(S).forEach(function (k) { S[k].set(st[k]); }); redraw(); }, 'btn secondary');
    var out = ui.readout([['G', 'Trọng lượng dùng khi nén / khi nhổ'], ['Nc', 'Lực nén lớn nhất một chân'], ['T', 'Lực nhổ lớn nhất một chân'], ['b', 'Bulông neo: lực mỗi bulông / khả năng f_ba·A_bn'], ['m', 'Khối móng: trọng lượng / cần kₙ·T'], ['kq', 'Kết luận']]);
    var B = GeoWidget.board2d(ui, { bbox: [-5.5, 4.2, 12.5, -4.4], axis: false, grid: false, ratio: 0.6, maxH: 460,
      hint: 'Trái: mặt bằng bốn chân (cam: nhổ, xanh: nén, xám: chỉ chịu trọng lượng) · Phải: khối móng của chân bị nhổ nhiều nhất, bulông neo chịu kéo', aria: 'Mặt bằng chân tháp và khối móng chống nhổ' });
    var cur = null;
    function calc() {
      var G = 1.1 * st.Gtc, Gm = 0.9 * st.Gtc, arm = st.dir === 'cheo' ? Math.SQRT2 * st.b0 : 2 * st.b0, Nm = st.M / arm;
      var legs = [[-1, 1], [1, 1], [1, -1], [-1, -1]], F = [], Fmin = [];
      legs.forEach(function (p) {
        // gió hướng +x (theo mặt) hoặc hướng (+1, −1)/√2 (chéo, thổi từ góc trên trái): chân đón gió bị kéo
        var s = st.dir === 'cheo' ? ((p[0] === -1 && p[1] === 1) ? 1 : (p[0] === 1 && p[1] === -1) ? -1 : 0) : (p[0] < 0 ? 1 : -1);
        F.push(s * Nm - G / 4); Fmin.push(s * Nm - Gm / 4);
      });
      var Nc = -Math.min.apply(null, F), T = Math.max(0, Math.max.apply(null, Fmin));
      var Ab = BOLT.filter(function (b) { return b[0] === st.d; })[0][1], Pb = T / st.n, Rb = fba * Ab / 10;
      var Wm = gbt * st.a * st.a * st.h;
      return { G: G, Gm: Gm, Nm: Nm, F: F, Fmin: Fmin, Nc: Nc, T: T, Ab: Ab, Pb: Pb, Rb: Rb, Wm: Wm, need: kn * T, legs: legs };
    }
    function draw(board, C) {
      var c = cur, M = GeoWidget.mech(board, C), s = 2.2;
      M.poly([[-s, s], [s, s], [s, -s], [-s, -s]], { fill: C.bg, color: C.border, width: 1.5 });
      M.line([-s, s], [s, -s], { color: C.border, width: 1, dash: 2 }); M.line([-s, -s], [s, s], { color: C.border, width: 1, dash: 2 });
      c.legs.forEach(function (p, i) {
        var x = p[0] * s, y = p[1] * s;
        var up = c.Fmin[i] > 1e-6, onlyG = Math.abs(c.F[i] + c.G / 4) < 1e-6 && st.M > 0;
        var col = up ? C.orange : onlyG ? C.muted : C.blue;
        board.create('circle', [[x, y], 0.32], { strokeColor: col, fillColor: col, fillOpacity: 0.85, strokeWidth: 2, fixed: true, highlight: false });
        M.text([x + p[0] * 0.15, y + p[1] * 0.75], (up ? 'nhổ ' + fmt(c.Fmin[i], 1) : 'nén ' + fmt(-c.F[i], 1)), { color: col, size: 12 });
      });
      M.dim([-s, -s - 0.2], [s, -s - 0.2], 'b₀ = ' + fmt(st.b0, 1) + ' m', [0, -1.35], { size: 12, ty: -0.35 });
      if (st.dir === 'cheo') { M.force([-s - 1.7, s + 1.3], [-s - 0.5, s + 0.1], 'gió', { color: C.red, width: 3, labelAt: [-s - 1.9, s + 0.8], fontSize: 13 }); M.line([-s - 0.4, -s - 0.4], [s + 0.4, s + 0.4], { color: C.yellow, width: 1.5, dash: 3 }); }
      else { M.force([-s - 2.4, 0], [-s - 0.6, 0], 'gió', { color: C.red, width: 3, labelAt: [-s - 1.6, 0.45], fontSize: 13 }); M.line([0, -s - 0.4], [0, s + 0.4], { color: C.yellow, width: 1.5, dash: 3 }); }
      // khối móng (mặt đứng), tỉ lệ thật theo m
      var x0 = 8.2, top = 1.2, a = st.a, h = st.h, sc = Math.min(1.3, 5.2 / Math.max(a, h + 0.8));
      var A = a * sc, Hh = h * sc;
      M.poly([[x0 - A / 2, top], [x0 + A / 2, top], [x0 + A / 2, top - Hh], [x0 - A / 2, top - Hh]], { fill: C.fillGreen, color: C.green, width: 2 });
      M.line([x0 - A / 2 - 1.2, top], [x0 - A / 2, top], { color: C.muted, width: 1.5 }); M.line([x0 + A / 2, top], [x0 + A / 2 + 1.2, top], { color: C.muted, width: 1.5 });
      var nb = Math.min(st.n, 4);
      for (var k = 0; k < nb; k++) { var bx = x0 - 0.35 + 0.7 * k / Math.max(nb - 1, 1); M.line([bx, top + 0.35], [bx, top - Math.min(Hh * 0.8, 1.6)], { color: C.text, width: 2 }); }
      M.line([x0, top + 0.35], [x0, top + 1.5], { color: C.text, width: 4 });
      if (c.T > 0) M.force([x0, top + 1.6], [x0, top + 2.8], 'T = ' + fmt(c.T, 1) + ' kN', { color: C.orange, width: 3, labelAt: [x0 + 1.6, top + 2.4], fontSize: 13 });
      M.force([x0 + A / 2 + 0.5, top - Hh / 2 + 0.8], [x0 + A / 2 + 0.5, top - Hh / 2 - 0.8], null, { color: C.green, width: 2.5 });
      M.text([x0 + A / 2 + 0.7, top - Hh / 2], 'G_m = ' + fmt(c.Wm, 1), { color: C.green, size: 12, ax: 'left' });
      M.text([x0, top - Hh - 0.45], fmt(a, 1) + ' × ' + fmt(a, 1) + ' × ' + fmt(h, 1) + ' m', { color: C.muted, size: 12 });
    }
    function redraw() {
      cur = calc();
      var c = cur, okb = c.Pb <= c.Rb + 1e-9, okm = c.Wm >= c.need - 1e-9;
      out('G', fmt(c.G, 1) + ' kN (×1,1) / ' + fmt(c.Gm, 1) + ' kN (×0,9) ; mỗi chân ' + fmt(c.G / 4, 1) + ' / ' + fmt(c.Gm / 4, 1) + ' kN');
      out('Nc', 'M₀/' + (st.dir === 'cheo' ? '(√2·b₀)' : '(2b₀)') + ' + G/4 = ' + fmt(c.Nm, 1) + ' + ' + fmt(c.G / 4, 1) + ' = ' + fmt(c.Nc, 1) + ' kN');
      out('T', c.T > 0 ? fmt(c.Nm, 1) + ' − ' + fmt(c.Gm / 4, 1) + ' = ' + fmt(c.T, 1) + ' kN' : 'không có nhổ (trọng lượng thắng mômen)');
      out('b', fmt(c.Pb, 1) + ' kN / ' + fba + '·' + fmt(c.Ab, 2) + '/10 = ' + fmt(c.Rb, 1) + ' kN ' + (okb ? '✓' : '✗') + ' (f_ba = 190 MPa, minh họa)');
      out('m', fmt(c.Wm, 1) + ' kN / ' + fmt(kn, 1) + '·' + fmt(c.T, 1) + ' = ' + fmt(c.need, 1) + ' kN ' + (okm ? '✓' : '✗') + ' (chỉ kể bê tông 25 kN/m³; kₙ = 1,5 minh họa)');
      out('kq', okb && okm ? 'Chân tháp đạt về nhổ ✓' : !okb && !okm ? 'Bulông neo và khối móng đều không đủ' : !okb ? 'Bulông neo không đủ: tăng số hoặc đường kính' : 'Khối móng nhẹ quá: tăng a hoặc h, hoặc kể đất đắp');
      B && B.build(draw);
    }
    redraw();
    el.__debug = function () { return cur; };
  });
})();
