/* ch11_co_ly.js — Đặc trưng cơ lý của đất: tiêu chuẩn Mohr–Coulomb, quan hệ pha (e, n, γk, γsat, Sr), trung bình có trọng số 3 lớp */
(function () {
  'use strict';
  var f = function (x, d) { return (+x).toFixed(d == null ? 0 : d).replace('.', ','); };
  GeoWidget.register('ch11_co_ly', function (ui, el) {
    var st = { c: 2.1, phi: 31.51, sg: 100, D: 2.64, w: 20.9, g: 1.904, h1: 2, h2: 4, h3: 6, a1: 28, a2: 12, a3: 32 };
    var g1 = ui.group('Mohr–Coulomb: τf = c + σ·tanφ');
    [['c', 'Lực dính c (kPa)', 0, 100, 0.5], ['phi', 'Góc ma sát trong φ (độ)', 0, 45, 0.5], ['sg', 'Ứng suất pháp σ trên mặt trượt (kPa)', 0, 400, 5]].forEach(function (p) {
      ui.number({ label: p[1], value: st[p[0]], min: p[2], max: p[3], step: p[4], onChange: function (v) { st[p[0]] = v; calc(); } }, g1);
    });
    var g2 = ui.group('Mẫu đất trong hồ sơ địa chất (hố khoan HK1, mẫu 1)');
    [['D', 'Tỷ trọng hạt Δ', 2.4, 2.9, 0.01], ['w', 'Độ ẩm W (%)', 5, 120, 0.1], ['g', 'Dung trọng tự nhiên γw (g/cm³)', 1.2, 2.2, 0.001]].forEach(function (p) {
      ui.number({ label: p[1], value: st[p[0]], min: p[2], max: p[3], step: p[4], onChange: function (v) { st[p[0]] = v; calc(); } }, g2);
    });
    var g3 = ui.group('Trung bình theo chiều dày: Atb = Σ Ai·hi / Σ hi (ví dụ φ hoặc E)');
    [['h1', 'h1 (m)', 0.1, 30, 0.1], ['a1', 'A1', 0, 1000, 1], ['h2', 'h2 (m)', 0.1, 30, 0.1], ['a2', 'A2', 0, 1000, 1], ['h3', 'h3 (m)', 0.1, 30, 0.1], ['a3', 'A3', 0, 1000, 1]].forEach(function (p) {
      ui.number({ label: p[1], value: st[p[0]], min: p[2], max: p[3], step: p[4], onChange: function (v) { st[p[0]] = v; calc(); } }, g3);
    });
    var out = ui.readout([['tau', 'Cường độ chống cắt τf (kPa)'], ['e', 'Hệ số rỗng e = Δ(1+W)/γw − 1'], ['n', 'Độ rỗng n = e/(1+e) (%)'], ['gk', 'Dung trọng khô γk = γw/(1+W) (g/cm³ ; kN/m³)'], ['gs', 'Dung trọng bão hòa γsat (kN/m³)'], ['sr', 'Độ bão hòa G = W·Δ/e (%)'], ['cl', 'Nhận xét theo e'], ['avg', 'Atb (trọng số theo chiều dày)']]);
    function calc() {
      var t = Math.tan(st.phi * Math.PI / 180), tau = st.c + st.sg * t, W = st.w / 100;
      var e = st.D * (1 + W) / st.g - 1, n = e / (1 + e), gk = st.g / (1 + W), gs = (st.D + e) / (1 + e), sr = W * st.D / e;
      var avg = (st.h1 * st.a1 + st.h2 * st.a2 + st.h3 * st.a3) / (st.h1 + st.h2 + st.h3);
      out('tau', f(tau, 1) + ' (tanφ = ' + f(t, 3) + ')');
      out('e', f(e, 3));
      out('n', f(n * 100, 1));
      out('gk', f(gk, 3) + ' ; ' + f(gk * 10, 1));
      out('gs', f(gs * 10, 1) + ' (γsat = ' + f(gs, 3) + ' g/cm³)');
      out('sr', f(sr * 100, 1));
      out('cl', e <= 0.7 ? 'đất tốt (e ≤ 0,70)' : e <= 0.8 ? 'trung bình (0,70–0,80)' : 'đất yếu (e > 0,80)');
      out('avg', f(avg, 2));
      draw(tau);
      st.res = { tau: tau, e: e, n: n, gk: gk, gs: gs, sr: sr, avg: avg };
    }
    function draw(tau) {
      var Wd = 460, H = 300, x0 = 55, y0 = 15, pw = 380, ph = 250, xm = 400, ym = Math.max(100, Math.ceil((st.c + xm * Math.tan(st.phi * Math.PI / 180)) / 50) * 50), i;
      var X = function (v) { return x0 + v / xm * pw; }, Y = function (v) { return y0 + ph - v / ym * ph; };
      var s = '<svg viewBox="0 0 ' + Wd + ' ' + H + '" style="width:100%;height:auto;max-height:340px;font:11px sans-serif" role="img" aria-label="Đường Mohr–Coulomb">';
      s += '<rect x="' + x0 + '" y="' + y0 + '" width="' + pw + '" height="' + ph + '" fill="var(--surface)" stroke="var(--border)"/>';
      for (i = 0; i <= xm; i += 100) s += '<text x="' + X(i) + '" y="' + (y0 + ph + 14) + '" text-anchor="middle" fill="var(--muted)">' + i + '</text>';
      for (i = 0; i <= ym; i += ym / 5) s += '<line x1="' + x0 + '" x2="' + (x0 + pw) + '" y1="' + Y(i) + '" y2="' + Y(i) + '" stroke="var(--border)" stroke-dasharray="2 3"/><text x="' + (x0 - 5) + '" y="' + (Y(i) + 4) + '" text-anchor="end" fill="var(--muted)">' + f(i, 0) + '</text>';
      var yEnd = st.c + xm * Math.tan(st.phi * Math.PI / 180);
      s += '<line x1="' + X(0) + '" y1="' + Y(st.c) + '" x2="' + X(xm) + '" y2="' + Y(yEnd) + '" stroke="#2f6fdb" stroke-width="2.5"/>';
      s += '<line x1="' + X(st.sg) + '" y1="' + Y(0) + '" x2="' + X(st.sg) + '" y2="' + Y(tau) + '" stroke="#e8872b" stroke-dasharray="4 3"/><line x1="' + X(0) + '" y1="' + Y(tau) + '" x2="' + X(st.sg) + '" y2="' + Y(tau) + '" stroke="#e8872b" stroke-dasharray="4 3"/>';
      s += '<circle cx="' + X(st.sg) + '" cy="' + Y(tau) + '" r="5" fill="#e8872b"/>';
      s += '<text x="' + (X(st.sg) + 8) + '" y="' + (Y(tau) - 8) + '" fill="var(--text)">τf = ' + f(tau, 1) + '</text>';
      s += '<text x="' + (x0 + 6) + '" y="' + (y0 + 14) + '" fill="#2f6fdb">c = ' + f(st.c, 1) + ' kPa, φ = ' + f(st.phi, 1) + '°</text>';
      s += '<text x="' + (x0 + pw) + '" y="' + (H - 2) + '" text-anchor="end" fill="var(--muted)">σ (kPa) ngang · τf (kPa) đứng</text></svg>';
      ui.stage.innerHTML = s;
    }
    calc();
    el.__debug = function () { return st; };
  });
})();
