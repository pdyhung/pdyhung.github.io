/* ch04_tuong_tam.js — Plate cho tường vây / sàn: EA, EI, d, w = (γbt − γđất)·t và trừ phần đất bị chiếm chỗ */
(function () {
  'use strict';
  GeoWidget.register('ch04_tuong_tam', function (ui, el) {
    var st = { t: 0.8, E: 32500, gb: 25, gs: 19.2, env: 'dat' };
    var g = ui.group('Tấm bê tông');
    [['t', 'Bề dày t (m)', 0.2, 2, 0.05], ['E', 'E bê tông (MPa)', 5000, 60000, 500], ['gb', 'γbt (kN/m³)', 20, 30, 0.5], ['gs', 'γ đất trung bình (kN/m³)', 10, 22, 0.1]].forEach(function (a) {
      ui.number({ label: a[1], value: st[a[0]], min: a[2], max: a[3], step: a[4], onChange: function (v) { st[a[0]] = v; draw(); } }, g);
    });
    ui.select({ label: 'Tấm nằm ở đâu', value: st.env, options: [['dat', 'Trong đất (tường vây)'], ['khi', 'Trong hố đã đào / trên không (sàn)']], onChange: function (v) { st.env = v; draw(); } });
    var out = ui.readout([['EA', 'EA'], ['EI', 'EI'], ['d', 'd = √(12EI/EA)'], ['wb', 'γbt·t'], ['ws', 'Đất bị chiếm γđ·t'], ['w', 'w nhập vào PLAXIS']]);
    var K = MK.svg(ui, 600, 425, draw);
    function calc() {
      var EA = st.E * 1000 * st.t, EI = EA * st.t * st.t / 12, ws = st.env === 'dat' ? st.gs * st.t : 0, wb = st.gb * st.t;
      return { EA: EA, EI: EI, d: Math.sqrt(12 * EI / EA), wb: wb, ws: ws, w: wb - ws };
    }
    function draw() {
      var C = K.C(), c = calc(), sc = 110, tw = Math.min(st.t * sc, 230), xm = 155, y0 = 55, y1 = 225, i;
      K.clear();
      K.text(155, 22, 'Mặt cắt ngang tường', { 'text-anchor': 'middle', 'font-size': 20, fill: C.muted });
      var show = st.env === 'dat';
      K.poly([[20, y0], [xm - tw / 2, y0], [xm - tw / 2, y1], [20, y1]], { fill: show ? C.soil : 'none', stroke: C.border });
      K.poly([[xm + tw / 2, y0], [290, y0], [290, y1], [xm + tw / 2, y1]], { fill: C.soil, stroke: C.border });
      K.poly([[xm - tw / 2, y0], [xm + tw / 2, y0], [xm + tw / 2, y1], [xm - tw / 2, y1]], { fill: C.concrete, stroke: C.text, 'stroke-width': 2 });
      if (!show) K.text(75, 145, 'không khí', { 'text-anchor': 'middle', 'font-size': 18, fill: C.muted });
      K.dim(xm - tw / 2, xm + tw / 2, y0 - 12, 't = ' + MK.f(st.t, 2) + ' m', C.blue);
      K.text(75, y1 + 24, 'đất', { 'text-anchor': 'middle', 'font-size': 18, fill: C.muted }); K.text(245, y1 + 24, 'đất', { 'text-anchor': 'middle', 'font-size': 18, fill: C.muted });
      /* đường EI theo t */
      var x0 = 355, w = 215, yb = 225, h = 165, tmax = 2, Emax = st.E * 1000 * tmax * tmax * tmax / 12;
      K.text(460, 22, 'EI tăng theo t³', { 'text-anchor': 'middle', 'font-size': 20, fill: C.muted });
      K.line(x0, yb, x0 + w, yb, { 'stroke-width': 2 }); K.line(x0, yb, x0, yb - h, { 'stroke-width': 2 });
      var P = []; for (i = 0; i <= 40; i++) { var tt = 0.2 + (tmax - 0.2) * i / 40; P.push([x0 + w * tt / tmax, yb - h * (st.E * 1000 * tt * tt * tt / 12) / Emax]); }
      K.poly(P, { open: true, fill: 'none', stroke: C.blue, 'stroke-width': 3 });
      var px = x0 + w * st.t / tmax, py = yb - h * c.EI / Emax;
      K.line(px, yb, px, py, { stroke: C.orange, 'stroke-dasharray': '5 5' }); K.line(x0, py, px, py, { stroke: C.orange, 'stroke-dasharray': '5 5' });
      K.circle(px, py, 6, { fill: C.orange });
      K.text(x0 + w, yb + 22, 't (m)', { 'text-anchor': 'end', 'font-size': 18, fill: C.muted }); K.text(x0 + 6, yb - h + 6, 'EI', { 'font-size': 18, fill: C.muted });
      K.text(x0, yb + 22, '0', { 'font-size': 18, fill: C.muted });
      /* các thanh trọng lượng */
      var mx = Math.max(c.wb, c.ws, Math.abs(c.w), 1), s = 300 / mx, y = 298;
      K.text(20, 284, 'Trọng lượng trên mỗi mét sâu, mỗi mét tường (kN/m/m)', { 'font-size': 18, fill: C.muted });
      [['γbt·t', c.wb, C.blue], ['γđ·t (trừ)', c.ws, C.orange], ['w', c.w, c.w >= 0 ? C.green : C.red]].forEach(function (b, k) {
        var yy = y + k * 38, ww = Math.abs(b[1]) * s;
        K.text(20, yy + 22, b[0], { 'font-size': 18 });
        K.poly([[130, yy + 4], [130 + ww, yy + 4], [130 + ww, yy + 30], [130, yy + 30]], { fill: b[2], opacity: 0.85 });
        K.text(130 + ww + 8, yy + 24, MK.f(b[1], 2), { 'font-size': 18, fill: b[2] });
      });
      out('EA', MK.f(c.EA, 0) + ' kN/m'); out('EI', MK.f(c.EI, 0) + ' kNm²/m'); out('d', MK.f(c.d, 3) + ' m');
      out('wb', MK.f(c.wb, 2) + ' kN/m/m'); out('ws', MK.f(c.ws, 2) + ' kN/m/m'); out('w', MK.f(c.w, 2) + ' kN/m/m' + (c.w < 0 ? ' (âm: kiểm tra γ)' : ''));
    }
    draw(); el.__debug = function () { return { st: st, c: calc() }; };
  });
})();
