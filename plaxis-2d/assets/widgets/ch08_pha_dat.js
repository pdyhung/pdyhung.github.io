/* ch08_pha_dat.js — Sơ đồ ba pha của đất: từ Gs, e, Sr tính γ, γsat, γd, n, w */
(function () {
  'use strict';
  GeoWidget.register('ch08_pha_dat', function (ui, el) {
    var st = { Gs: 2.66, e: 0.747, Sr: 77 }, GW = 10, g = ui.group('Chỉ tiêu cơ bản');
    [['Gs', 'Tỷ trọng hạt Gs', 2, 3.2, 0.01], ['e', 'Hệ số rỗng e', 0.05, 4, 0.001], ['Sr', 'Độ bão hòa Sr (%)', 0, 100, 1]].forEach(function (a) {
      ui.number({ label: a[1], value: st[a[0]], min: a[2], max: a[3], step: a[4], onChange: function (v) { st[a[0]] = v; draw(); } }, g);
    });
    var out = ui.readout([['g', 'γ (đất ở trạng thái này)'], ['gs', 'γsat (Sr = 100 %)'], ['gd', 'γd (đất khô)'], ['gp', 'γ′ = γsat − γw'], ['n', 'Độ rỗng n'], ['w', 'Độ ẩm w']]);
    var K = MK.svg(ui, 600, 400, draw);
    function draw() {
      var C = K.C(); K.clear(); var Gs = st.Gs, e = st.e, Sr = st.Sr / 100, V = 1 + e, vw = Sr * e, va = e - vw;
      var gam = (Gs + Sr * e) * GW / V, gsat = (Gs + e) * GW / V, gd = Gs * GW / V, w = Sr * e / Gs;
      var x1 = 50, bw = 120, y0 = 50, H = 290, s = H / V, ya = y0, yw = y0 + va * s, ys = yw + vw * s;
      K.text(x1 + bw / 2, 30, 'Thể tích', { 'text-anchor': 'middle', 'font-size': 20, 'font-weight': 'bold' });
      K.el('rect', { x: x1, y: ya, width: bw, height: Math.max(0, va * s), fill: C.panel, stroke: C.border });
      K.el('rect', { x: x1, y: yw, width: bw, height: Math.max(0, vw * s), fill: C.fillBlue, stroke: C.blue });
      K.el('rect', { x: x1, y: ys, width: bw, height: s, fill: C.soil, stroke: C.border });
      var lab = function (x, y, t, col) { K.text(x, y + 6, t, { 'font-size': 18, fill: col || C.text }); };
      if (va * s > 22) lab(x1 + bw + 10, ya + va * s / 2, 'khí  Va = ' + MK.f(va, 3), C.muted);
      if (vw * s > 22) lab(x1 + bw + 10, yw + vw * s / 2, 'nước  Vw = ' + MK.f(vw, 3), C.blue);
      lab(x1 + bw + 10, ys + s / 2, 'hạt  Vs = 1', C.text);
      K.text(x1 + bw / 2, y0 + H + 26, 'V = 1 + e = ' + MK.f(V, 3), { 'text-anchor': 'middle', 'font-size': 18, fill: C.muted });
      var x2 = 390, W = Gs + Sr * e, s2 = H / (Gs + e), yw2 = y0 + H - W * s2, ys2 = y0 + H - Gs * s2;
      K.text(x2 + 60, 30, 'Trọng lượng (kN)', { 'text-anchor': 'middle', 'font-size': 20, 'font-weight': 'bold' });
      K.el('rect', { x: x2, y: yw2, width: 100, height: Math.max(0, (Sr * e) * s2), fill: C.fillBlue, stroke: C.blue });
      K.el('rect', { x: x2, y: ys2, width: 100, height: Gs * s2, fill: C.soil, stroke: C.border });
      if (Sr * e * s2 > 22) lab(x2 + 108, yw2 + Sr * e * s2 / 2, 'Ww = ' + MK.f(Sr * e * GW, 2), C.blue);
      lab(x2 + 108, ys2 + Gs * s2 / 2, 'Ws = ' + MK.f(Gs * GW, 2), C.text);
      K.text(300, 392, 'γw = 10 kN/m³;  Vs = 1 m³ để tính cho gọn', { 'text-anchor': 'middle', 'font-size': 18, fill: C.muted });
      out('g', MK.f(gam, 2) + ' kN/m³'); out('gs', MK.f(gsat, 2) + ' kN/m³'); out('gd', MK.f(gd, 2) + ' kN/m³'); out('gp', MK.f(gsat - GW, 2) + ' kN/m³');
      out('n', MK.f(e / V * 100, 1) + ' %'); out('w', MK.f(w * 100, 1) + ' %');
    }
    draw(); el.__debug = function () { return st; };
  });
})();
