/* ch14_banh_xe.js — Bánh xe 72,5 kN trên vùng 510 × 250 mm đặt lên bản kê bốn cạnh (nghiệm Navier) so với dải tương đương (Bài 3). */
(function () {
  'use strict';
  if (typeof GeoWidget === 'undefined') return;
  GeoWidget.register('ch14_banh_xe', function (ui, el) {
    var st = { S: 2.4, L: 6, h: 0.2, P: 72.5, u: 0.51, v: 0.25, xc: 1.2, yc: 3 };
    var g = ui.group('Tấm kê bốn cạnh và bánh xe');
    [['S', 'Nhịp ngang S, giữa hai dầm (m)', 1, 5, 0.1], ['L', 'Nhịp dọc L, giữa hai dầm ngang (m)', 2, 20, 0.5], ['h', 'Chiều dày bản h (m)', 0.12, 0.4, 0.01], ['P', 'Tải một bánh P (kN)', 10, 150, 0.5], ['u', 'Vệt bánh theo phương ngang (m)', 0.1, 1.5, 0.01], ['v', 'Vệt bánh theo phương dọc (m)', 0.1, 1.5, 0.01], ['yc', 'Vị trí bánh theo phương dọc (m)', 0.3, 19, 0.1]].forEach(function (p) {
      ui.number({ label: p[1], value: st[p[0]], min: p[2], max: p[3], step: p[4], onChange: function (v) { st[p[0]] = v; clampPos(); draw(); } }, g);
    });
    var sl = ui.slider({ label: 'Vị trí bánh theo phương ngang x (m)', min: 0.3, max: 2.1, step: 0.05, value: st.xc, decimals: 2, unit: 'm', onInput: function (v) { st.xc = v; draw(); } });
    var out = ui.readout([['p', 'Áp lực dưới vệt bánh'], ['mx', 'Mxx dưới bánh'], ['my', 'Myy dưới bánh'], ['mxy', 'Mxy dưới bánh'], ['mm', 'Mxx lớn nhất trên đường x'], ['w', 'Độ võng dưới bánh'], ['st', 'Dải tương đương (1 m)'], ['ra', 'Tấm / dải']]);
    var K = MK.svg(ui, 600, 380, draw);
    function clampPos() { st.xc = Math.min(Math.max(st.xc, st.u / 2 + 0.01), st.S - st.u / 2 - 0.01); st.yc = Math.min(Math.max(st.yc, st.v / 2 + 0.01), st.L - st.v / 2 - 0.01); }
    function draw() {
      clampPos();
      var C = K.C(); K.clear();
      var i, j, p = st.P / (st.u * st.v);
      var pl = MK.dk.plate({ a: st.S, b: st.L, h: st.h, E: 3e7, nu: 0.2, patches: [{ x: st.xc, y: st.yc, u: st.u, v: st.v, p: p }], M: 24, N: Math.max(40, Math.round(st.L * 14)) });
      var s = Math.min(205 / st.S, 300 / st.L), x0 = 30, y0 = 50, w = st.S * s, h = st.L * s;
      function X(x) { return x0 + x * s; } function Y(y) { return y0 + y * s; }
      var nxc = 10, nyc = Math.max(10, Math.round(nxc * st.L / st.S)), vals = [], mxv = 1e-9;
      for (j = 0; j < nyc; j++) for (i = 0; i < nxc; i++) { var r = pl.at((i + 0.5) * st.S / nxc, (j + 0.5) * st.L / nyc).Mxx; vals.push(r); if (Math.abs(r) > mxv) mxv = Math.abs(r); }
      vals.forEach(function (r, k) { var ii = k % nxc, jj = Math.floor(k / nxc); K.el('rect', { x: X(ii * st.S / nxc), y: Y(jj * st.L / nyc), width: w / nxc + 0.5, height: h / nyc + 0.5, fill: C.blue, opacity: Math.max(0, r) / mxv * 0.85 }); });
      K.el('rect', { x: x0, y: y0, width: w, height: h, fill: 'none', stroke: C.text, 'stroke-width': 2 });
      K.el('rect', { x: X(st.xc - st.u / 2), y: Y(st.yc - st.v / 2), width: st.u * s, height: st.v * s, fill: C.red, stroke: C.red });
      K.text(x0, y0 - 16, 'Mặt bằng tấm (xanh đậm: Mxx lớn)', { 'font-size': 18, fill: C.text });
      K.text(x0 + w / 2, y0 + h + 24, 'S = ' + MK.f(st.S, 1) + ' m', { 'font-size': 18, fill: C.muted, 'text-anchor': 'middle' });
      /* đồ thị Mxx theo x tại y = yc */
      var gx0 = 280, gw = 290, gy0 = 190, gh = 100, np = 40, prof = [], mmax = 0, xm = 0, c;
      for (i = 0; i <= np; i++) { c = pl.at(st.S * i / np, st.yc); prof.push(c.Mxx); if (c.Mxx > mmax) { mmax = c.Mxx; xm = st.S * i / np; } }
      var here = pl.at(st.xc, st.yc);
      var wd = MK.dk.width(st.S), Mst = st.P * st.xc * (st.S - st.xc) / st.S / wd.pos;
      var top = Math.max(mmax, Mst, 1) * 1.15, sc = gh / top;
      K.line(gx0, gy0, gx0 + gw, gy0, { stroke: C.muted, 'stroke-width': 1.5 });
      K.poly(prof.map(function (m, k) { return [gx0 + gw * k / np, gy0 - Math.max(m, 0) * sc]; }), { open: true, fill: 'none', stroke: C.blue, 'stroke-width': 3 });
      K.line(gx0, gy0 - Mst * sc, gx0 + gw, gy0 - Mst * sc, { stroke: C.orange, 'stroke-width': 3, 'stroke-dasharray': '8 5' });
      K.line(gx0 + gw * st.xc / st.S, gy0 + 6, gx0 + gw * st.xc / st.S, gy0 - gh - 4, { stroke: C.red, 'stroke-width': 1.5, 'stroke-dasharray': '3 4' });
      K.text(gx0, gy0 - gh - 30, 'Mxx dọc đường ngang qua bánh', { 'font-size': 18, fill: C.text });
      K.text(gx0, gy0 - gh - 10, 'xanh: tấm; cam đứt: dải tương đương', { 'font-size': 18, fill: C.muted });
      K.text(gx0, gy0 + 28, 'x = 0', { 'font-size': 18, fill: C.muted }); K.text(gx0 + gw, gy0 + 28, 'x = S', { 'font-size': 18, fill: C.muted, 'text-anchor': 'end' });
      K.text(gx0, gy0 + 62, 'Dải: M = P·x(S − x)/S chia cho E', { 'font-size': 18, fill: C.orange });
      K.text(gx0, gy0 + 88, 'E = 660 + 0,55·S = ' + MK.f(wd.pos, 2) + ' m', { 'font-size': 18, fill: C.orange });
      out('p', MK.f(p, 1) + ' kN/m²');
      out('mx', MK.f(here.Mxx, 2) + ' kN·m/m');
      out('my', MK.f(here.Myy, 2) + ' kN·m/m');
      out('mxy', MK.f(here.Mxy, 2) + ' kN·m/m');
      out('mm', MK.f(mmax, 2) + ' tại x = ' + MK.f(xm, 2));
      out('w', MK.f(here.w * 1000, 3) + ' mm');
      out('st', MK.f(Mst, 2) + ' kN·m/m');
      out('ra', MK.f(here.Mxx / Mst, 2));
      st.res = { p: p, here: here, mmax: mmax, Mst: Mst };
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
