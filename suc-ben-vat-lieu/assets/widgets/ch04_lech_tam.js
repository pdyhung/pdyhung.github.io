(function () {
  'use strict';
  /* Cột 200 × 300 mm chịu nén lệch tâm e theo cạnh 300 mm: σ = −P/A ∓ Pe·x/I */
  GeoWidget.register('ch04_lech_tam', function (ui, el) {
    var bb = 200, h = 300, A = bb * h, I = bb * Math.pow(h, 3) / 12;
    var D = { P: 600, e: 50 };
    var st = Object.assign({}, D);
    var s1 = ui.slider({ label: 'Lực nén P', min: 0, max: 1200, step: 10, value: st.P, unit: 'kN', onInput: function (v) { st.P = v; redraw(); } });
    var s2 = ui.slider({ label: 'Độ lệch tâm e', min: 0, max: 150, step: 1, value: st.e, unit: 'mm', onInput: function (v) { st.e = v; redraw(); } });
    var row = ui.row();
    ui.button(row, 'Đặt ở biên lõi (h/6)', function () { st.e = 50; s2.set(50); redraw(); }, 'chip');
    ui.button(row, '↺ Đặt lại', function () { st = Object.assign({}, D); s1.set(st.P); s2.set(st.e); redraw(); }, 'btn secondary');
    var out = ui.readout([['a', 'P/A (nén đều)'], ['m', 'Pe·c/I (do uốn)'], ['n', 'σ mép gần lực; mép xa'], ['z', 'Trục trung hòa']]);
    var B = GeoWidget.board2d(ui, { bbox: [-200, 190, 200, -230], axis: false, grid: false, keepAspect: false, ratio: 0.62, maxH: 400,
      hint: 'Trên: mặt cắt, lõi (vùng tô), điểm đặt lực. Dưới: ứng suất dọc cạnh 300 mm', aria: 'Mặt cắt cột, lõi và biểu đồ ứng suất' });
    function calc() { var P = st.P * 1e3, a = P / A, m = P * st.e * (h / 2) / I; return { a: a, m: m, near: -a - m, far: -a + m, y0: st.e > 0 ? (I / A) / st.e : Infinity }; }
    function draw(board, C) {
      var M = GeoWidget.mech(board, C), r = calc(), yS = 90, sc = 0.5;
      /* mặt cắt: x ∈ [−150,150], chiều 200 vẽ thu nhỏ 0,5 */
      M.poly([[-150, yS - 50], [150, yS - 50], [150, yS + 50], [-150, yS + 50]], { fill: C.fillBlue, color: C.text, width: 1.5 });
      M.poly([[-50, yS], [0, yS + 33.3 * sc], [50, yS], [0, yS - 33.3 * sc]], { fill: C.dark ? 'rgb(60,110,70)' : 'rgb(190,230,195)', color: C.green, width: 1.2 });
      M.text([-105, yS + 30], 'lõi mặt cắt', { color: C.green, size: 12 });
      M.dot([st.e, yS], { color: C.red, size: 5 });
      M.text([st.e, yS - 62], 'P', { color: C.red, size: 14 });
      M.dim([-150, yS + 50], [150, yS + 50], '300 mm', [0, 18], { size: 11, ty: 10 });
      /* biểu đồ ứng suất dọc x */
      var y0 = -90, k = 60 / 25, cl = function (v) { return Math.max(-130, Math.min(80, v)); };
      M.line([-170, y0], [170, y0], { color: C.muted, width: 1 });
      var fx = function (x) { return -r.a - (st.P * 1e3 * st.e * x / I); };   // x dương về phía lực
      var pts = [[-150, y0]], i;
      for (i = 0; i <= 30; i++) { var x = -150 + 10 * i; pts.push([x, y0 + cl(fx(x) * k)]); }
      pts.push([150, y0]);
      M.poly(pts, { fill: C.fillBlue, color: C.blue, width: 1.5 });
      if (r.far > 0) M.poly([[-150, y0], [-150, y0 + cl(r.far * k)], [isFinite(r.y0) ? -r.y0 : -150, y0]], { fill: M.heat(0.8), color: C.orange, width: 1.5 });
      M.text([150, y0 + cl(r.near * k) - 14], GeoWidget.fmt(r.near, 1), { color: C.blue, size: 12 });
      M.text([-150, y0 + cl(r.far * k) + (r.far >= 0 ? 14 : -14)], GeoWidget.fmt(r.far, 1), { color: r.far > 0 ? C.orange : C.blue, size: 12 });
      if (isFinite(r.y0) && r.y0 <= 150) { M.line([-r.y0, yS - 55], [-r.y0, y0 - 20], { color: C.orange, width: 1.5, dash: 2 }); M.text([-r.y0, y0 + 22], 'TTH', { color: C.orange, size: 11 }); }
      M.text([0, -215], 'σ (MPa), nén âm', { color: C.muted, size: 11 });
    }
    function redraw() {
      var r = calc();
      out('a', GeoWidget.fmt(r.a, 2) + ' MPa');
      out('m', GeoWidget.fmt(r.m, 2) + ' MPa');
      out('n', GeoWidget.fmt(r.near, 2) + ' MPa; ' + GeoWidget.fmt(r.far, 2) + ' MPa' + (r.far > 0.005 ? ' (kéo!)' : ''));
      out('z', !isFinite(r.y0) ? 'ở vô cùng (nén đều)' : 'cách trọng tâm ' + GeoWidget.fmt(r.y0, 1) + ' mm về phía xa' + (r.y0 > 150 ? ', ngoài mặt cắt' : ''));
      if (B) B.build(draw);
    }
    redraw();
    el.__debug = function () { return { st: st, r: calc() }; };
  });
})();
