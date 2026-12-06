/* ch15_coc_ngang.js - Coc chiu tai ngang: dam tren nen Winkler, he so nen k = m.z (phuong phap he so nen m, TCVN 10304 phu luc A) */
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
  GeoWidget.register('ch15_coc_ngang', function (ui, el) {
    var st = { D: 1, L: 20, m: 7000, Eb: 30890, H: 57, M: 0, lim: 15 };
    var g1 = ui.group('Cọc và đất');
    ui.number({ label: 'Đường kính D (m)', value: st.D, min: 0.3, max: 2, step: 0.05, onChange: function (v) { st.D = v; calc(); } }, g1);
    ui.number({ label: 'Chiều dài cọc L (m)', value: st.L, min: 5, max: 60, step: 1, onChange: function (v) { st.L = v; calc(); } }, g1);
    ui.number({ label: 'Hệ số tỉ lệ m (kN/m⁴)', value: st.m, min: 500, max: 100000, step: 500, onChange: function (v) { st.m = v; calc(); } }, g1);
    ui.select({ label: 'Mô đun đàn hồi bê tông Eb', value: '30890', options: [['30890', 'M300 của bảng tính (30 890 MPa)'], ['30000', 'B25 (30 000 MPa)'], ['32500', 'B30 (32 500 MPa)'], ['34500', 'B35 (34 500 MPa)']], onChange: function (v) { st.Eb = +v; calc(); } });
    var sH = ui.slider({ label: 'Lực ngang đầu cọc H0 (kN)', min: 0, max: 600, step: 1, value: st.H, decimals: 0, onInput: function (v) { st.H = v; calc(); } });
    var sM = ui.slider({ label: 'Moment đầu cọc M0 (kN·m)', min: 0, max: 600, step: 1, value: st.M, decimals: 0, onInput: function (v) { st.M = v; calc(); } });
    var g2 = ui.group('Giới hạn');
    ui.number({ label: 'Chuyển vị ngang cho phép (mm)', value: st.lim, min: 5, max: 30, step: 1, onChange: function (v) { st.lim = v; calc(); } }, g2);
    var out = ui.readout([['b', 'Bề rộng quy ước b_tt = 0,9(D + 1) (m)'], ['ei', 'EI (kN·m²)'], ['al', 'α = (m·b_tt/EI)^(1/5) (1/m)'], ['aL', 'Chiều dài tính đổi α·L'], ['dl', 'δHH (m/kN) · δHM (1/kN) · δMM (1/(kN·m))'], ['y0', 'Chuyển vị đầu cọc Y0 (mm)'], ['ph', 'Góc xoay đầu cọc (rad)'], ['mm', 'Moment lớn nhất trong cọc (kN·m)'], ['pm', 'Áp lực lớn nhất lên đất m·z·y (kPa)'], ['ok', 'Nhận xét']]);
    function calc() {
      var r = pileSolve({ D: st.D, L: st.L, m: st.m, Eb: st.Eb, H: st.H, M: st.M }), a = pileSolve({ D: st.D, L: st.L, m: st.m, Eb: st.Eb, H: 1, M: 0 }), b = pileSolve({ D: st.D, L: st.L, m: st.m, Eb: st.Eb, H: 0, M: 1 });
      var y0 = r.y0 * 1000;
      out('b', f(r.btt, 2));
      out('ei', f(r.EI, 0));
      out('al', f(r.alpha, 4));
      out('aL', f(r.aL, 2) + (r.aL >= 4 ? ' ≥ 4: cọc dài, chiều dài không ảnh hưởng' : ' < 4: cọc ngắn, L ảnh hưởng đến chuyển vị'));
      out('dl', f(a.y0 * 1e6, 3) + '·10⁻⁶ · ' + f(b.y0 * 1e6, 3) + '·10⁻⁶ · ' + f(b.phi0 * 1e6, 3) + '·10⁻⁶');
      out('y0', f(y0, 2) + ' (= H0·δHH + M0·δHM)');
      out('ph', f(r.phi0, 5));
      out('mm', f(Math.abs(r.Mmax), 1) + ' tại z = ' + f(r.zM, 1) + ' m');
      out('pm', f(r.Pmax, 1));
      out('ok', Math.abs(y0) <= st.lim ? 'Đạt: Y0 = ' + f(Math.abs(y0), 2) + ' mm ≤ ' + f(st.lim, 0) + ' mm (hệ số sử dụng ' + f(Math.abs(y0) / st.lim, 2) + ')' : 'Không đạt: chuyển vị vượt giới hạn, tăng D, đổi loại cọc hoặc giảm lực ngang');
      draw(r);
      st.res = { alpha: r.alpha, aL: r.aL, y0mm: y0, Mmax: r.Mmax, zM: r.zM, dHH: a.y0, dHM: b.y0 };
    }
    function draw(r) {
      var W = 620, H = 340, top = 40, ph = 270, i, s, n = r.Z.length, zL = st.L;
      var series = [{ t: 'Chuyển vị y (mm)', v: r.Y.map(function (y) { return y * 1000; }), c: '#2f6fdb', x: 10 }, { t: 'Moment M (kN·m)', v: r.Mz, c: '#e8872b', x: 220 }, { t: 'Áp lực đất p (kPa)', v: r.P, c: '#2e9e5b', x: 430 }];
      s = '<svg viewBox="0 0 ' + W + ' ' + H + '" style="width:100%;height:auto;max-height:380px;font:11px sans-serif" role="img" aria-label="Chuyển vị, moment và áp lực đất dọc thân cọc">';
      series.forEach(function (sr) {
        var pw = 180, mx = 1e-9, k, cx;
        for (k = 0; k < n; k++) mx = Math.max(mx, Math.abs(sr.v[k]));
        cx = sr.x + pw / 2;
        s += '<rect x="' + sr.x + '" y="' + top + '" width="' + pw + '" height="' + ph + '" fill="var(--surface)" stroke="var(--border)"/><line x1="' + cx + '" x2="' + cx + '" y1="' + top + '" y2="' + (top + ph) + '" stroke="var(--muted)" stroke-dasharray="3 3"/>';
        s += '<text x="' + sr.x + '" y="' + (top - 22) + '" fill="' + sr.c + '" font-weight="600">' + sr.t + '</text><text x="' + sr.x + '" y="' + (top - 8) + '" fill="var(--muted)">cực đại: ' + f(mx, mx < 10 ? 2 : 1) + '</text>';
        var pts = '';
        for (k = 0; k < n; k++) pts += (cx + sr.v[k] / mx * (pw / 2 - 8)) + ',' + (top + r.Z[k] / zL * ph) + ' ';
        s += '<polyline points="' + pts + '" fill="none" stroke="' + sr.c + '" stroke-width="2.5"/>';
        for (i = 0; i <= zL; i += (zL > 30 ? 10 : 5)) s += '<text x="' + (sr.x + 3) + '" y="' + (top + i / zL * ph + 4) + '" fill="var(--muted)">' + i + '</text>';
      });
      s += '<text x="10" y="' + (H - 4) + '" fill="var(--muted)">Trục đứng: độ sâu z dưới đáy đài (m); đầu cọc ở trên cùng</text></svg>';
      ui.stage.innerHTML = s;
    }
    calc();
    el.__debug = function () { return st; };
  });
})();
