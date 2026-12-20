/* ch02_day_troi.js — Đẩy trồi đáy hố trong sét yếu: Terzaghi (Nc = 5,7) và Bjerrum–Eide (dạng Nc theo H/B, B/L) */
(function () {
  'use strict';
  GeoWidget.register('ch02_day_troi', function (ui, el) {
    var st = { H: 4.5, B: 24, gH: 71.75, q: 10, su: 18, T: 3.5, BL: 0 };
    var g = ui.group('Hố đào và sét yếu');
    [['H', 'Độ sâu đào H (m)', 1, 40, 0.5], ['B', 'Bề rộng hố B (m)', 2, 200, 1], ['gH', 'γ·H: trọng lượng cột đất tới đáy hố (kN/m²)', 5, 800, 0.25], ['q', 'Tải mặt q (kN/m²)', 0, 200, 5], ['su', 's_u của sét dưới đáy (kN/m²)', 5, 300, 1], ['T', 'Bề dày sét yếu dưới đáy hố T (m)', 0.5, 60, 0.5], ['BL', 'B/L của hố (0 = rất dài)', 0, 1, 0.1]].forEach(function (a) {
      ui.number({ label: a[1], value: st[a[0]], min: a[2], max: a[3], step: a[4], onChange: function (v) { if (isFinite(v)) st[a[0]] = Math.min(a[3], Math.max(a[2], v)); draw(); } }, g);
    });
    var out = ui.readout([['bp', "B′ = min(B/√2, T)"], ['load', 'γH + q'], ['f1', 'FS Terzaghi (Nc = 5,7)'], ['nc', 'Nc Bjerrum–Eide'], ['f2', 'FS Bjerrum–Eide'], ['sumin', 's_u cần để FS = 1,3 (B–E)'], ['kl', 'Nhận xét']]);
    var K = MK.svg(ui, 600, 400, draw);
    function calc() {
      var bp = Math.min(st.B / Math.SQRT2, st.T), load = st.gH + st.q, den = load - st.su * st.H / bp, f1 = den > 0 ? 5.7 * st.su / den : Infinity;
      var hb = Math.min(st.H / st.B, 2.5), nc = 5 * (1 + 0.2 * hb) * (1 + 0.2 * st.BL), f2 = nc * st.su / load;
      return { bp: bp, load: load, f1: f1, nc: nc, f2: f2, sumin: 1.3 * load / nc };
    }
    function draw() {
      var C = K.C(); K.clear(); var r = calc(), sc = Math.min(300 / st.B, 250 / (st.H + r.bp)), xr = 330, pw = st.B * sc, ph = st.H * sc, yt = 50, xl = xr - pw, i;
      K.el('rect', { x: 20, y: yt, width: 560, height: 330, fill: PK.col(C, 1), stroke: C.border });
      K.el('rect', { x: xl, y: yt, width: pw, height: ph, fill: C.bg, stroke: C.text, 'stroke-width': 2 });
      K.el('rect', { x: 20, y: yt + ph + r.bp * sc, width: 560, height: Math.max(0, 330 - ph - r.bp * sc), fill: PK.col(C, 4), stroke: 'none' });
      K.line(xr, yt, xr, yt + ph, { stroke: C.red, 'stroke-width': 3 });
      var P = []; for (i = 0; i <= 30; i++) { var a = Math.PI / 2 * i / 30; P.push([xr - r.bp * sc * Math.sin(a), yt + ph + r.bp * sc * Math.cos(a)]); }
      K.poly(P, { open: true, fill: 'none', stroke: C.red, 'stroke-width': 3, 'stroke-dasharray': '8 5' });
      for (i = 1; i <= 3; i++) K.arrow(xl + pw * i / 4, yt + ph - 6, xl + pw * i / 4, yt + ph - 34, C.orange, 3);
      K.text(xl + pw / 2, yt - 10, 'B = ' + MK.f(st.B, 1) + ' m', { 'text-anchor': 'middle', 'font-size': 20 });
      K.text(xr + 10, yt + ph / 2 + 6, 'H = ' + MK.f(st.H, 1) + ' m', { 'font-size': 20 });
      K.text(xr + 12, yt + ph + r.bp * sc + 22, "B′ = " + MK.f(r.bp, 2) + ' m', { 'font-size': 20, fill: C.red });
      K.text(30, 395, 'sét yếu s_u = ' + MK.f(st.su, 0) + ' kN/m² (vùng trên); lớp cứng bên dưới T', { 'font-size': 18, fill: C.muted });
      var ok = Math.min(r.f1, r.f2);
      out('bp', MK.f(r.bp, 2) + ' m' + (r.bp < st.B / Math.SQRT2 ? ' (bị T giới hạn)' : '')); out('load', MK.f(r.load, 2) + ' kN/m²'); out('f1', isFinite(r.f1) ? MK.f(r.f1, 2) : 'rất lớn'); out('nc', MK.f(r.nc, 2));
      out('f2', MK.f(r.f2, 2)); out('sumin', MK.f(r.sumin, 1) + ' kN/m²'); out('kl', ok >= 1.5 ? 'Đạt thoải mái' : (ok >= 1.2 ? 'Sát ngưỡng, cần xem kỹ' : (ok >= 1 ? 'Thiếu dự trữ' : 'Sẽ trồi đáy')));
    }
    draw(); el.__debug = function () { return Object.assign({}, st, calc()); };
  });
})();
