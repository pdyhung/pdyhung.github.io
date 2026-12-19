(function () {
  'use strict';
  GeoWidget.register('ch01_mat_cat_nghieng', function (ui, el) {
    var D = { P: 100, A: 500, th: 30 };
    var st = Object.assign({}, D), DEG = Math.PI / 180;
    var sT = ui.slider({ label: 'Góc θ (pháp tuyến với trục)', min: 0, max: 90, step: 0.5, value: st.th, decimals: 1, unit: '°', onInput: function (v) { st.th = v; redraw(); } });
    var sP = ui.slider({ label: 'Lực kéo P', min: 10, max: 200, step: 1, value: st.P, unit: 'kN', onInput: function (v) { st.P = v; redraw(); } });
    var sA = ui.slider({ label: 'Diện tích mặt cắt ngang A₀', min: 100, max: 2000, step: 10, value: st.A, unit: 'mm²', onInput: function (v) { st.A = v; redraw(); } });
    var row = ui.row();
    ui.button(row, 'θ = 45°', function () { st.th = 45; sT.set(45); redraw(); }, 'chip');
    ui.button(row, '↺ Đặt lại', function () { st = Object.assign({}, D); sT.set(st.th); sP.set(st.P); sA.set(st.A); redraw(); }, 'btn secondary');
    var out = ui.readout([['s0', 'σ₀ = P/A₀'], ['At', 'Diện tích mặt nghiêng A₀/cos θ'], ['s', 'σ_θ = σ₀ cos²θ'], ['t', 'τ_θ = σ₀ sin θ cos θ']]);
    var B = GeoWidget.board2d(ui, { bbox: [-9, 1.25, 96, -0.75], axis: false, grid: false, keepAspect: false, ratio: 0.72, maxH: 470,
      hint: 'Trên: thanh và mặt cắt nghiêng. Dưới: σ_θ/σ₀ (xanh) và τ_θ/σ₀ (cam) theo θ', aria: 'Đồ thị ứng suất trên mặt cắt nghiêng theo góc' });
    function calc() { var s0 = st.P * 1000 / st.A, t = st.th * DEG; return { s0: s0, s: s0 * Math.cos(t) * Math.cos(t), t: s0 * Math.sin(t) * Math.cos(t), At: st.th < 89.9 ? st.A / Math.cos(t) : Infinity }; }
    function draw(board, C) {
      var M = GeoWidget.mech(board, C), r = calc(), t = st.th * DEG;
      /* đồ thị: trục θ từ 0 đến 90 ở y=0..1 (vùng dưới y ≤ 0.55 → co lại) */
      var y0 = -0.62, H = 0.95;                         // đáy đồ thị và chiều cao ứng với tỉ số 1
      var Y = function (v) { return y0 + H * v * 0.55; };
      M.line([0, y0], [92, y0], { color: C.muted, width: 1 }); M.line([0, y0], [0, Y(1.08)], { color: C.muted, width: 1 });
      [0, 15, 30, 45, 60, 75, 90].forEach(function (a) { M.text([a, y0 - 0.07], a + '°', { color: C.muted, size: 11 }); M.line([a, y0], [a, Y(1)], { color: C.border, width: 0.6 }); });
      [0.5, 1].forEach(function (v) { M.text([-4, Y(v)], GeoWidget.fmt(v, 1), { color: C.muted, size: 11 }); M.line([0, Y(v)], [90, Y(v)], { color: C.border, width: 0.6 }); });
      board.create('curve', [function (u) { return u; }, function (u) { return Y(Math.pow(Math.cos(u * DEG), 2)); }, 0, 90], { strokeColor: C.blue, strokeWidth: 2.5, fixed: true, highlight: false });
      board.create('curve', [function (u) { return u; }, function (u) { return Y(Math.sin(u * DEG) * Math.cos(u * DEG)); }, 0, 90], { strokeColor: C.orange, strokeWidth: 2.5, fixed: true, highlight: false });
      M.line([st.th, y0], [st.th, Y(1.05)], { color: C.muted, width: 1, dash: 2 });
      M.dot([st.th, Y(Math.cos(t) * Math.cos(t))], { color: C.blue, size: 4 });
      M.dot([st.th, Y(Math.sin(t) * Math.cos(t))], { color: C.orange, size: 4 });
      M.text([93, Y(0.05)], 'θ', { color: C.muted });
      M.text([70, Y(0.95)], 'σ_θ / σ₀', { color: C.blue, size: 13 }); M.text([70, Y(0.75)], 'τ_θ / σ₀', { color: C.orange, size: 13 });
      /* thanh ở phía trên: dài 60 đơn vị ngang, cao 0.32 */
      var cx = 45, hy = 0.7, h = 0.16, sx = 22;        // nửa chiều dài thanh (đơn vị trục θ)
      M.poly([[cx - sx, hy - h], [cx + sx, hy - h], [cx + sx, hy + h], [cx - sx, hy + h]], { fill: C.fillBlue, color: C.text, width: 1.2 });
      /* đường cắt: pháp tuyến hợp trục góc θ → đường cắt nghiêng góc θ so với phương đứng; tỉ lệ trục: 1 đơn vị y ≈ 46 đơn vị x */
      var W = ui.stage.clientWidth || 600, Hh = ui.stage.clientHeight || 430, kx = (Hh / 2.0) / (W / 105);
      var dx = Math.tan(Math.min(t, 89.9 * DEG)) * h * kx;
      if (dx <= sx) M.line([cx - dx, hy - h], [cx + dx, hy + h], { color: C.yellow, width: 3 });
      else M.line([cx - sx, hy - h * sx / dx], [cx + sx, hy + h * sx / dx], { color: C.yellow, width: 3 });
      M.force([cx + sx, hy], [cx + sx + 10, hy], 'P', { ly: 0.12, lx: 5 });
      M.force([cx - sx, hy], [cx - sx - 10, hy], 'P', { ly: 0.12, lx: -5 });
      M.text([cx, hy + h + 0.12], 'σ = ' + GeoWidget.fmt(r.s, 1) + ' MPa,  τ = ' + GeoWidget.fmt(r.t, 1) + ' MPa', { size: 14 });
    }
    function redraw() {
      var r = calc();
      out('s0', GeoWidget.fmt(r.s0, 1) + ' MPa');
      out('At', isFinite(r.At) ? GeoWidget.fmt(r.At, 1) + ' mm²' : '∞');
      out('s', GeoWidget.fmt(r.s, 1) + ' MPa');
      out('t', GeoWidget.fmt(r.t, 1) + ' MPa' + (Math.abs(st.th - 45) < 0.3 ? ' (lớn nhất)' : ''));
      if (B) B.build(draw);
    }
    redraw();
    el.__debug = function () { return { st: st, r: calc() }; };
  });
})();
