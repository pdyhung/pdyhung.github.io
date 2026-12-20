/* ch02_tuong_dich_chuyen.js — Tường dịch chuyển: K đi từ bị động qua K0 tới chủ động (đường cong minh họa, PK.K0/Ka/Kp) */
(function () {
  'use strict';
  GeoWidget.register('ch02_tuong_dich_chuyen', function (ui, el) {
    var st = { phi: 30, gam: 18, H: 6, ra: 0.2, rp: 2, y: 12 };
    var g = ui.group('Đất, tường và dịch chuyển');
    [['phi', 'Góc ma sát φ′ (độ)', 15, 45, 1], ['gam', 'Dung trọng γ (kN/m³)', 12, 24, 0.5], ['H', 'Chiều cao tường H (m)', 1, 30, 0.5], ['ra', 'Dịch chuyển chủ động đủ, ya/H (%)', 0.05, 2, 0.05], ['rp', 'Dịch chuyển bị động đủ, yp/H (%)', 0.5, 10, 0.5], ['y', 'Dịch chuyển y (mm); + ra xa đất, − ép vào đất', -600, 300, 1]].forEach(function (a) {
      ui.number({ label: a[1], value: st[a[0]], min: a[2], max: a[3], step: a[4], onChange: function (v) { if (isFinite(v)) st[a[0]] = Math.min(a[3], Math.max(a[2], v)); draw(); } }, g);
    });
    var out = ui.readout([['yh', 'y / H'], ['k', 'K đang huy động'], ['p', 'Áp lực ngang ở chân tường'], ['E', 'Hợp lực E = ½·K·γ·H²'], ['tt', 'Trạng thái']]);
    var K = MK.svg(ui, 600, 400, draw);
    function Kof(y) {
      var k0 = PK.K0(st.phi), ka = PK.Ka(st.phi), kp = PK.Kp(st.phi), ya = st.ra / 100 * st.H * 1000, yp = st.rp / 100 * st.H * 1000;
      return y >= 0 ? ka + (k0 - ka) * Math.exp(-3 * y / ya) : kp - (kp - k0) * Math.exp(-3 * -y / yp);
    }
    function draw() {
      var C = K.C(); K.clear(); var k0 = PK.K0(st.phi), ka = PK.Ka(st.phi), kp = PK.Kp(st.phi), ya = st.ra / 100 * st.H * 1000, yp = st.rp / 100 * st.H * 1000, k = Kof(st.y), i;
      var yt = 60, hh = 260, xw = 250, off = Math.max(-1, Math.min(1, st.y > 0 ? st.y / ya : st.y / yp)) * 22, pmax = kp * st.gam * st.H, ps = 130 / pmax;
      K.el('rect', { x: 20, y: yt, width: xw - 20 + off - 7, height: hh, fill: C.soil, stroke: C.border });
      K.line(10, yt, xw + 30, yt, { 'stroke-width': 2 });
      K.el('rect', { x: xw + off - 7, y: yt - 10, width: 14, height: hh + 10, fill: C.concrete, stroke: C.text });
      var pw = k * st.gam * st.H * ps;
      K.poly([[xw + off - 7, yt], [xw + off - 7 - 0, yt + hh], [xw + off - 7 - pw, yt + hh]], { fill: C.fillOrange, stroke: C.orange, 'stroke-width': 2 });
      for (i = 1; i <= 4; i++) { var yy = yt + hh * i / 5, pp2 = k * st.gam * st.H * i / 5 * ps; K.arrow(xw + off - 7 - Math.max(pp2, 6), yy, xw + off - 7, yy, C.orange, 2); }
      K.text(20, yt + hh + 26, 'K·γ·H = ' + MK.f(k * st.gam * st.H, 1) + ' kN/m²', { 'font-size': 18, fill: C.orange });
      K.text(xw + 18, yt + 20, st.y > 0 ? '→ ra xa đất' : (st.y < 0 ? '← ép vào đất' : 'đứng yên'), { 'font-size': 18, fill: C.muted });
      var cx = 480, cw = 90, ch = 240, cy = 70; /* biểu đồ K theo y: nửa trái = bị động, nửa phải = chủ động */
      K.line(cx - cw, cy + ch, cx + cw, cy + ch, { 'stroke-width': 2 }); K.line(cx, cy, cx, cy + ch, { stroke: C.muted });
      function X(y) { return y >= 0 ? cx + cw * Math.min(1.3, y / ya) * 0.77 : cx + cw * Math.max(-1.3, y / yp) * 0.77; } function Y(kk) { return cy + ch - ch * kk / (kp * 1.05); }
      var P = []; for (i = -60; i <= 60; i++) { var yv = i >= 0 ? ya * 1.3 * i / 60 : yp * 1.3 * i / 60; P.push([X(yv), Y(Kof(yv))]); }
      K.poly(P, { open: true, fill: 'none', stroke: C.green, 'stroke-width': 3 });
      [[ka, 'Ka', C.red], [k0, 'K0', C.green], [kp, 'Kp', C.blue]].forEach(function (t) { K.line(cx - cw, Y(t[0]), cx + cw, Y(t[0]), { stroke: t[2], 'stroke-dasharray': '4 5' }); K.text(cx + cw + 4, Y(t[0]) + (t[1] === 'Ka' ? 14 : (t[1] === 'K0' ? 0 : 6)), t[1], { fill: t[2], 'font-size': 18 }); });
      K.circle(X(Math.max(-yp * 1.3, Math.min(ya * 1.3, st.y))), Y(k), 7, { fill: C.orange });
      K.text(cx - cw, cy + ch + 28, 'bị động', { fill: C.blue, 'font-size': 18 }); K.text(cx + cw, cy + ch + 28, 'chủ động', { fill: C.red, 'font-size': 18, 'text-anchor': 'end' });
      K.text(cx, cy - 14, 'K theo dịch chuyển', { 'text-anchor': 'middle', 'font-size': 18, fill: C.muted });
      var E = 0.5 * k * st.gam * st.H * st.H, tt = st.y > 0 ? (st.y >= ya ? 'chủ động gần giới hạn' : 'đang huy động chủ động') : (st.y === 0 ? 'nghỉ (K0)' : (-st.y >= yp ? 'bị động gần giới hạn' : 'đang huy động bị động'));
      out('yh', MK.f(st.y / st.H / 10, 3) + ' %'); out('k', MK.f(k, 3)); out('p', MK.f(k * st.gam * st.H, 1) + ' kN/m²'); out('E', MK.f(E, 1) + ' kN/m'); out('tt', tt);
    }
    draw(); el.__debug = function () { return st; };
  });
})();
