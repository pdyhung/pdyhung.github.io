/* ch03_theo_thoi_gian.js — Cường độ, co ngót, từ biến của bê tông theo thời gian (CEB-FIP MC90) */
(function () {
  'use strict';
  var S = { RS: 0.20, N: 0.25, SL: 0.38 }, BSC = { RS: 8, N: 5, SL: 4 }, ALP = { RS: 1, N: 0, SL: -1 };
  function bcc(t, c) { return Math.exp(S[c] * (1 - Math.sqrt(28 / t))); }
  function shr(p, t) {
    var d = t - p.ts; if (d <= 0) return 0;
    var eps0 = (160 + 10 * BSC[p.c] * (9 - p.fcm / 10)) * 1e-6 * (-1.55 * (1 - Math.pow(p.RH / 100, 3)));
    return eps0 * Math.sqrt(d / (0.035 * p.h * p.h + d));
  }
  function cr(p, t) {
    var t0 = p.t0 * Math.pow(9 / (2 + Math.pow(p.t0, 1.2)) + 1, ALP[p.c]); if (t0 < 0.5) t0 = 0.5;
    var d = t - p.t0; if (d <= 0) return 0;
    var phiRH = 1 + (1 - p.RH / 100) / (0.46 * Math.pow(p.h / 100, 1 / 3));
    var bf = 5.3 / Math.sqrt(p.fcm / 10), b0 = 1 / (0.1 + Math.pow(t0, 0.2));
    var bH = Math.min(1500, 150 * (1 + Math.pow(1.2 * p.RH / 100, 18)) * p.h / 100 + 250);
    return phiRH * bf * b0 * Math.pow(d / (bH + d), 0.3);
  }
  GeoWidget.register('ch03_theo_thoi_gian', function (ui, el) {
    var st = { fcm: 38, RH: 70, h: 300, c: 'N', t0: 14, ts: 3, t: 3650 };
    function add(label, key, min, max, step, g) {
      ui.number({ label: label, value: st[key], min: min, max: max, step: step, onChange: function (v) { st[key] = v; draw(); } }, g);
    }
    ui.select({ label: 'Loại xi măng', value: st.c, options: [['N', 'Thường / đông cứng nhanh (N, R)'], ['RS', 'Cường độ cao, đông cứng nhanh (RS)'], ['SL', 'Đông cứng chậm (SL)']], onChange: function (v) { st.c = v; draw(); } });
    var g = ui.group('Bê tông và môi trường');
    add('f_cm 28 ngày (MPa)', 'fcm', 15, 90, 1, g);
    add('Độ ẩm tương đối RH (%)', 'RH', 40, 99, 1, g);
    add('Kích thước danh định h = 2Ac/u (mm)', 'h', 50, 2000, 10, g);
    add('Tuổi bắt đầu co ngót ts (ngày)', 'ts', 1, 60, 1, g);
    add('Tuổi chịu tải t0 (ngày)', 't0', 1, 365, 1, g);
    add('Tuổi cần đọc t (ngày)', 't', 2, 20000, 10, g);
    var out = ui.readout([['fc', 'f(t) = βcc·f28'], ['E', 'E(t)/E28 = √βcc'], ['phi', 'Hệ số từ biến φ(t, t0)'], ['phiI', 'φ khi t = 20000 ngày'], ['cs', 'Co ngót ε_cs(t)'], ['csI', 'ε_cs khi t = 20000 ngày']]);
    var K = MK.svg(ui, 600, 590, draw);
    var TMAX = 20000, LX = Math.log10(TMAX);
    function panel(C, top, title, fn, t0min, col, ymax, fmt, yfmt) {
      var x0 = 90, w = 480, hh = 120, i, pts = [], tt;
      K.text(x0 - 70, top - 14, title, { 'font-size': 20, fill: C.text });
      K.line(x0, top + hh, x0 + w, top + hh, { stroke: C.muted }); K.line(x0, top, x0, top + hh, { stroke: C.muted });
      [1, 10, 100, 1000, 10000].forEach(function (d) { var x = x0 + w * Math.log10(d) / LX; K.line(x, top, x, top + hh, { stroke: C.border, 'stroke-dasharray': '3 4' }); K.text(x, top + hh + 22, String(d), { 'text-anchor': 'middle', 'font-size': 18, fill: C.muted }); });
      for (i = 0; i <= 160; i++) { tt = Math.pow(10, LX * i / 160); if (tt < t0min) continue; pts.push([x0 + w * Math.log10(tt) / LX, top + hh - hh * fn(tt) / ymax]); }
      if (pts.length > 1) K.poly(pts, { open: true, fill: 'none', stroke: col, 'stroke-width': 4 });
      var xt = x0 + w * Math.log10(Math.min(st.t, TMAX)) / LX; K.line(xt, top, xt, top + hh, { stroke: C.red, 'stroke-width': 2 });
      K.text(x0 - 8, top + 14, yfmt(ymax), { 'text-anchor': 'end', 'font-size': 18, fill: C.muted }); K.text(x0 - 8, top + hh, '0', { 'text-anchor': 'end', 'font-size': 18, fill: C.muted });
    }
    function draw() {
      var C = K.C(); K.clear();
      var p = st, f28 = p.fcm, bt = bcc(p.t, p.c);
      var phiT = cr(p, p.t), phiI = cr(p, TMAX), csT = shr(p, p.t), csI = shr(p, TMAX);
      p.res = { bcc: bt, phi: phiT, phiInf: phiI, cs: csT, csInf: csI };
      out('fc', MK.f(f28 * bt, 1) + ' MPa'); out('E', MK.f(Math.sqrt(bt), 3));
      out('phi', MK.f(phiT, 2)); out('phiI', MK.f(phiI, 2));
      out('cs', MK.f(csT * 1e6, 0) + '·10⁻⁶'); out('csI', MK.f(csI * 1e6, 0) + '·10⁻⁶');
      var fmax = Math.max(f28 * 1.3, f28 * bcc(TMAX, p.c) * 1.05);
      panel(C, 40, 'Cường độ f(t), MPa (trục t: ngày, log)', function (t) { return f28 * bcc(t, p.c); }, 1, C.blue, fmax, null, function (v) { return MK.f(v, 0); });
      var pm = Math.max(0.5, cr(p, TMAX) * 1.1);
      panel(C, 230, 'Hệ số từ biến φ(t, t0)', function (t) { return cr(p, t); }, p.t0, C.orange, pm, null, function (v) { return MK.f(v, 1); });
      var sm = Math.max(1e-6, Math.abs(shr(p, TMAX)) * 1.1);
      panel(C, 420, 'Co ngót |ε_cs|, ·10⁻⁶', function (t) { return Math.abs(shr(p, t)); }, p.ts, C.green, sm, null, function (v) { return MK.f(v * 1e6, 0); });
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
