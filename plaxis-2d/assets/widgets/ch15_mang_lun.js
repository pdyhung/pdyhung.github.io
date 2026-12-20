/* ch15_mang_lun.js — Máng lún Gauss trên đường hầm: S(x) = Smax·exp(−x²/2i²), Smax = VL·A/(i·√2π), i = K·z0 (CH15.gauss) */
(function () {
  'use strict';
  GeoWidget.register('ch15_mang_lun', function (ui, el) {
    var st = { D: 6, z0: 15, K: 0.5, VL: 1.5, x: 10 }, g = ui.group('Đường hầm và đất');
    CH15.inputs(ui, st, g, [['D', 'Đường kính hầm D (m)', 2, 14, 0.5], ['z0', 'Độ sâu tâm hầm z0 (m)', 4, 60, 0.5], ['K', 'Hệ số bề rộng máng K', 0.2, 0.8, 0.05], ['VL', 'Mất thể tích VL (%)', 0.1, 6, 0.1], ['x', 'Khoảng cách ngang x cần xem (m)', 0, 80, 1]], draw);
    var out = ui.readout([['A', 'Diện tích hầm A = πD²/4'], ['i', 'Điểm uốn i = K·z0'], ['Sm', 'Lún lớn nhất Smax'], ['Sx', 'Lún tại x'], ['sl', 'Độ dốc lớn nhất (tại x = i)'], ['w', 'Bề rộng máng ≈ ±2,5 i'], ['ck', 'Giá trị đang dùng']]);
    var K = MK.svg(ui, 600, 440, draw);
    function draw() {
      var C = K.C(); K.clear(); var r = CH15.gauss({ D: st.D, z0: st.z0, K: st.K, VL: st.VL / 100 }), xm = Math.max(3.2 * r.i, st.D * 1.2, st.x * 1.05), x0 = 30, w = 540, sx = w / (2 * xm), cx = x0 + w / 2, i, P = [], yg = 150;
      function X(x) { return cx + x * sx; } var sm = Math.max(r.Smax, 1e-6);
      K.el('rect', { x: x0, y: yg, width: w, height: 285, fill: C.soil, stroke: C.border });
      K.line(x0, yg, x0 + w, yg, { stroke: C.muted, 'stroke-dasharray': '6 5' }); K.text(x0 + 4, yg - 8, 'Lún mặt đất S (mm), phóng đại', { 'font-size': 18, fill: C.muted });
      var base = yg - 100; K.line(x0, base, x0 + w, base, { stroke: C.border });
      for (i = 0; i <= 160; i++) { var x3 = -xm + 2 * xm * i / 160; P.push([X(x3), base + 70 * r.S(x3) / sm]); }
      K.poly(P, { open: true, fill: 'none', stroke: C.blue, 'stroke-width': 3 });
      K.line(cx, base - 10, cx, base + 78, { stroke: C.muted, 'stroke-dasharray': '3 4' });
      K.text(cx + 8, base + 70 + 18, 'Smax = ' + MK.f(r.Smax * 1000, 1), { fill: C.blue, 'font-size': 18 });
      var xi = X(r.i); K.line(xi, base - 10, xi, base + 78, { stroke: C.orange, 'stroke-dasharray': '5 4' }); K.line(X(-r.i), base - 10, X(-r.i), base + 78, { stroke: C.orange, 'stroke-dasharray': '5 4' });
      K.text(xi + 6, base - 14, 'i = ' + MK.f(r.i, 1) + ' m', { fill: C.orange, 'font-size': 18 });
      var sxp = X(st.x), Sx = r.S(st.x); K.circle(sxp, base + 70 * Sx / sm, 7, { fill: C.red }); K.circle(X(-st.x), base + 70 * Sx / sm, 7, { fill: C.red });
      var sc = Math.min(sx, 200 / (st.z0 + st.D / 2)), ty = yg + st.z0 * sc;
      K.circle(cx, ty, st.D / 2 * sc, { fill: C.panel, stroke: C.text, 'stroke-width': 3 });
      K.line(cx, yg, cx, ty - st.D / 2 * sc - 3, { stroke: C.muted, 'stroke-dasharray': '4 4' }); K.text(cx + 10, (yg + ty) / 2 - 4, 'z0 = ' + MK.f(st.z0, 1) + ' m', { 'font-size': 18, fill: C.text });
      [-1, 1].forEach(function (sg) { K.text(cx + sg * (xm * sx * 0.98), yg + 20, sg < 0 ? '−' + MK.f(xm, 0) + ' m' : MK.f(xm, 0) + ' m', { 'font-size': 18, fill: C.muted, 'text-anchor': sg < 0 ? 'start' : 'end' }); });
      out('A', MK.f(r.A, 2) + ' m²'); out('i', MK.f(r.i, 2) + ' m'); out('Sm', MK.f(r.Smax * 1000, 1) + ' mm'); out('Sx', MK.f(Sx * 1000, 1) + ' mm'); out('sl', '1/' + MK.f(1 / (r.Smax * Math.exp(-0.5) / r.i), 0)); out('w', '±' + MK.f(2.5 * r.i, 1) + ' m'); out('ck', CH15.clampMsg(st));
    }
    draw(); el.__debug = function () { return st; };
  });
})();
