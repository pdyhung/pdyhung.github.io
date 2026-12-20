/* ch07_thoi_gian_thoat.js — Độ cố kết U theo thời gian: lớp đất có kịp thoát nước trong thời gian thi công không (PK.consU) */
(function () {
  'use strict';
  GeoWidget.register('ch07_thoi_gian_thoat', function (ui, el) {
    var st = { k: 4e-4, E: 3000, nu: 0.35, H: 7, t: 10 }, TU = 0.05, TD = 1;
    var g = ui.group('Lớp đất và thời gian');
    [['k', 'Hệ số thấm k (m/ngày)', 1e-7, 1000, 1e-5], ['E', 'Mô đun E′ (kN/m²)', 500, 300000, 100], ['nu', 'Hệ số Poisson ν′', 0, 0.49, 0.01], ['H', 'Đường thoát nước dài nhất Hdr (m)', 0.1, 100, 0.1], ['t', 'Thời gian t (ngày)', 0.001, 100000, 1]].forEach(function (a) {
      ui.number({ label: a[1], value: st[a[0]], min: a[2], max: a[3], step: a[4], onChange: function (v) { st[a[0]] = v; draw(); } }, g);
    });
    var out = ui.readout([['eo', 'Eoed = E′(1−ν′)/((1+ν′)(1−2ν′))'], ['cv', 'cv = k·Eoed/γw'], ['Tv', 'Tv = cv·t/Hdr²'], ['U', 'Độ cố kết U'], ['tu', 't tại Tv = 0,05'], ['td', 't tại Tv = 1'], ['kl', 'Kết luận']]);
    var K = MK.svg(ui, 600, 380, draw);
    function fmtT(t) { return t < 0.1 ? MK.f(t * 24, 1) + ' giờ' : (t > 730 ? MK.f(t, 0) + ' ngày (≈ ' + MK.f(t / 365, 1) + ' năm)' : MK.f(t, 1) + ' ngày'); }
    function calc() {
      var eo = st.E * (1 - st.nu) / ((1 + st.nu) * (1 - 2 * st.nu)), cv = st.k * eo / PK.GW, Tv = cv * st.t / (st.H * st.H);
      return { eo: eo, cv: cv, Tv: Tv, U: PK.consU(Tv), tu: TU * st.H * st.H / cv, td: TD * st.H * st.H / cv };
    }
    function draw() {
      var C = K.C(); K.clear(); var c = calc(), x0 = 70, x1 = 570, y0 = 40, y1 = 290, L0 = -2, L1 = 4, i;
      function X(t) { var v = Math.log(Math.max(t, 1e-9)) / Math.LN10; return x0 + (x1 - x0) * Math.min(1, Math.max(0, (v - L0) / (L1 - L0))); }
      function Y(u) { return y1 - (y1 - y0) * u; }
      var xa = X(c.tu), xb = X(c.td);
      K.el('rect', { x: x0, y: y0, width: Math.max(0, xa - x0), height: y1 - y0, fill: C.fillBlue });
      K.el('rect', { x: xa, y: y0, width: Math.max(0, xb - xa), height: y1 - y0, fill: C.fillOrange });
      K.el('rect', { x: xb, y: y0, width: Math.max(0, x1 - xb), height: y1 - y0, fill: C.fillGreen });
      [[x0, xa, 'Undrained', C.blue], [xa, xb, 'Trung gian', C.orange], [xb, x1, 'Drained', C.green]].forEach(function (b) { if (b[1] - b[0] > 100) K.text((b[0] + b[1]) / 2, y0 + 24, b[2], { 'text-anchor': 'middle', 'font-size': 18, fill: b[3] }); });
      for (i = 0; i <= 4; i++) { K.line(x0, Y(i / 4), x1, Y(i / 4), { stroke: C.border }); K.text(x0 - 8, Y(i / 4) + 6, (i * 25) + '', { 'text-anchor': 'end', 'font-size': 18, fill: C.muted }); }
      for (i = L0; i <= L1; i++) { var xx = X(Math.pow(10, i)); K.line(xx, y1, xx, y1 + 6, { stroke: C.muted }); K.text(xx, y1 + 26, MK.f(Math.pow(10, i), i < 0 ? 2 : 0), { 'text-anchor': 'middle', 'font-size': 16, fill: C.muted }); }
      K.line(x0, y0, x0, y1, { 'stroke-width': 2 }); K.line(x0, y1, x1, y1, { 'stroke-width': 2 });
      K.text(x0, 24, 'Độ cố kết U (%)', { 'font-size': 18 }); K.text(x1, y1 + 54, 'thời gian t (ngày, thang log)', { 'text-anchor': 'end', 'font-size': 18, fill: C.muted });
      var pts = []; for (i = 0; i <= 160; i++) { var t = Math.pow(10, L0 + (L1 - L0) * i / 160); pts.push([X(t), Y(PK.consU(c.cv * t / (st.H * st.H)))]); }
      K.poly(pts, { open: true, fill: 'none', stroke: C.red, 'stroke-width': 3 });
      var xt = X(st.t); K.line(xt, y0, xt, y1, { stroke: C.text, 'stroke-dasharray': '6 5' }); K.circle(xt, Y(c.U), 7, { fill: C.red });
      var lo = c.U < 0.85; K.text(lo ? xt - 12 : Math.min(xt + 12, 500), lo ? Y(c.U) - 14 : Y(c.U) + 28, 'U = ' + MK.f(c.U * 100, 0) + ' %', { 'text-anchor': lo ? 'end' : 'start', 'font-size': 18, fill: C.red });
      out('eo', MK.f(c.eo, 0) + ' kN/m²'); out('cv', MK.f(c.cv, c.cv < 0.01 ? 5 : 3) + ' m²/ngày'); out('Tv', MK.f(c.Tv, 3)); out('U', MK.f(c.U * 100, 1) + ' %');
      out('tu', fmtT(c.tu)); out('td', fmtT(c.td));
      out('kl', c.Tv < TU ? 'Undrained' : (c.Tv > TD ? 'Drained' : 'Trung gian (cố kết)'));
    }
    draw(); el.__debug = function () { return { st: st, c: calc() }; };
  });
})();
