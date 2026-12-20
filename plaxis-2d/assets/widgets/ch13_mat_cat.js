/* ch13_mat_cat.js — Mặt cắt hố không đối xứng của Đồ án 2: hai tường, tải trái ≠ phải, chênh áp lực chủ động Rankine (PK.Ka) */
(function () {
  'use strict';
  GeoWidget.register('ch13_mat_cat', function (ui, el) {
    var D = window.DA2W, st = { qL: 20, qR: 10, H: 8.5 }, u = {}, g = ui.group('Tải mặt và độ sâu đào');
    [['qL', 'Tải bên trái qL (kN/m²)', 0, 100, 1], ['qR', 'Tải bên phải qR (kN/m²)', 0, 100, 1], ['H', 'Độ sâu đào H (m)', 1, 14, 0.5]].forEach(function (a) {
      ui.number({ label: a[1], value: st[a[0]], min: a[2], max: a[3], step: a[4], onChange: function (v) { st[a[0]] = v; draw(); } }, g);
    });
    var out = ui.readout([['dq', 'Chênh tải Δq = qL − qR'], ['dp', 'Chênh áp lực chủ động ở mặt đất'], ['dF', 'Hợp lực chênh ΔF tới độ sâu H'], ['W', 'Bề rộng mô hình gợi ý'], ['used', 'Giá trị đang dùng']]);
    var K = MK.svg(ui, 600, 440, draw);
    function draw() {
      var C = K.C(); K.clear();
      u.qL = D.num(st.qL, 0, 100, 20); u.qR = D.num(st.qR, 0, 100, 10); u.H = D.num(st.H, 1, 14, 8.5);
      var s = 10.5, x0 = 20, y0 = 62, mx = 8, zmax = 24, i;
      var q = D.hole(K, { x0: x0, y0: y0, s: s, mx: mx, zmax: zmax, H: u.H, gwl: D.gwl, slabs: [], struts: [], qL: u.qL, qR: u.qR });
      D.layers.forEach(function (l, k) { var t0 = k ? D.bot[k - 1] : 0, b = Math.min(zmax, D.bot[k]); if (b - t0 >= 3) K.text(x0 + 40, y0 + (t0 + (b - t0) / 2) * s + 6, String(k + 1), { 'font-size': 20, fill: C.text, 'font-weight': 'bold' }); });
      K.text((q.xl + q.xr) / 2, y0 + 3 * s, 'mặt cắt A–A: B = ' + MK.f(D.B, 0) + ' m', { 'text-anchor': 'middle', 'font-size': 18, fill: C.muted });
      K.line(q.xl, y0 - 50, q.xr, y0 - 50, { stroke: C.muted }); K.line(q.xl, y0 - 56, q.xl, y0 - 44, { stroke: C.muted }); K.line(q.xr, y0 - 56, q.xr, y0 - 44, { stroke: C.muted });
      K.text((q.xl + q.xr) / 2, y0 - 56, 'hố đào (không đối xứng)', { 'text-anchor': 'middle', 'font-size': 18, fill: C.muted });
      K.text(q.xl, y0 + zmax * s + 24, 'tường trái', { 'text-anchor': 'middle', 'font-size': 18, fill: C.red }); K.text(q.xr, y0 + zmax * s + 24, 'tường phải', { 'text-anchor': 'middle', 'font-size': 18, fill: C.purple });
      K.text(x0 + 4, y0 + zmax * s + 50, 'Lớp 1 cát mịn · 2 cát thô · 3 cát bụi rời · 4 á sét · 5 cát mịn chặt', { 'font-size': 18, fill: C.muted });
      var dq = u.qL - u.qR, k1 = PK.Ka(D.layers[0].phi);
      out('dq', MK.f(dq, 0) + ' kN/m²'); out('dp', MK.f(k1 * dq, 1) + ' kN/m²  (Ka lớp 1 = ' + MK.f(k1, 2) + ')'); out('dF', MK.f(D.dF(dq, u.H), 1) + ' kN/m');
      out('W', MK.f(D.B + 2 * 4 * u.H, 0) + ' m (B + 2 × 4H)'); out('used', 'qL = ' + MK.f(u.qL, 0) + ', qR = ' + MK.f(u.qR, 0) + ' kN/m²; H = ' + MK.f(u.H, 1) + ' m');
    }
    draw(); el.__debug = function () { return { st: st, used: u }; };
  });
})();
