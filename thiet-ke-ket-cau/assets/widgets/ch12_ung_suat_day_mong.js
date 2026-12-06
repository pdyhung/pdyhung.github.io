/* ch12_ung_suat_day_mong.js - Ap luc day mong don (2 phuong), kiem tra p_tb<=R, p_max<=1,2R, p_min>=0, tam tach day mong, thep mong tai mep cot */
(function () {
  'use strict';
  var f = function (x, d) { return (+x).toFixed(d == null ? 0 : d).replace('.', ','); };
  function asReq(M, b, h0, Rb, Rs) { /* M kN.m, b,h0 mm -> As mm2 (NaN neu am>0,5) */
    var am = M * 1e6 / (Rb * b * h0 * h0); if (am > 0.5) return NaN;
    return Rb * b * h0 * (1 - Math.sqrt(1 - 2 * am)) / Rs;
  }
  GeoWidget.register('ch12_ung_suat_day_mong', function (ui, el) {
    var st = { Lx: 1.5, Ly: 1.5, D: 0.4, h: 1.7, gtb: 20, R: 427.45, N: 700, Mx: 90, My: 0, nu: 1.15, cx: 0.4, cy: 0.4, Rb: 14.5, Rs: 260, a: 50, dia: 14, sp: 150, mu: 0.18 };
    var g1 = ui.group('Kích thước móng và nền đất');
    ui.number({ label: 'Cạnh Lx theo phương x (m)', value: st.Lx, min: 0.6, max: 6, step: 0.1, onChange: function (v) { st.Lx = v; calc(); } }, g1);
    ui.number({ label: 'Cạnh Ly theo phương y (m)', value: st.Ly, min: 0.6, max: 6, step: 0.1, onChange: function (v) { st.Ly = v; calc(); } }, g1);
    ui.number({ label: 'Chiều dày đài D (m)', value: st.D, min: 0.3, max: 1.2, step: 0.05, onChange: function (v) { st.D = v; calc(); } }, g1);
    ui.number({ label: 'Độ sâu đáy móng h (m)', value: st.h, min: 0.8, max: 4, step: 0.1, onChange: function (v) { st.h = v; calc(); } }, g1);
    ui.number({ label: 'Rtc của nền (kPa)', value: st.R, min: 50, max: 1000, step: 5, onChange: function (v) { st.R = v; calc(); } }, g1);
    var g2 = ui.group('Tải tiêu chuẩn tại chân cột');
    ui.slider({ label: 'Lực dọc N (kN)', min: 100, max: 1500, step: 10, value: st.N, decimals: 0, onInput: function (v) { st.N = v; calc(); } });
    ui.slider({ label: 'Mô men Mx quanh trục x (kN·m), làm lệch áp lực theo y', min: -200, max: 200, step: 5, value: st.Mx, decimals: 0, onInput: function (v) { st.Mx = v; calc(); } });
    ui.slider({ label: 'Mô men My quanh trục y (kN·m), làm lệch áp lực theo x', min: -200, max: 200, step: 5, value: st.My, decimals: 0, onInput: function (v) { st.My = v; calc(); } });
    ui.number({ label: 'Hệ số tải trung bình n (đổi sang tính toán để tính thép)', value: st.nu, min: 1, max: 1.5, step: 0.05, onChange: function (v) { st.nu = v; calc(); } }, g2);
    var g3 = ui.group('Cột và thép móng');
    ui.number({ label: 'Cột cx theo x (m)', value: st.cx, min: 0.2, max: 1, step: 0.05, onChange: function (v) { st.cx = v; calc(); } }, g3);
    ui.number({ label: 'Cột cy theo y (m)', value: st.cy, min: 0.2, max: 1, step: 0.05, onChange: function (v) { st.cy = v; calc(); } }, g3);
    ui.number({ label: 'Rb bê tông (MPa), B25 = 14,5', value: st.Rb, min: 8, max: 30, step: 0.5, onChange: function (v) { st.Rb = v; calc(); } }, g3);
    ui.number({ label: 'Rs thép (MPa), CB300-V = 260', value: st.Rs, min: 150, max: 450, step: 10, onChange: function (v) { st.Rs = v; calc(); } }, g3);
    ui.number({ label: 'Khoảng cách a từ đáy đến trọng tâm thép (mm)', value: st.a, min: 30, max: 100, step: 5, onChange: function (v) { st.a = v; calc(); } }, g3);
    ui.number({ label: 'Đường kính thép Φ (mm)', value: st.dia, min: 10, max: 28, step: 2, onChange: function (v) { st.dia = v; calc(); } }, g3);
    ui.number({ label: 'Khoảng cách thép @ (mm)', value: st.sp, min: 100, max: 300, step: 50, onChange: function (v) { st.sp = v; calc(); } }, g3);
    ui.number({ label: 'μmin (%), giảng viên khuyên 0,18', value: st.mu, min: 0.05, max: 0.5, step: 0.01, onChange: function (v) { st.mu = v; calc(); } }, g3);
    var out = ui.readout([['G', 'Trọng lượng móng + đất G (kN)'], ['e', 'Độ lệch tâm ex / ey (m) và giới hạn L/6'], ['ptb', 'p_tb (kPa), điều kiện ≤ Rtc'], ['pmax', 'p_max (kPa), điều kiện ≤ 1,2·Rtc'], ['pmin', 'p_min (kPa), điều kiện ≥ 0'], ['tri', 'Áp lực thực khi đáy tách (tam giác)'], ['Mx', 'M tại mép cột, thép phương x / phương y (kN·m)'], ['As', 'As cần thiết x / y (mm²)'], ['Asp', 'As bố trí và As,min (mm²)'], ['ok', 'Kết luận']]);
    function calc() {
      var A = st.Lx * st.Ly, G = A * st.h * st.gtb, P = st.N + G;
      var Ix = st.Lx * Math.pow(st.Ly, 3) / 12, Iy = st.Ly * Math.pow(st.Lx, 3) / 12;
      var ex = st.My / P, ey = st.Mx / P;
      var q = function (x, y) { return P / A + st.My * x / Iy + st.Mx * y / Ix; };
      var cs = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(function (c) { return q(c[0] * st.Lx / 2, c[1] * st.Ly / 2); });
      var pmax = Math.max.apply(null, cs), pmin = Math.min.apply(null, cs), ptb = P / A;
      var uni = (Math.abs(st.My) < 1e-9) !== (Math.abs(st.Mx) < 1e-9), tri = null;
      if (pmin < 0 && uni) { var e = Math.abs(ey || ex), L = Math.abs(ey) > 0 ? st.Ly : st.Lx, B = Math.abs(ey) > 0 ? st.Lx : st.Ly; if (L / 2 - e > 0) tri = 4 * P / (3 * B * (L - 2 * e)); else tri = Infinity; }
      /* thep: ap luc rong (khong tinh G) o trang thai tinh toan */
      var Pu = st.N * st.nu, Mxu = st.Mx * st.nu, Myu = st.My * st.nu;
      var qn = function (x, y) { return Math.max(0, Pu / A + Myu * x / Iy + Mxu * y / Ix); };
      var mom = function (dirx) {
        var best = 0, s, n = 200, L = dirx ? st.Lx : st.Ly, W = dirx ? st.Ly : st.Lx, c = dirx ? st.cx : st.cy;
        [-1, 1].forEach(function (sg) {
          var t0 = c / 2, t1 = L / 2, m = 0, i, t, dt = (t1 - t0) / n, q0;
          for (i = 0; i < n; i++) { t = t0 + (i + 0.5) * dt; var avg = 0, k, nn = 20; for (k = 0; k < nn; k++) { var w = -W / 2 + (k + 0.5) * W / nn; avg += dirx ? qn(sg * t, w) : qn(w, sg * t); } avg /= nn; m += avg * (t - t0) * dt * W; }
          best = Math.max(best, m);
        });
        return best;
      };
      var Mxd = mom(true), Myd = mom(false), h0 = st.D * 1000 - st.a;
      var Asx = asReq(Mxd, st.Ly * 1000, h0, st.Rb, st.Rs), Asy = asReq(Myd, st.Lx * 1000, h0, st.Rb, st.Rs);
      var a1 = Math.PI * st.dia * st.dia / 4, nx = Math.floor((st.Ly * 1000 - 100) / st.sp) + 1, ny = Math.floor((st.Lx * 1000 - 100) / st.sp) + 1;
      var Apx = nx * a1, Apy = ny * a1, Amin = st.mu / 100 * Math.min(st.Lx, st.Ly) * 1000 * st.D * 1000;
      var Amx = st.mu / 100 * st.Ly * 1000 * st.D * 1000, Amy = st.mu / 100 * st.Lx * 1000 * st.D * 1000;
      var c1 = ptb <= st.R, c2 = pmax <= 1.2 * st.R, c3 = pmin >= 0;
      var cT = function (b) { return b ? 'đạt' : 'KHÔNG đạt'; };
      out('G', f(G, 1) + ' (A = ' + f(A, 2) + ' m², N + G = ' + f(P, 1) + ' kN)');
      out('e', f(ex, 3) + ' / ' + f(ey, 3) + ' m; Lx/6 = ' + f(st.Lx / 6, 3) + ', Ly/6 = ' + f(st.Ly / 6, 3));
      out('ptb', f(ptb, 1) + ' → ' + cT(c1) + ' (' + f(ptb / st.R * 100, 0) + '% Rtc)');
      out('pmax', f(pmax, 1) + ' → ' + cT(c2) + ' (' + f(pmax / (1.2 * st.R) * 100, 0) + '% của 1,2Rtc = ' + f(1.2 * st.R, 1) + ')');
      out('pmin', f(pmin, 1) + ' → ' + (c3 ? 'đạt (đáy móng ép kín)' : 'KHÔNG đạt: đáy móng bị tách, đất không chịu kéo'));
      out('tri', tri == null ? '—' : (isFinite(tri) ? 'p_max = 4P/(3B(L−2e)) = ' + f(tri, 1) + ' kPa' : 'e ≥ L/2: móng lật'));
      out('Mx', f(Mxd, 1) + ' / ' + f(Myd, 1) + ' (áp lực ròng tính toán, n = ' + f(st.nu, 2) + ')');
      out('As', (isNaN(Asx) ? 'αm > 0,5: tăng D' : f(Asx, 0)) + ' / ' + (isNaN(Asy) ? 'αm > 0,5: tăng D' : f(Asy, 0)));
      out('Asp', 'phương x: ' + nx + 'Φ' + st.dia + ' = ' + f(Apx, 0) + '; phương y: ' + ny + 'Φ' + st.dia + ' = ' + f(Apy, 0) + '; As,min x / y = ' + f(Amx, 0) + ' / ' + f(Amy, 0));
      var okS = Apx >= Math.max(Asx || 0, Amx) && Apy >= Math.max(Asy || 0, Amy);
      out('ok', (c1 && c2 && c3 ? 'Áp lực đáy móng đạt. ' : 'Áp lực đáy móng chưa đạt: tăng kích thước móng. ') + (okS ? 'Thép đủ.' : 'Thép chưa đủ hoặc thiếu As,min.'));
      st.res = { G: G, P: P, ptb: ptb, pmax: pmax, pmin: pmin, cs: cs, ex: ex, ey: ey, Mxd: Mxd, Myd: Myd, Asx: Asx, Asy: Asy, Apx: Apx, Apy: Apy, c1: c1, c2: c2, c3: c3 };
      draw(cs, q, pmax, pmin, tri);
    }
    function color(v) { var t = Math.max(0, Math.min(1, v / (1.2 * st.R))); var r = Math.round(60 + 195 * t), g = Math.round(170 - 110 * t); return v < 0 ? '#d33' : 'rgb(' + r + ',' + g + ',90)'; }
    function draw(cs, q, pmax, pmin, tri) {
      var s = '<svg viewBox="0 0 640 230" style="width:100%;height:auto;max-height:330px;font:11px sans-serif" role="img" aria-label="Áp lực đáy móng">';
      var sc = 110 / Math.max(st.Lx, st.Ly), pw = st.Lx * sc, ph = st.Ly * sc, ox = 20, oy = 60;
      s += '<text x="' + ox + '" y="16" fill="var(--text)" font-weight="bold">Mặt bằng (nhìn từ trên)</text>';
      var bx = ox + 10, by = oy;
      s += '<rect x="' + bx + '" y="' + by + '" width="' + pw + '" height="' + ph + '" fill="var(--surface)" stroke="var(--text)" stroke-width="1.5"/>';
      s += '<rect x="' + (bx + pw / 2 - st.cx * sc / 2) + '" y="' + (by + ph / 2 - st.cy * sc / 2) + '" width="' + (st.cx * sc) + '" height="' + (st.cy * sc) + '" fill="var(--muted)" opacity="0.55"/>';
      var pos = [[0, 1], [1, 1], [1, 0], [0, 0]];
      cs.forEach(function (v, i) { var cx = bx + pos[i][0] * pw, cy = by + pos[i][1] * ph; s += '<circle cx="' + cx + '" cy="' + cy + '" r="6" fill="' + color(v) + '" stroke="var(--text)"/>'; s += '<text x="' + (cx + (pos[i][0] ? 9 : -9)) + '" y="' + (cy + (pos[i][1] ? 14 : -7)) + '" text-anchor="' + (pos[i][0] ? 'start' : 'end') + '" fill="var(--text)">' + f(v, 0) + '</text>'; });
      s += '<text x="' + (bx + pw + 4) + '" y="' + (by + ph + 28) + '" fill="var(--muted)">x →, y ↑ (kPa tại 4 góc)</text>';
      /* mat cat theo y va x */
      function sec(x0, title, L, M, I, P) {
        var w = 170, hmax = 85, top = 62, u = hmax / Math.max(pmax, st.R * 1.2, 1), g = '';
        g += '<text x="' + x0 + '" y="16" fill="var(--text)" font-weight="bold">' + title + '</text>';
        g += '<rect x="' + x0 + '" y="' + top + '" width="' + w + '" height="10" fill="var(--surface)" stroke="var(--text)"/>';
        var pts = [], n = 20, i, v, uni = tri != null, e = Math.abs(M / P);
        for (i = 0; i <= n; i++) { var t = -L / 2 + L * i / n; v = P / (st.Lx * st.Ly) + M * t / I; pts.push([x0 + w * i / n, v]); }
        var line = '', lim = '';
        var mn = Math.min(pts[0][1], pts[n][1]);
        if (mn < 0 && uni && Math.abs(M) > 0 && L / 2 - e > 0) { var qm = 4 * P / (3 * (st.Lx * st.Ly / L) * (L - 2 * e)), c = L / 2 - e, wd = 3 * c, sgn = M > 0 ? 1 : -1, xe = x0 + w / 2 + sgn * (w / L) * L / 2, xs = xe - sgn * (w / L) * wd; line = xe + ',' + (top + 10) + ' ' + xe + ',' + (top + 10 + qm * u) + ' ' + xs + ',' + (top + 10); g += '<polygon points="' + line + '" fill="#d33" opacity="0.35" stroke="#d33"/>'; }
        else { line = pts[0][0] + ',' + (top + 10) + ' '; pts.forEach(function (p) { line += p[0] + ',' + (top + 10 + Math.max(0, p[1]) * u) + ' '; }); line += pts[n][0] + ',' + (top + 10); g += '<polygon points="' + line + '" fill="#2f6fdb" opacity="0.30" stroke="#2f6fdb"/>'; }
        g += '<line x1="' + x0 + '" x2="' + (x0 + w) + '" y1="' + (top + 10 + st.R * 1.2 * u) + '" y2="' + (top + 10 + st.R * 1.2 * u) + '" stroke="#c0392b" stroke-dasharray="5 3"/><text x="' + (x0 + w) + '" y="' + (top + 8 + st.R * 1.2 * u) + '" text-anchor="end" fill="#c0392b">1,2Rtc</text>';
        g += '<text x="' + x0 + '" y="' + (top - 8) + '" fill="var(--muted)">trái: ' + f(pts[0][1], 0) + '</text><text x="' + (x0 + w) + '" y="' + (top - 8) + '" text-anchor="end" fill="var(--muted)">phải: ' + f(pts[n][1], 0) + '</text>';
        return g;
      }
      var P = st.res ? st.res.P : st.N, Iy = st.Ly * Math.pow(st.Lx, 3) / 12, Ix = st.Lx * Math.pow(st.Ly, 3) / 12;
      s += sec(210, 'Áp lực dọc theo y (do Mx)', st.Ly, st.Mx, Ix, P);
      s += sec(430, 'Áp lực dọc theo x (do My)', st.Lx, st.My, Iy, P);
      s += '</svg>';
      ui.stage.innerHTML = s;
    }
    calc();
    el.__debug = function () { return st; };
  });
})();
