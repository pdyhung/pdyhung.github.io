/* ch14_phan_luc_coc.js - Phan luc dau coc cua dai cung: P_i = (N+W)/n +- My.x/sum x2 +- Mx.y/sum y2; coc dung tam / lech tam */
(function () {
  'use strict';
  var f = function (x, d) { return (+x).toFixed(d == null ? 1 : d).replace('.', ','); };
  function layout(k, s) {
    var r3 = Math.sqrt(3);
    if (k === '2') return [[-s / 2, 0], [s / 2, 0]];
    if (k === '3') return [[-s / 2, -s * r3 / 6], [s / 2, -s * r3 / 6], [0, s * r3 / 3]];
    if (k === '4') return [[-s / 2, -s / 2], [s / 2, -s / 2], [-s / 2, s / 2], [s / 2, s / 2]];
    if (k === '6') { var a = []; for (var i = -1; i <= 1; i++) { a.push([-s / 2, i * s]); a.push([s / 2, i * s]); } return a; }
    var b = []; for (var j = -1; j <= 1; j++) for (var m = -1; m <= 1; m++) b.push([m * s, j * s]); return b;
  }
  GeoWidget.register('ch14_phan_luc_coc', function (ui, el) {
    var st = { lay: '4', s: 0.75, D: 0.25, c: 0.25, h: 0.8, N: 700, ex: 0, ey: 0, Mx: 0, My: 0, Qa: 420, wind: false };
    var g1 = ui.group('Bố trí cọc');
    ui.select({ label: 'Số cọc', value: st.lay, options: [['2', '2 cọc'], ['3', '3 cọc (tam giác)'], ['4', '4 cọc'], ['6', '6 cọc (2 × 3)'], ['9', '9 cọc (3 × 3)']], onChange: function (v) { st.lay = v; calc(); } });
    ui.number({ label: 'Khoảng cách tim cọc s (m)', value: st.s, min: 0.4, max: 3, step: 0.05, onChange: function (v) { st.s = v; calc(); } }, g1);
    ui.number({ label: 'Cạnh/đường kính cọc D (m)', value: st.D, min: 0.2, max: 0.6, step: 0.05, onChange: function (v) { st.D = v; calc(); } }, g1);
    ui.number({ label: 'Mép cọc đến mép đài c (m)', value: st.c, min: 0.1, max: 0.6, step: 0.05, onChange: function (v) { st.c = v; calc(); } }, g1);
    ui.number({ label: 'Chiều dày đài h (m)', value: st.h, min: 0.4, max: 2, step: 0.05, onChange: function (v) { st.h = v; calc(); } }, g1);
    var g2 = ui.group('Tải tại chân cột (ULS)');
    ui.number({ label: 'Lực dọc N (kN)', value: st.N, min: 0, max: 20000, step: 10, onChange: function (v) { st.N = v; calc(); } }, g2);
    ui.number({ label: 'Cột lệch tâm nhóm cọc theo x: ex (m)', value: st.ex, min: -3, max: 3, step: 0.05, onChange: function (v) { st.ex = v; calc(); } }, g2);
    ui.number({ label: 'Cột lệch tâm nhóm cọc theo y: ey (m)', value: st.ey, min: -3, max: 3, step: 0.05, onChange: function (v) { st.ey = v; calc(); } }, g2);
    ui.number({ label: 'Moment thêm Mx (kN·m)', value: st.Mx, min: -5000, max: 5000, step: 10, onChange: function (v) { st.Mx = v; calc(); } }, g2);
    ui.number({ label: 'Moment thêm My (kN·m)', value: st.My, min: -5000, max: 5000, step: 10, onChange: function (v) { st.My = v; calc(); } }, g2);
    ui.number({ label: 'SCT thiết kế một cọc Qa (kN)', value: st.Qa, min: 50, max: 5000, step: 10, onChange: function (v) { st.Qa = v; calc(); } }, g2);
    ui.checkbox('Tổ hợp có gió (Qa × 1,2)', st.wind, function (v) { st.wind = v; calc(); }, g2);
    var out = ui.readout([['n', 'Số cọc n, Σx², Σy²'], ['dim', 'Kích thước đài (m)'], ['W', 'Trọng lượng đài W = 1,1·25·A·h (kN)'], ['M', 'Moment quy về tâm nhóm cọc Mx, My (kN·m)'], ['max', 'P lớn nhất (kN)'], ['min', 'P nhỏ nhất (kN)'], ['chk', 'Kiểm tra P_max ≤ Qa'], ['geo', 'Kiểm tra bố trí (s ≥ 3D, c ≥ 0,7D)']]);
    function calc() {
      var pts = layout(st.lay, st.s), n = pts.length, i, sx = 0, sy = 0, xmin = 1e9, xmax = -1e9, ymin = 1e9, ymax = -1e9;
      for (i = 0; i < n; i++) { sx += pts[i][0] * pts[i][0]; sy += pts[i][1] * pts[i][1]; xmin = Math.min(xmin, pts[i][0]); xmax = Math.max(xmax, pts[i][0]); ymin = Math.min(ymin, pts[i][1]); ymax = Math.max(ymax, pts[i][1]); }
      var Lx = xmax - xmin + st.D + 2 * st.c, Ly = ymax - ymin + st.D + 2 * st.c, W = 1.1 * 25 * Lx * Ly * st.h;
      var My = st.My + st.N * st.ex, Mx = st.Mx + st.N * st.ey, P = [], mx = -1e9, mn = 1e9, warn = '';
      for (i = 0; i < n; i++) {
        var p = (st.N + W) / n;
        if (sx > 1e-9) p += My * pts[i][0] / sx; else if (Math.abs(My) > 1e-9) warn = 'Nhóm cọc không chịu được moment My (chỉ 1 hàng cọc theo x).';
        if (sy > 1e-9) p += Mx * pts[i][1] / sy; else if (Math.abs(Mx) > 1e-9) warn = 'Nhóm cọc không chịu được moment Mx (chỉ 1 hàng cọc theo y): cần dầm móng.';
        P.push(p); mx = Math.max(mx, p); mn = Math.min(mn, p);
      }
      var Q = st.Qa * (st.wind ? 1.2 : 1), dmin = 1e9, j;
      for (i = 0; i < n; i++) for (j = i + 1; j < n; j++) dmin = Math.min(dmin, Math.hypot(pts[i][0] - pts[j][0], pts[i][1] - pts[j][1]));
      if (n === 1) dmin = 1e9;
      out('n', n + ';  Σx² = ' + f(sx, 3) + ';  Σy² = ' + f(sy, 3) + ' m²');
      out('dim', f(Lx, 2) + ' × ' + f(Ly, 2));
      out('W', f(W, 1));
      out('M', f(Mx, 1) + ';  ' + f(My, 1));
      out('max', f(mx, 1) + ' kN (' + f(mx / Q * 100, 0) + '% Qa)');
      out('min', f(mn, 1) + (mn < 0 ? ' kN: cọc chịu NHỔ' : ' kN'));
      out('chk', (mx <= Q ? 'ĐẠT' : 'KHÔNG ĐẠT: tăng cọc hoặc dùng dầm móng khử moment') + (warn ? ' — ' + warn : ''));
      out('geo', 'khoảng cách nhỏ nhất ' + f(dmin > 1e8 ? 0 : dmin, 2) + ' m (3D = ' + f(3 * st.D, 2) + ')' + (dmin < 3 * st.D - 1e-9 ? ' ✘ chưa đủ 3D' : ' ✔') + '; c = ' + f(st.c, 2) + (st.c < 0.7 * st.D - 1e-9 ? ' ✘' : ' ✔'));
      draw(pts, P, Lx, Ly, Q, xmin, xmax, ymin, ymax);
      st.res = { n: n, W: W, P: P, max: mx, min: mn, Mx: Mx, My: My, Lx: Lx, Ly: Ly, sx: sx, sy: sy };
    }
    function draw(pts, P, Lx, Ly, Q, xmin, xmax, ymin, ymax) {
      var Wd = 460, H = 360, sc = Math.min(300 / Lx, 230 / Ly), cx = 230, cy = 175, i, s;
      var cxm = (xmin + xmax) / 2, cym = (ymin + ymax) / 2;
      var X = function (x) { return cx + (x - cxm) * sc; }, Y = function (y) { return cy - (y - cym) * sc; };
      s = '<svg viewBox="0 0 ' + Wd + ' ' + H + '" style="width:100%;height:auto;max-height:380px;font:12px sans-serif" role="img" aria-label="Mặt bằng đài cọc và phản lực đầu cọc">';
      s += '<rect x="' + (cx - Lx * sc / 2) + '" y="' + (cy - Ly * sc / 2) + '" width="' + (Lx * sc) + '" height="' + (Ly * sc) + '" fill="var(--surface)" stroke="var(--text)" stroke-width="2"/>';
      for (i = 0; i < pts.length; i++) {
        var r = P[i] / Q, col = P[i] < 0 ? '#7b3fb5' : r <= 0.8 ? '#2e9b57' : r <= 1 ? '#e8872b' : '#c0392b';
        s += '<circle cx="' + X(pts[i][0]) + '" cy="' + Y(pts[i][1]) + '" r="' + Math.max(8, st.D * sc / 2) + '" fill="' + col + '" opacity="0.85"/>';
        s += '<text x="' + X(pts[i][0]) + '" y="' + (Y(pts[i][1]) + 4) + '" text-anchor="middle" fill="#fff" font-weight="bold">' + f(P[i], 0) + '</text>';
      }
      var colx = X(st.ex), coly = Y(st.ey), cw = Math.max(10, 0.3 * sc);
      s += '<rect x="' + (colx - cw / 2) + '" y="' + (coly - cw / 2) + '" width="' + cw + '" height="' + cw + '" fill="none" stroke="#2f6fdb" stroke-width="2.5"/>';
      s += '<line x1="' + cx + '" y1="' + (cy - Ly * sc / 2 - 8) + '" x2="' + cx + '" y2="' + (cy + Ly * sc / 2 + 8) + '" stroke="var(--muted)" stroke-dasharray="4 3"/>';
      s += '<text x="' + colx + '" y="' + (coly - cw / 2 - 5) + '" text-anchor="middle" fill="#2f6fdb">cột</text>';
      s += '<text x="10" y="' + (H - 8) + '" fill="var(--muted)">Số trong vòng tròn: phản lực P_i (kN); xanh ≤ 80% Qa, cam ≤ Qa, đỏ &gt; Qa, tím = nhổ</text></svg>';
      ui.stage.innerHTML = s;
    }
    calc();
    el.__debug = function () { return st; };
  });
})();
