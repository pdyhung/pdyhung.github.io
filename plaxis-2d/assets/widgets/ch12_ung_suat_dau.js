/* ch12_ung_suat_dau.js — Kiểm tra ứng suất ban đầu Đồ án 1 bằng tay (PK.stress, K0 = 1 − sin φ′) và so với số đọc từ Output */
(function () {
  'use strict';
  GeoWidget.register('ch12_ung_suat_dau', function (ui, el) {
    var D = window.DA1W, st = { z: 10, gwl: D.gwl, q: 0, pl: 110.2 }, u = {}, g = ui.group('Điểm kiểm tra');
    [['z', 'Độ sâu z (m)', 0.5, 32, 0.5], ['gwl', 'Mực nước ngầm (m)', 0, 32, 0.5], ['q', 'Tải mặt q (kN/m²)', 0, 100, 5], ['pl', 'σ′v đọc từ Output, nén dương (kN/m²)', 0, 1000, 0.1]].forEach(function (c) {
      ui.number({ label: c[1], value: st[c[0]], min: c[2], max: c[3], step: c[4], onChange: function (v) { st[c[0]] = v; draw(); } }, g);
    });
    var out = ui.readout([['sv', 'Ứng suất tổng σv'], ['u', 'Áp lực nước u'], ['se', 'Hữu hiệu σ′v (tay)'], ['k0', 'K0 của lớp'], ['sh', 'σ′h = K0·σ′v'], ['dl', 'Lệch so với Output'], ['kq', 'Kết luận'], ['used', 'Giá trị đang dùng']]);
    var K = MK.svg(ui, 600, 440, draw);
    function draw() {
      var C = K.C(); K.clear();
      u.z = D.num(st.z, 0.5, 32, 10); u.gwl = D.num(st.gwl, 0, 32, D.gwl); u.q = D.num(st.q, 0, 100, 0); u.pl = D.num(st.pl, 0, 1000, 110.2);
      var zm = 32, y0 = 50, s = 360 / zm, x0 = 230, w = 340, top = 0, i, mx = PK.stress(D.layers, u.gwl, zm, u.q).sv;
      PK.layers(K, { x: 10, w: 110, y0: y0, s: s, layers: D.layers, zmax: zm });
      D.layers.forEach(function (l, k) { var b = Math.min(zm, top + l.h); if (b - top >= 4) K.text(65, y0 + (top + (b - top) * (k === 1 ? 0.7 : 0.5)) * s + 6, String(k + 1), { 'text-anchor': 'middle', 'font-size': 20 }); top += l.h; });
      PK.water(K, 6, 130, y0 + u.gwl * s, { xt: 30 });
      var A = [[], [], []]; for (i = 0; i <= 160; i++) { var zz = zm * i / 160, r = PK.stress(D.layers, u.gwl, zz, u.q); [r.sv, r.u, r.sve].forEach(function (v, k) { A[k].push([x0 + w * v / mx, y0 + zz * s]); }); }
      K.line(x0, y0, x0 + w, y0); K.line(x0, y0, x0, y0 + zm * s);
      K.text(x0 + w, y0 - 10, MK.f(mx, 0) + ' kN/m²', { 'text-anchor': 'end', 'font-size': 18, fill: C.muted });
      [C.red, C.blue, C.green].forEach(function (c, k) { K.poly(A[k], { open: true, fill: 'none', stroke: c, 'stroke-width': 3 }); });
      K.line(10, y0 + u.z * s, x0 + w, y0 + u.z * s, { stroke: C.muted, 'stroke-dasharray': '5 5' });
      [['σv', C.red, 250], ['u', C.blue, 340], ['σ′v', C.green, 400]].forEach(function (t) { K.text(t[2], 428, t[0], { fill: t[1], 'font-size': 20 }); });
      var r2 = PK.stress(D.layers, u.gwl, u.z, u.q), l = D.layers[r2.layer], k0 = 1 - Math.sin(l.phi * Math.PI / 180), dl = r2.sve > 0 ? 100 * (u.pl - r2.sve) / r2.sve : 0;
      var ad = Math.abs(dl), kq = ad <= 2 ? 'Đạt (≤ 2 %)' : (ad <= 5 ? 'Tạm chấp nhận, xem lại lưới' : 'Dừng: kiểm tra mực nước, γ');
      out('sv', MK.f(r2.sv, 1) + ' kN/m²'); out('u', MK.f(r2.u, 1) + ' kN/m²'); out('se', MK.f(r2.sve, 1) + ' kN/m²'); out('k0', MK.f(k0, 3) + ' (lớp ' + (r2.layer + 1) + ')');
      out('sh', MK.f(k0 * r2.sve, 1) + ' kN/m²'); out('dl', MK.f(dl, 1) + ' %'); out('kq', kq);
      out('used', 'z = ' + MK.f(u.z, 1) + ', nước −' + MK.f(u.gwl, 1) + ', q = ' + MK.f(u.q, 0));
    }
    draw(); el.__debug = function () { return { st: st, used: u }; };
  });
})();
