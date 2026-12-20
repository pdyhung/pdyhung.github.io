/* ch05_trong_day.js — Đáy hố trồi khi dỡ tải: MC dùng một E cho cả gia tải lẫn dỡ tải. Cột đất dưới tâm đáy hố, Δσ theo công thức dải rộng (như Chương 1) */
(function () {
  'use strict';
  GeoWidget.register('ch05_trong_day', function (ui, el) {
    var st = { dq: 135.5, b: 16, T: 18, E: 35000, nu: 0.3, n: 3 }, g = ui.group('Dỡ tải và đất dưới đáy hố');
    [['dq', 'Ứng suất hữu hiệu dỡ đi Δσ₀ (kN/m²)', 5, 1000, 5], ['b', 'Nửa bề rộng hố b (m)', 1, 100, 1], ['T', 'Bề dày tính lún trồi T (m)', 1, 100, 1], ['E', 'E nhập cho MC (kN/m²)', 1000, 500000, 1000], ['nu', 'ν', 0, 0.45, 0.01], ['n', 'E_ur / E (dỡ tải cứng hơn mấy lần)', 1, 8, 0.5]].forEach(function (a) {
      ui.number({ label: a[1], value: st[a[0]], min: a[2], max: a[3], step: a[4], onChange: function (v) { st[a[0]] = v; draw(); } }, g); });
    var out = ui.readout([['eo', 'E_oed của E nhập'], ['mc', 'Trồi nếu dỡ tải dùng E'], ['ur', 'Trồi nếu dỡ tải dùng E_ur'], ['r', 'Tỉ số hai kết quả'], ['dm', 'Δσ trung bình trên T']]);
    function ds(z) { var a = Math.atan(st.b / z); return st.dq / Math.PI * (2 * a + Math.sin(2 * a)); }
    function heave(Eoed) { var N = 400, s = 0, i; for (i = 0; i < N; i++) s += ds(st.T * (i + 0.5) / N) / Eoed * st.T / N; return s; }
    var K = MK.svg(ui, 600, 320, draw);
    function draw() {
      var C = K.C(); K.clear(); var eo = st.E * (1 - st.nu) / ((1 + st.nu) * (1 - 2 * st.nu)), h1 = heave(eo), h2 = heave(eo * st.n), x0 = 70, w = 300, y0 = 44, h = 220, i, P = [];
      K.line(x0, y0, x0 + w, y0, { 'stroke-width': 2 }); K.line(x0, y0, x0, y0 + h, { 'stroke-width': 2 });
      K.text(x0, y0 - 16, 'z (m)', { 'font-size': 18, fill: C.muted }); K.text(x0 + w, y0 - 16, 'Δσ (kN/m²)', { 'font-size': 18, fill: C.muted, 'text-anchor': 'end' });
      for (i = 0; i <= 40; i++) { var z = Math.max(1e-3, st.T * i / 40); P.push([x0 + w * ds(z) / st.dq, y0 + h * z / st.T]); }
      K.poly([[x0, y0]].concat(P, [[x0, y0 + h]]), { fill: C.fillBlue, stroke: 'none' }); K.poly(P, { open: true, fill: 'none', stroke: C.blue, 'stroke-width': 3.5 });
      [0, 0.5, 1].forEach(function (t) { K.text(x0 - 8, y0 + h * t + 6, MK.f(st.T * t, 0), { 'font-size': 16, fill: C.muted, 'text-anchor': 'end' }); K.text(x0 + w * t, y0 + h + 22, MK.f(st.dq * t, 0), { 'font-size': 16, fill: C.muted, 'text-anchor': 'middle' }); });
      var bx = 420, bw = 150, mx = Math.max(h1, h2, 1e-9);
      K.text(bx + bw / 2, y0 - 16, 'Trồi tâm đáy (mm)', { 'font-size': 18, fill: C.muted, 'text-anchor': 'middle' });
      [[h1, C.orange, 'MC: E'], [h2, C.green, 'dỡ tải: E_ur']].forEach(function (b, k) { var bh = 150 * b[0] / mx, bx0 = bx + 10 + k * 70; K.poly([[bx0, y0 + 190], [bx0 + 52, y0 + 190], [bx0 + 52, y0 + 190 - bh], [bx0, y0 + 190 - bh]], { fill: b[1] });
        K.text(bx0 + 26, y0 + 190 - bh - 8, MK.f(b[0] * 1000, 0), { 'font-size': 18, fill: b[1], 'text-anchor': 'middle' }); K.text(bx0 + 26, y0 + 214, b[2], { 'font-size': 15, fill: C.muted, 'text-anchor': 'middle' }); });
      K.line(bx, y0 + 190, bx + bw, y0 + 190, { 'stroke-width': 2 });
      out('eo', MK.f(eo, 0) + ' kN/m²'); out('mc', MK.f(h1 * 1000, 1) + ' mm'); out('ur', MK.f(h2 * 1000, 1) + ' mm'); out('r', MK.f(h1 / h2, 2)); out('dm', MK.f(h1 * eo / st.T, 1) + ' kN/m²');
    }
    draw(); el.__debug = function () { return st; };
  });
})();
