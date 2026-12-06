/* ch15_anh_huong_m.js - Anh huong cua he so ti le m den chuyen vi dau coc (bang k cua TCVN 10304:2014) */
(function () {
  'use strict';
  var f = function (x, d) { return (+x).toFixed(d == null ? 0 : d).replace('.', ','); };
  function pileSolve(o) {
    var btt = o.btt || 0.9 * (o.D + 1), I = Math.PI * Math.pow(o.D, 4) / 64, EI = o.Eb * 1000 * I, n = o.n || 100, h = o.L / n, N = n + 5, i, c, q, k, p, r = 0;
    var idx = function (j) { return j + 2; };
    var A = [];
    for (i = 0; i < N; i++) A.push(new Float64Array(N + 1));
    for (i = 0; i <= n; i++) {
      var z = i * h, kk = o.m * z * btt, cc = EI / Math.pow(h, 4);
      A[r][idx(i - 2)] += cc; A[r][idx(i - 1)] += -4 * cc; A[r][idx(i)] += 6 * cc + kk; A[r][idx(i + 1)] += -4 * cc; A[r][idx(i + 2)] += cc; r++;
    }
    A[r][idx(-1)] = EI / (h * h); A[r][idx(0)] = -2 * EI / (h * h); A[r][idx(1)] = EI / (h * h); A[r][N] = 1 * o.M; r++;
    A[r][idx(-2)] = -EI / (2 * h * h * h); A[r][idx(-1)] = EI / (h * h * h); A[r][idx(1)] = -EI / (h * h * h); A[r][idx(2)] = EI / (2 * h * h * h); A[r][N] = 1 * o.H; r++;
    A[r][idx(n - 1)] = 1; A[r][idx(n)] = -2; A[r][idx(n + 1)] = 1; r++;
    A[r][idx(n - 2)] = -0.5; A[r][idx(n - 1)] = 1; A[r][idx(n + 1)] = -1; A[r][idx(n + 2)] = 0.5; r++;
    for (c = 0; c < N; c++) {
      p = c;
      for (q = c + 1; q < N; q++) if (Math.abs(A[q][c]) > Math.abs(A[p][c])) p = q;
      var t = A[c]; A[c] = A[p]; A[p] = t;
      for (q = c + 1; q < N; q++) { var f = A[q][c] / A[c][c]; if (f) for (k = c; k <= N; k++) A[q][k] -= f * A[c][k]; }
    }
    var y = new Float64Array(N);
    for (c = N - 1; c >= 0; c--) { var s = A[c][N]; for (k = c + 1; k < N; k++) s -= A[c][k] * y[k]; y[c] = s / A[c][c]; }
    var Y = [], Mz = [], Z = [], P = [], Mmax = 0, zM = 0, Pmax = 0;
    for (i = 0; i <= n; i++) {
      var zz = i * h, mm = -EI * (y[idx(i - 1)] - 2 * y[idx(i)] + y[idx(i + 1)]) / (h * h), pp = o.m * zz * y[idx(i)];
      Y.push(y[idx(i)]); Mz.push(mm); Z.push(zz); P.push(pp);
      if (Math.abs(mm) > Math.abs(Mmax)) { Mmax = mm; zM = zz; }
      if (Math.abs(pp) > Math.abs(Pmax)) Pmax = pp;
    }
    var alpha = Math.pow(o.m * btt / EI, 0.2);
    return { btt: btt, EI: EI, alpha: alpha, aL: alpha * o.L, y0: y[idx(0)], phi0: -(y[idx(1)] - y[idx(-1)]) / (2 * h), Mmax: Mmax, zM: zM, Pmax: Pmax, Y: Y, Mz: Mz, Z: Z, P: P };
  }
  var SOIL = [['0', 'Sét, sét pha chảy (0,75 ≤ IL ≤ 1): 4 000 – 7 000', 4000, 7000], ['1', 'Cát bụi, cát pha dẻo, sét pha dẻo mềm: 7 000 – 12 000', 7000, 12000], ['2', 'Cát hạt nhỏ/vừa, sét dẻo cứng, nửa cứng: 12 000 – 18 000', 12000, 18000], ['3', 'Cát to, sét/sét pha cứng (IL < 0): 18 000 – 30 000', 18000, 30000], ['4', 'Cát sạn, đất hạt lớn lẫn cát: 50 000 – 100 000', 50000, 100000]];
  GeoWidget.register('ch15_anh_huong_m', function (ui, el) {
    var st = { D: 1, L: 20, H: 57, M: 0, Eb: 30890, m: 7000, soil: '1', lim: 15 };
    var g1 = ui.group('Cọc và tải');
    ui.number({ label: 'D (m)', value: st.D, min: 0.3, max: 2, step: 0.05, onChange: function (v) { st.D = v; calc(); } }, g1);
    ui.number({ label: 'L (m)', value: st.L, min: 5, max: 60, step: 1, onChange: function (v) { st.L = v; calc(); } }, g1);
    ui.number({ label: 'H0 (kN)', value: st.H, min: 0, max: 800, step: 1, onChange: function (v) { st.H = v; calc(); } }, g1);
    var sm = ui.slider({ label: 'Hệ số m (kN/m⁴)', min: 1000, max: 100000, step: 500, value: st.m, decimals: 0, onInput: function (v) { st.m = v; calc(); } });
    ui.select({ label: 'Loại đất bao quanh cọc (bảng k, TCVN 10304:2014)', value: st.soil, options: SOIL.map(function (x) { return [x[0], x[1]]; }), onChange: function (v) { st.soil = v; var s = SOIL[+v]; st.m = Math.round((s[2] + s[3]) / 2 / 500) * 500; sm.set(st.m); calc(); } });
    var out = ui.readout([['m', 'm đang chọn (kN/m⁴) và (T/m⁴)'], ['a', 'α·L'], ['y', 'Y0 với m đang chọn (mm)'], ['lo', 'Y0 với m cận dưới của loại đất (mm)'], ['hi', 'Y0 với m cận trên của loại đất (mm)'], ['x', 'Tỉ số Y0(m/10) / Y0(m) (mất bao nhiêu nếu m thật chỉ bằng 1/10)']]);
    var Y = function (m, L) { return pileSolve({ D: st.D, L: L || st.L, m: m, Eb: st.Eb, H: st.H, M: st.M, n: 60 }).y0 * 1000; };
    function calc() {
      var r = pileSolve({ D: st.D, L: st.L, m: st.m, Eb: st.Eb, H: st.H, M: st.M, n: 60 }), s = SOIL[+st.soil], y = r.y0 * 1000, y10 = Y(st.m / 10);
      out('m', f(st.m, 0) + ' kN/m⁴ ≈ ' + f(st.m / 9.80665, 0) + ' T/m⁴');
      out('a', f(r.aL, 2));
      out('y', f(y, 2) + (y <= st.lim ? ' (đạt ≤ ' + st.lim + ' mm)' : ' (vượt ' + st.lim + ' mm)'));
      out('lo', f(Y(s[2]), 2));
      out('hi', f(Y(s[3]), 2));
      out('x', f(y10 / y, 2) + ' lần (Y0 = ' + f(y10, 2) + ' mm)');
      draw(y, s);
      st.res = { y: y, y10: y10, aL: r.aL };
    }
    function draw(yCur, s) {
      var W = 560, H = 320, x0 = 60, y0 = 20, pw = 470, ph = 250, lmin = Math.log(1000), lmax = Math.log(100000), i, k, ymax = 1, pts = [], m;
      for (k = 0; k <= 30; k++) { m = Math.exp(lmin + (lmax - lmin) * k / 30); var yy = Y(m); pts.push([m, yy]); ymax = Math.max(ymax, yy); }
      ymax = Math.max(st.lim * 1.3, Math.min(ymax, st.lim * 6));
      var X = function (mm) { return x0 + (Math.log(mm) - lmin) / (lmax - lmin) * pw; }, YY = function (v) { return y0 + ph - Math.min(v, ymax) / ymax * ph; };
      var t = '<svg viewBox="0 0 ' + W + ' ' + H + '" style="width:100%;height:auto;max-height:360px;font:11px sans-serif" role="img" aria-label="Chuyển vị đầu cọc theo hệ số m">';
      t += '<rect x="' + x0 + '" y="' + y0 + '" width="' + pw + '" height="' + ph + '" fill="var(--surface)" stroke="var(--border)"/>';
      t += '<rect x="' + X(s[2]) + '" y="' + y0 + '" width="' + (X(s[3]) - X(s[2])) + '" height="' + ph + '" fill="#2e9e5b" fill-opacity="0.18"/>';
      [1000, 3000, 10000, 30000, 100000].forEach(function (v) { t += '<line x1="' + X(v) + '" x2="' + X(v) + '" y1="' + y0 + '" y2="' + (y0 + ph) + '" stroke="var(--border)" stroke-dasharray="2 3"/><text x="' + X(v) + '" y="' + (y0 + ph + 14) + '" text-anchor="middle" fill="var(--muted)">' + v + '</text>'; });
      for (i = 0; i <= ymax; i += (ymax > 40 ? 20 : 5)) t += '<text x="' + (x0 - 6) + '" y="' + (YY(i) + 4) + '" text-anchor="end" fill="var(--muted)">' + i + '</text>';
      t += '<line x1="' + x0 + '" x2="' + (x0 + pw) + '" y1="' + YY(st.lim) + '" y2="' + YY(st.lim) + '" stroke="#c0392b" stroke-dasharray="5 3"/><text x="' + (x0 + pw - 4) + '" y="' + (YY(st.lim) - 4) + '" text-anchor="end" fill="#c0392b">giới hạn ' + st.lim + ' mm</text>';
      t += '<polyline fill="none" stroke="#2f6fdb" stroke-width="2.5" points="' + pts.map(function (p) { return X(p[0]) + ',' + YY(p[1]); }).join(' ') + '"/>';
      t += '<circle cx="' + X(st.m) + '" cy="' + YY(yCur) + '" r="6" fill="#e8872b"/>';
      t += '<text x="' + (x0 + pw / 2) + '" y="' + (H - 4) + '" text-anchor="middle" fill="var(--muted)">m (kN/m⁴, thang logarit); vùng xanh = khoảng giá trị của loại đất đã chọn</text>';
      t += '<text x="4" y="12" fill="var(--muted)">Y0 (mm)</text></svg>';
      ui.stage.innerHTML = t;
    }
    calc();
    el.__debug = function () { return st; };
  });
})();
