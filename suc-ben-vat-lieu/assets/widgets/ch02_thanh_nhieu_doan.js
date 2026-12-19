(function () {
  'use strict';
  /* Thanh bậc 3 đoạn ngàm tại A (x = 0); lực tại B, C, D; biểu đồ N và chuyển vị u */
  GeoWidget.register('ch02_thanh_nhieu_doan', function (ui, el) {
    var E = 200000, L = 1000, AREA = [1500, 1000, 500];
    var D = { pb: -60, pc: 40, pd: 30 };
    var st = Object.assign({}, D);
    var s1 = ui.slider({ label: 'Lực tại B', min: -100, max: 100, step: 1, value: st.pb, unit: 'kN', onInput: function (v) { st.pb = v; redraw(); } });
    var s2 = ui.slider({ label: 'Lực tại C', min: -100, max: 100, step: 1, value: st.pc, unit: 'kN', onInput: function (v) { st.pc = v; redraw(); } });
    var s3 = ui.slider({ label: 'Lực tại D', min: -100, max: 100, step: 1, value: st.pd, unit: 'kN', onInput: function (v) { st.pd = v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st = Object.assign({}, D); s1.set(st.pb); s2.set(st.pc); s3.set(st.pd); redraw(); }, 'btn secondary');
    var out = ui.readout([['n', 'Lực dọc N (AB; BC; CD)'], ['s', 'Ứng suất σ (AB; BC; CD)'], ['d', 'Biến dạng δ (AB; BC; CD)'], ['u', 'Chuyển vị đầu D']]);
    var B = GeoWidget.board2d(ui, { bbox: [-0.5, 3.3, 3.7, -3.1], axis: false, grid: false, keepAspect: false, ratio: 0.78, maxH: 520,
      hint: 'Trên: thanh và lực. Giữa: biểu đồ lực dọc N. Dưới: chuyển vị u dọc thanh', aria: 'Thanh bậc ba đoạn, biểu đồ lực dọc và chuyển vị' });
    function calc() {
      var N = [st.pb + st.pc + st.pd, st.pc + st.pd, st.pd].map(function (v) { return v * 1000; });
      var d = N.map(function (n, i) { return n * L / (E * AREA[i]); });
      var u = [0, d[0], d[0] + d[1], d[0] + d[1] + d[2]];
      return { N: N, d: d, u: u, s: N.map(function (n, i) { return n / AREA[i]; }) };
    }
    function draw(board, C) {
      var M = GeoWidget.mech(board, C), r = calc(), i;
      /* thanh: y quanh 2,5 */
      var yb = 2.45, hs = AREA.map(function (a) { return 0.07 + a / 1500 * 0.28; });
      M.hatch([0, yb - 0.55], [0, yb + 0.55], [-1, 0], 0.15, 6);
      for (i = 0; i < 3; i++) M.poly([[i, yb - hs[i]], [i + 1, yb - hs[i]], [i + 1, yb + hs[i]], [i, yb + hs[i]]], { fill: M.heat(r.s[i] / 150), color: C.text, width: 1.2 });
      ['A', 'B', 'C', 'D'].forEach(function (n, k) { M.text([k, yb + 0.62], n, { size: 13 }); });
      [st.pb, st.pc, st.pd].forEach(function (p, k) {
        if (!p) return; var x = k + 1, len = 0.12 + 0.33 * Math.abs(p) / 100, y = yb + (k === 2 ? 0 : 0.42);
        if (p > 0) M.force([x, y], [x + len, y], GeoWidget.fmt(p, 0), { labelAt: [x + len / 2, y + 0.18], fontSize: 12 });
        else M.force([x + len, y], [x, y], GeoWidget.fmt(-p, 0), { labelAt: [x + len / 2, y + 0.18], fontSize: 12 });
      });
      /* biểu đồ N: đường chuẩn y = 0,55; 100 kN ↔ 0,55 */
      var y0 = 0.55, mN = Math.max.apply(null, r.N.map(Math.abs)), kN = 0.75 / Math.max(150000, mN);
      M.line([0, y0], [3, y0], { color: C.muted, width: 1 });
      M.text([-0.3, y0], 'N', { color: C.muted, size: 13 });
      for (i = 0; i < 3; i++) {
        var h = r.N[i] * kN;
        if (Math.abs(h) > 1e-6) M.poly([[i, y0], [i + 1, y0], [i + 1, y0 + h], [i, y0 + h]], { fill: r.N[i] > 0 ? C.fillOrange : C.fillBlue, color: r.N[i] > 0 ? C.orange : C.blue, width: 1.2 });
        M.text([i + 0.5, y0 + h + (h >= 0 ? 0.16 : -0.16)], (r.N[i] > 0 ? '+' : '') + GeoWidget.fmt(r.N[i] / 1000, 0), { size: 12 });
      }
      /* chuyển vị u: đường chuẩn y = −1,9; 1 mm ↔ 1,0 */
      var yu = -1.9, mu = Math.max.apply(null, r.u.map(Math.abs)), ku = Math.min(1.2, 0.95 / Math.max(1e-9, mu));
      M.line([0, yu], [3, yu], { color: C.muted, width: 1 });
      M.text([-0.3, yu], 'u', { color: C.muted, size: 13 });
      for (i = 0; i < 3; i++) M.line([i, yu + r.u[i] * ku], [i + 1, yu + r.u[i + 1] * ku], { color: C.purple, width: 2.5 });
      for (i = 1; i <= 3; i++) { M.dot([i, yu + r.u[i] * ku], { color: C.purple, size: 3 }); M.text([i, yu + r.u[i] * ku + (r.u[i] >= 0 ? 0.2 : -0.2)], GeoWidget.fmt(r.u[i], 3), { size: 11, color: C.purple }); }
      M.text([3.35, yu - 0.55], 'mm', { color: C.muted, size: 11 });
      M.text([3.35, y0 - 0.25], 'kN', { color: C.muted, size: 11 });
    }
    function redraw() {
      var r = calc(), f = function (a, d, u) { return a.map(function (v) { return GeoWidget.fmt(v / (d || 1), u); }).join('; '); };
      out('n', f(r.N, 1000, 0) + ' kN');
      out('s', f(r.s, 1, 1) + ' MPa');
      out('d', f(r.d, 1, 3) + ' mm');
      out('u', GeoWidget.fmt(r.u[3], 3) + ' mm' + (Math.abs(r.u[3]) < 0.0005 ? ' (D đứng yên)' : r.u[3] > 0 ? ' (ra xa ngàm)' : ' (về phía ngàm)'));
      if (B) B.build(draw);
    }
    redraw();
    el.__debug = function () { return { st: st, r: calc() }; };
  });
})();
