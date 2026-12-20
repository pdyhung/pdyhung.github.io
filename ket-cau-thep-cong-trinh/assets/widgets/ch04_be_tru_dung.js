(function () {
  'use strict';
  /* Bể trụ đứng áp lực thấp: chiều dày từng khoang thân theo ứng suất vòng.
     Áp lực tính toán tại mép dưới khoang i: p = 1,1·γl·(H − x) + 1,2·p0 (kPa); t = p·r/(γc·f) + c, làm tròn lên mm, không nhỏ hơn t_min.
     γc = 0,8 (minh họa). Hình bên trái: nửa mặt cắt bể (chiều dày phóng đại); bên phải: biểu đồ chiều dày theo chiều cao. */
  GeoWidget.register('ch04_be_tru_dung', function (ui, el) {
    var L4 = GeoWidget.ch04, f = L4.f;
    var D = L4.cfg(el, { H: 12, D: 20, n: 8, g: 9, p0: 2, c: 1, tmin: 5, steel: 210 });
    var st = JSON.parse(JSON.stringify(D)), GC = 0.8;
    var sH = ui.slider({ label: 'Chiều cao thân = mực chất lỏng H', min: 4, max: 20, step: 0.5, value: st.H, decimals: 1, unit: 'm', onInput: function (v) { st.H = v; redraw(); } });
    var sD = ui.slider({ label: 'Đường kính bể D', min: 4, max: 60, step: 1, value: st.D, unit: 'm', onInput: function (v) { st.D = v; redraw(); } });
    var sn = ui.slider({ label: 'Số khoang thân n (chiều cao mỗi khoang H/n)', min: 2, max: 12, step: 1, value: st.n, unit: '', onInput: function (v) { st.n = v; redraw(); } });
    var sg = ui.slider({ label: 'Trọng lượng riêng chất lỏng γ_l', min: 6, max: 12, step: 0.5, value: st.g, decimals: 1, unit: 'kN/m³', onInput: function (v) { st.g = v; redraw(); } });
    var sp = ui.slider({ label: 'Áp lực dư hơi p₀ (tiêu chuẩn)', min: 0, max: 6, step: 0.5, value: st.p0, decimals: 1, unit: 'kPa', onInput: function (v) { st.p0 = v; redraw(); } });
    var sc = ui.slider({ label: 'Dự phòng ăn mòn c', min: 0, max: 3, step: 0.5, value: st.c, decimals: 1, unit: 'mm', onInput: function (v) { st.c = v; redraw(); } });
    var stm = ui.slider({ label: 'Chiều dày tối thiểu theo cấu tạo', min: 4, max: 10, step: 1, value: st.tmin, unit: 'mm', onInput: function (v) { st.tmin = v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st = JSON.parse(JSON.stringify(D)); sH.set(st.H); sD.set(st.D); sn.set(st.n); sg.set(st.g); sp.set(st.p0); sc.set(st.c); stm.set(st.tmin); redraw(); }, 'btn secondary');
    var out = ui.readout([['V', 'Dung tích hình học πD²H/4'], ['p', 'Áp lực tính toán ở chân thân'], ['t', 'Chiều dày khoang, từ dưới lên (mm)'], ['m', 'Khối lượng thép thân'], ['u', 'So với thân dày đều t₁'], ['H', 'Chiều cao kinh tế √(Δ·γc·f/(1,1γ_l)), Δ = 12 mm']]);
    var g = {};
    function solve() {
      var r = st.D / 2, h = st.H / st.n, R = GC * st.steel;
      g.c = []; g.m = 0;
      for (var i = 0; i < st.n; i++) {
        var x = i * h, p = 1.1 * st.g * (st.H - x) + 1.2 * st.p0, tr = p * r / R;
        var tc = Math.max(Math.ceil(tr + st.c - 1e-9), st.tmin);
        g.c.push({ x: x, p: p, tr: tr, t: tc });
        g.m += Math.PI * st.D * h * tc / 1000 * 7.85;
      }
      g.mu = Math.PI * st.D * st.H * g.c[0].t / 1000 * 7.85;
      g.V = Math.PI * st.D * st.D / 4 * st.H;
      g.Hopt = Math.sqrt(0.012 * R * 1000 / (1.1 * st.g));
      g.tmax = g.c[0].t;
    }
    var B = GeoWidget.board2d(ui, { bbox: [-7.2, 4.7, 7.2, -4.7], axis: false, grid: false, ratio: 0.66, maxH: 460,
      hint: 'Trái: nửa mặt cắt bể, chiều dày thành phóng đại · Phải: chiều dày yêu cầu (nét đứt) và chiều dày chọn (bậc thang) theo chiều cao', aria: 'Chiều dày các khoang thân bể trụ đứng' });
    var y0 = -3.6, y1 = 3.0;
    function Y(z) { return y0 + (y1 - y0) * z / st.H; }
    function draw(board, C) {
      var M = GeoWidget.mech(board, C), xa = -6.6, xw = -1.9, i, kt = 1.4 / Math.max(g.tmax, 8);
      // chất lỏng
      M.poly([[xa, y0], [xw, y0], [xw, Y(st.H)], [xa, Y(st.H)]], { fill: C.fillBlue, color: C.fillBlue, width: 0 });
      M.line([xa, Y(st.H)], [xw, Y(st.H)], { color: C.blue, width: 1.2 });
      M.text([xa + 0.2, Y(st.H) - 0.28], '▽ mực chất lỏng', { color: C.blue, size: 11, ax: 'left' });
      // mái nón
      M.line([xa, y1 + 1.0], [xw, y1], { color: C.text, width: 2.5 });
      M.text([xa + 1.5, y1 + 1.05], 'mái', { color: C.muted, size: 11 });
      // đáy
      M.line([xa, y0], [xw + 0.6, y0], { color: C.text, width: 3 });
      M.hatch([xa, y0 - 0.12], [xw + 1.0, y0 - 0.12], [0, -1], 0.25, 14);
      M.line([xa, y0 - 0.7], [xa, y1 + 1.4], { color: C.muted, width: 1, dash: 2 });
      M.text([xa + 0.1, -4.35], 'trục bể', { color: C.muted, size: 11, ax: 'left' });
      // các khoang
      for (i = 0; i < st.n; i++) {
        var a = Y(g.c[i].x), b = Y(g.c[i].x + st.H / st.n), w = g.c[i].t * kt;
        M.poly([[xw, a], [xw + w, a], [xw + w, b], [xw, b]], { fill: i % 2 ? C.fillOrange : C.fillPurple, color: C.text, width: 1.2 });
        if (st.n <= 10) M.text([xw + w + 0.12, (a + b) / 2], 'K' + (i + 1), { color: C.muted, size: 11, ax: 'left' });
      }
      // áp lực thủy tĩnh (tam giác) bên trong thành
      var pw = 2.0 / g.c[0].p;
      var pp = 1.2 * st.p0 * pw;
      M.poly([[xw, Y(st.H)], [xw - pp, Y(st.H)], [xw - pp - 1.1 * st.g * st.H * pw, y0], [xw, y0]], { fill: C.fillOrange, color: C.orange, width: 1.2, opacity: 0.6 });
      for (i = 1; i <= 4; i++) { var z = st.H * (1 - i / 5), L = pp + 1.1 * st.g * (st.H - z) * pw; L4.arrow(board, C, [xw - L, Y(z)], [xw - 0.05, Y(z)], { color: C.orange, width: 1.4, size: 3 }); }
      M.text([xw - 1.0, y0 + 0.35], 'p = ' + f(g.c[0].p) + ' kPa', { color: C.orange, size: 12, ax: 'right' });
      // biểu đồ chiều dày
      var cx0 = 1.0, cx1 = 6.6, tt = Math.max(g.tmax, st.tmin) * 1.2, kx = (cx1 - cx0) / tt, X = function (t) { return cx0 + t * kx; };
      M.line([cx0, y0], [cx1, y0], { color: C.text, width: 1.2 }); M.line([cx0, y0], [cx0, y1 + 0.6], { color: C.text, width: 1.2 });
      var stp = tt > 25 ? 10 : 5;
      for (var tv = 0; tv <= tt; tv += stp) { M.line([X(tv), y0], [X(tv), y0 - 0.12], { color: C.text, width: 1 }); M.text([X(tv), y0 - 0.38], String(tv), { size: 11, color: C.muted }); }
      M.text([cx1, y0 - 0.8], 't (mm)', { size: 12, color: C.muted, ax: 'right' });
      M.text([cx0 - 0.15, y0], '0', { size: 11, color: C.muted, ax: 'right' });
      M.text([cx0 - 0.15, Y(st.H)], f(st.H, 1) + ' m', { size: 11, color: C.muted, ax: 'right' });
      M.text([cx0 + 0.15, y1 + 0.8], 'chiều cao x', { size: 12, color: C.muted, ax: 'left' });
      // t yêu cầu liên tục (chưa cộng c)
      M.line([X(g.c[0].tr + 0), y0], [X(1.2 * st.p0 * st.D / 2 / (GC * st.steel)), Y(st.H)], { color: C.red, width: 1.5, dash: 2 });
      M.line([X(st.tmin), y0], [X(st.tmin), Y(st.H)], { color: C.muted, width: 1, dash: 1 });
      for (i = 0; i < st.n; i++) {
        var a2 = Y(g.c[i].x), b2 = Y(g.c[i].x + st.H / st.n), tx = X(g.c[i].t);
        M.line([tx, a2], [tx, b2], { color: C.blue, width: 3 });
        if (i + 1 < st.n) M.line([tx, b2], [X(g.c[i + 1].t), b2], { color: C.blue, width: 3 });
        if (st.n <= 10 || i % 2 === 0) M.text([tx + 0.12, (a2 + b2) / 2], String(g.c[i].t), { color: C.blue, size: 12, ax: 'left' });
      }
      M.line([X(g.c[0].t), y0], [X(g.c[0].t), y0], { color: C.blue, width: 3 });
      M.text([X(st.tmin) + 0.05, y1 + 0.3], 't_min', { color: C.muted, size: 11, ax: 'left' });
      M.text([cx1, y1 + 0.3], 'đỏ: p·r/(γc·f)', { color: C.red, size: 11, ax: 'right' });
    }
    function redraw() {
      solve();
      out('V', f(g.V, 0) + ' m³');
      out('p', f(g.c[0].p) + ' kPa (t yêu cầu ' + f(g.c[0].tr, 2) + ' mm)');
      out('t', g.c.map(function (c) { return c.t; }).join(' · '));
      out('m', f(g.m, 1) + ' t');
      out('u', f(g.mu, 1) + ' t, tiết kiệm ' + f(100 * (1 - g.m / g.mu), 0) + ' %');
      out('H', f(g.Hopt, 1) + ' m');
      if (B) B.build(draw);
    }
    redraw();
    el.__debug = function () { return { st: st, g: g }; };
  });
})();
