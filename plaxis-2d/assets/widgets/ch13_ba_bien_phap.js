/* ch13_ba_bien_phap.js — Ba biện pháp (bottom-up, semi-top-down, top-down) trên CÙNG hố Đồ án 2: chuyển vị tường theo độ sâu (PK.wall, tường trái chịu q) */
(function () {
  'use strict';
  GeoWidget.register('ch13_ba_bien_phap', function (ui, el) {
    var D = window.DA2W, st = { q: 20, lo: 20, Ls: 5 }, u = {}, g = ui.group('Tải và độ cứng hệ chống');
    [['q', 'Tải mặt phía đất q (kN/m²)', 0, 60, 1], ['lo', 'Tỉ lệ lỗ mở của sàn (%)', 0, 60, 1], ['Ls', 'Bước thanh chống thép Ls (m)', 2, 12, 0.5]].forEach(function (a) {
      ui.number({ label: a[1], value: st[a[0]], min: a[2], max: a[3], step: a[4], onChange: function (v) { st[a[0]] = v; draw(); } }, g);
    });
    var out = ui.readout([['bu', 'Bottom-up: w lớn nhất · M lớn nhất'], ['std', 'Semi-top-down: w · M'], ['td', 'Top-down: w · M'], ['n', 'Lực chống lớn nhất (bu / std / td)'], ['k', 'Độ cứng k: thép / sàn'], ['used', 'Giá trị đang dùng']]);
    var K = MK.svg(ui, 600, 440, draw), M = ['bu', 'std', 'td'];
    function draw() {
      var C = K.C(); K.clear();
      u.q = D.num(st.q, 0, 60, 20); u.lo = D.num(st.lo, 0, 60, 20); u.Ls = D.num(st.Ls, 2, 12, 5);
      var p = { lo: u.lo / 100, Ls: u.Ls }, R = {}, wm = 0, x0 = 70, y0 = 50, w = 500, h = 320, s = h / D.L, i;
      M.forEach(function (m) { R[m] = D.run(m, u.q, p); wm = Math.max(wm, D.last(R[m]).wmax * 1000); });
      wm = Math.max(5, Math.ceil(wm * 1.15 / 5) * 5);
      var col = [C.orange, C.red, C.green], X = function (v) { return x0 + w * v / wm; };
      K.line(x0, y0, x0, y0 + h, { 'stroke-width': 2 }); K.line(x0, y0, x0 + w, y0, { 'stroke-width': 2 });
      for (i = 0; i <= 4; i++) { K.line(X(wm * i / 4), y0, X(wm * i / 4), y0 + h, { stroke: C.border }); K.text(X(wm * i / 4), y0 - 10, MK.f(wm * i / 4, 0), { 'text-anchor': 'middle', 'font-size': 18, fill: C.muted }); }
      for (i = 0; i <= 4; i++) K.text(x0 - 8, y0 + i * 5 * s + 6, String(i * 5), { 'text-anchor': 'end', 'font-size': 18, fill: C.muted });
      K.text(x0 + w, y0 - 30, 'chuyển vị ngang w (mm)', { 'text-anchor': 'end', 'font-size': 18, fill: C.muted }); K.text(x0 - 8, y0 + h + 24, 'z (m)', { 'text-anchor': 'end', 'font-size': 18, fill: C.muted });
      K.line(x0, y0 + D.H * s, x0 + w, y0 + D.H * s, { stroke: C.muted, 'stroke-dasharray': '6 5' }); K.text(x0 + 8, y0 + D.H * s - 8, 'đáy hố −8,5 m', { 'font-size': 18, fill: C.muted });
      M.forEach(function (m, j) {
        var f = D.last(R[m]), P = f.z.map(function (z, k) { return [X(f.w[k] * 1000), y0 + z * s]; }); K.poly(P, { open: true, fill: 'none', stroke: col[j], 'stroke-width': 3 });
        K.line(x0 + 20 + j * 180, y0 + h + 44, x0 + 50 + j * 180, y0 + h + 44, { stroke: col[j], 'stroke-width': 4 }); K.text(x0 + 58 + j * 180, y0 + h + 50, ['bottom-up', 'semi-top-down', 'top-down'][j], { 'font-size': 18, fill: col[j] });
        out(m, MK.f(f.wmax * 1000, 1) + ' mm · ' + MK.f(f.Mmax, 0) + ' kNm/m');
      });
      out('n', M.map(function (m) { return MK.f(Math.max.apply(null, D.last(R[m]).N.map(function (n) { return n.N; })), 0); }).join(' / ') + ' kN/m');
      out('k', MK.f(D.kThep(u.Ls), 0) + ' / ' + MK.f(D.kSan(p.lo, D.sanDay, D.EcSan), 0) + ' kN/m/m');
      out('used', 'q = ' + MK.f(u.q, 0) + ' kN/m²; lỗ mở ' + MK.f(u.lo, 0) + ' %; Ls = ' + MK.f(u.Ls, 1) + ' m');
    }
    draw(); el.__debug = function () { return { st: st, used: u }; };
  });
})();
