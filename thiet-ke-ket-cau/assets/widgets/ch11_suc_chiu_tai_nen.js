/* ch11_suc_chiu_tai_nen.js — Cường độ tiêu chuẩn của nền R theo TCVN 9362:2012 (4.6.9), hệ số A, B, D, γ2 theo mực nước ngầm, diện tích móng, Kz = R/s */
(function () {
  'use strict';
  var f = function (x, d) { return (+x).toFixed(d == null ? 0 : d).replace('.', ','); };
  function abd(phiDeg) {
    var p = phiDeg * Math.PI / 180;
    if (phiDeg <= 0) return { A: 0, B: 1, D: Math.PI };
    var t = 1 / Math.tan(p) + p - Math.PI / 2;
    return { A: 0.25 * Math.PI / t, B: 1 + Math.PI / t, D: Math.PI / Math.tan(p) / t };
  }
  /* mnn: 'duoi' (mực nước ngầm dưới đáy móng d mét) hoặc 'tren' (mực nước ngầm cao hơn đáy móng D1 mét) */
  function calc(s) {
    var k = abd(s.phi), gw = 10, q, g2, case2;
    if (s.mnn === 'tren') {
      var D1 = Math.min(s.D1, s.Df);
      q = (s.Df - D1) * s.gt + D1 * (s.gsat - gw); g2 = s.gsat - gw; case2 = 'MNN trên đáy: γsat − γw';
    } else {
      q = s.Df * s.gt; var r = s.d / s.B;
      if (r <= 0) { g2 = s.gsat - gw; case2 = 'd/B = 0: γsat − γw'; }
      else if (r <= 1) { g2 = (s.gd * s.d + (s.gsat - gw) * (s.B - s.d)) / s.B; case2 = '0 < d/B ≤ 1: trung bình'; }
      else { g2 = s.gd; case2 = 'd/B > 1: γd'; }
    }
    var R = s.m1 * s.m2 / s.ktc * (k.A * s.B * g2 + k.B * q + k.D * s.c);
    var Areq = s.N / (R - q), Lreq = Areq / s.B;
    return { k: k, q: q, g2: g2, case2: case2, R: R, Areq: Areq, Lreq: Lreq, Kz: R / (s.sg / 100) };
  }
  GeoWidget.register('ch11_suc_chiu_tai_nen', function (ui, el) {
    var st = { B: 1.5, Df: 1.5, gt: 19, gd: 19.04, gsat: 19.04, phi: 31.51, c: 2.1, m1: 1.3, m2: 1.3, ktc: 1, mnn: 'duoi', d: 1.9, D1: 0.5, N: 800, sg: 1 };
    var g1 = ui.group('Móng và đất');
    [['B', 'Bề rộng móng b (m)', 0.5, 6, 0.1], ['Df', 'Độ sâu đặt móng h (m)', 0.5, 5, 0.1], ['gt', 'γ đất lấp trên đáy móng (kN/m³)', 14, 22, 0.1], ['gd', 'γ đất dưới đáy móng, tự nhiên γd (kN/m³)', 14, 22, 0.01], ['gsat', 'γsat đất bão hòa (kN/m³)', 14, 23, 0.01], ['phi', 'Góc ma sát trong φII (độ)', 0, 44, 0.01], ['c', 'Lực dính cII (kPa)', 0, 100, 0.1]].forEach(function (p) {
      ui.number({ label: p[1], value: st[p[0]], min: p[2], max: p[3], step: p[4], onChange: function (v) { st[p[0]] = v; run(); } }, g1);
    });
    var g2 = ui.group('Hệ số điều kiện làm việc');
    [['m1', 'm1 (tra Bảng 2.1 theo loại đất)', 0.8, 1.5, 0.05], ['m2', 'm2 (kết cấu mềm = 1; cứng nội suy theo L/H)', 0.8, 1.5, 0.05], ['ktc', 'ktc (1 nếu thí nghiệm trực tiếp; 1,1 nếu tra bảng)', 1, 1.2, 0.1]].forEach(function (p) {
      ui.number({ label: p[1], value: st[p[0]], min: p[2], max: p[3], step: p[4], onChange: function (v) { st[p[0]] = v; run(); } }, g2);
    });
    var g3 = ui.group('Nước ngầm, tải và độ lún giả định');
    ui.select({ label: 'Vị trí mực nước ngầm', value: st.mnn, options: [['duoi', 'Dưới đáy móng (cách đáy d)'], ['tren', 'Cao hơn đáy móng (D1 trên đáy)']], onChange: function (v) { st.mnn = v; run(); } });
    [['d', 'd: từ đáy móng xuống MNN (m)', 0, 20, 0.1], ['D1', 'D1: từ MNN xuống đáy móng (m)', 0, 5, 0.1], ['N', 'Tải tiêu chuẩn N chân cột (kN)', 50, 5000, 10], ['sg', 'Độ lún giả định s (cm), Kz = R/s', 0.5, 5, 0.1]].forEach(function (p) {
      ui.number({ label: p[1], value: st[p[0]], min: p[2], max: p[3], step: p[4], onChange: function (v) { st[p[0]] = v; run(); } }, g3);
    });
    var out = ui.readout([['abd', 'Hệ số A / B / D (theo φII)'], ['q', 'q = tải bên cạnh đáy móng (kPa)'], ['g2', 'γ2 dưới đáy móng (kN/m³)'], ['cs', 'Trường hợp nước ngầm'], ['R', 'R = m1·m2/ktc·(A·b·γ2 + B·q + D·c) (kPa)'], ['A', 'Diện tích cần A = N/(R − q) (m²)'], ['L', 'Cạnh còn lại L = A/b (m)'], ['Kz', 'Hệ số nền Kz = R/s (kN/m³)']]);
    function run() {
      var r = calc(st);
      out('abd', f(r.k.A, 3) + ' / ' + f(r.k.B, 3) + ' / ' + f(r.k.D, 3));
      out('q', f(r.q, 1));
      out('g2', f(r.g2, 2));
      out('cs', r.case2);
      out('R', f(r.R, 1));
      out('A', r.R > r.q ? f(r.Areq, 3) : 'R ≤ q: nền không đủ');
      out('L', r.R > r.q ? f(r.Lreq, 3) + (r.Lreq < st.B ? ' (< b: móng vuông ' + f(Math.sqrt(r.Areq), 2) + ' m)' : '') : '—');
      out('Kz', f(r.Kz, 0));
      draw(r);
      st.res = r;
    }
    function draw(r) {
      var W = 520, H = 300, gx = 40, gy = 70, sc = 24, Bm = st.B * sc * 1.6, cx = 260, i, s, yb = gy + st.Df * sc, ww;
      s = '<svg viewBox="0 0 ' + W + ' ' + H + '" style="width:100%;height:auto;max-height:340px;font:11px sans-serif" role="img" aria-label="Móng nông, độ sâu đặt móng và mực nước ngầm">';
      s += '<rect x="' + gx + '" y="' + gy + '" width="' + (W - 2 * gx) + '" height="200" fill="#8a6d3b" fill-opacity="0.2"/><line x1="' + gx + '" x2="' + (W - gx) + '" y1="' + gy + '" y2="' + gy + '" stroke="var(--text)" stroke-width="1.5"/>';
      s += '<rect x="' + (cx - Bm / 2) + '" y="' + (yb - 14) + '" width="' + Bm + '" height="14" fill="var(--muted)" stroke="var(--text)"/><rect x="' + (cx - 9) + '" y="' + (gy - 28) + '" width="18" height="' + (yb - 14 - gy + 28) + '" fill="var(--muted)" stroke="var(--text)"/>';
      var ym = st.mnn === 'tren' ? yb - st.D1 * sc : yb + st.d * sc; ym = Math.min(ym, 265);
      s += '<line x1="' + gx + '" x2="' + (W - gx) + '" y1="' + ym + '" y2="' + ym + '" stroke="#2f6fdb" stroke-width="2" stroke-dasharray="6 3"/><text x="' + (W - gx - 4) + '" y="' + (ym - 4) + '" text-anchor="end" fill="#2f6fdb">MNN</text>';
      s += '<line x1="' + (cx + Bm / 2 + 20) + '" x2="' + (cx + Bm / 2 + 20) + '" y1="' + gy + '" y2="' + yb + '" stroke="var(--text)"/><text x="' + (cx + Bm / 2 + 26) + '" y="' + ((gy + yb) / 2 + 4) + '" fill="var(--text)">h = ' + f(st.Df, 1) + ' m, q = ' + f(r.q, 1) + ' kPa</text>';
      s += '<line x1="' + (cx - Bm / 2) + '" x2="' + (cx + Bm / 2) + '" y1="' + (yb + 10) + '" y2="' + (yb + 10) + '" stroke="var(--text)"/><text x="' + cx + '" y="' + (yb + 24) + '" text-anchor="middle" fill="var(--text)">b = ' + f(st.B, 1) + ' m</text>';
      s += '<text x="' + (gx + 6) + '" y="' + (gy + 16) + '" fill="var(--muted)">đất lấp γ = ' + f(st.gt, 1) + '</text><text x="' + (gx + 6) + '" y="' + (yb + 40) + '" fill="var(--text)">R = ' + f(r.R, 1) + ' kPa; Kz = ' + f(r.Kz, 0) + ' kN/m³</text></svg>';
      ui.stage.innerHTML = s;
    }
    run();
    el.__debug = function () { return st; };
  });
  if (typeof module !== 'undefined' && module.exports) module.exports = { calc: calc, abd: abd };
})();
