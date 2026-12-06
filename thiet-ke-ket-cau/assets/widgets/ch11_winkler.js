/* ch11_winkler.js — Dầm móng trên nền Winkler (lò xo diện tích Ks): độ lún, áp lực nền, mô men; so với móng cứng; quét Ks để thấy nội lực hội tụ */
(function () {
  'use strict';
  var f = function (x, d) { return (+x).toFixed(d == null ? 0 : d).replace('.', ','); };
  /* Phần tử dầm Euler–Bernoulli + nền Winkler (ma trận nhất quán). w dương hướng xuống. Đơn vị kN, m. */
  function solve(p) {
    var ne = 80, nn = ne + 1, l = p.L / ne, n = 2 * nn, i, j, k, K = [], F = [], EI = p.E * 1e3 * p.b * Math.pow(p.h, 3) / 12, kb = p.Ks * p.b;
    for (i = 0; i < n; i++) { K.push(new Array(n).fill(0)); F.push(0); }
    var a = EI / Math.pow(l, 3), ke = [[12 * a, 6 * l * a, -12 * a, 6 * l * a], [6 * l * a, 4 * l * l * a, -6 * l * a, 2 * l * l * a], [-12 * a, -6 * l * a, 12 * a, -6 * l * a], [6 * l * a, 2 * l * l * a, -6 * l * a, 4 * l * l * a]];
    var c = kb * l / 420, kf = [[156 * c, 22 * l * c, 54 * c, -13 * l * c], [22 * l * c, 4 * l * l * c, 13 * l * c, -3 * l * l * c], [54 * c, 13 * l * c, 156 * c, -22 * l * c], [-13 * l * c, -3 * l * l * c, -22 * l * c, 4 * l * l * c]];
    for (k = 0; k < ne; k++) for (i = 0; i < 4; i++) for (j = 0; j < 4; j++) K[2 * k + i][2 * k + j] += ke[i][j] + kf[i][j];
    p.P.forEach(function (q) { var idx = Math.round(q[1] / l); idx = Math.max(0, Math.min(ne, idx)); F[2 * idx] += q[0]; });
    var A = K.map(function (r, r0) { return r.concat([F[r0]]); }), m, t, fac;
    for (i = 0; i < n; i++) {
      m = i; for (j = i + 1; j < n; j++) if (Math.abs(A[j][i]) > Math.abs(A[m][i])) m = j;
      t = A[i]; A[i] = A[m]; A[m] = t;
      for (j = i + 1; j < n; j++) { fac = A[j][i] / A[i][i]; if (fac !== 0) for (k = i; k <= n; k++) A[j][k] -= fac * A[i][k]; }
    }
    var u = new Array(n).fill(0);
    for (i = n - 1; i >= 0; i--) { t = A[i][n]; for (j = i + 1; j < n; j++) t -= A[i][j] * u[j]; u[i] = t / A[i][i]; }
    var x = [], w = [], th = [], M = [], pr = [], d2 = new Array(nn).fill(0), cnt = new Array(nn).fill(0);
    for (i = 0; i < nn; i++) { x.push(i * l); w.push(u[2 * i]); th.push(u[2 * i + 1]); }
    for (k = 0; k < ne; k++) {
      var w1 = u[2 * k], t1 = u[2 * k + 1], w2 = u[2 * k + 2], t2 = u[2 * k + 3];
      d2[k] += -6 / (l * l) * w1 - 4 / l * t1 + 6 / (l * l) * w2 - 2 / l * t2; cnt[k]++;
      d2[k + 1] += 6 / (l * l) * w1 + 2 / l * t1 - 6 / (l * l) * w2 + 4 / l * t2; cnt[k + 1]++;
    }
    for (i = 0; i < nn; i++) { M.push(-EI * d2[i] / cnt[i]); pr.push(p.Ks * w[i]); }
    var R = 0; for (i = 0; i < nn; i++) R += p.Ks * w[i] * p.b * l * (i === 0 || i === ne ? 0.5 : 1);
    return { x: x, w: w, M: M, pr: pr, R: R, EI: EI, l: l };
  }
  /* Móng cứng tuyệt đối: áp lực phân bố tuyến tính theo cân bằng, mô men từ tĩnh học */
  function rigid(p, x) {
    var S = 0, Mx = 0; p.P.forEach(function (q) { S += q[0]; Mx += q[0] * q[1]; });
    var xr = Mx / S, q0 = S / p.L, q1 = 12 * S * (xr - p.L / 2) / Math.pow(p.L, 3), M = [], i, j, dx = x[1] - x[0];
    for (i = 0; i < x.length; i++) {
      var v = 0, lo = 0; /* Mô men tại mặt cắt x_i = ∫ (áp lực − tải) bên trái */
      for (j = 0; j < i; j++) { var xm = (x[j] + x[j + 1]) / 2; v += (q0 + q1 * (xm - p.L / 2)) * dx * (x[i] - xm); }
      p.P.forEach(function (q) { if (q[1] < x[i] - 1e-9) v -= q[0] * (x[i] - q[1]); });
      M.push(v);
    }
    return { M: M, q0: q0 };
  }
  GeoWidget.register('ch11_winkler', function (ui, el) {
    var st = { L: 10, b: 1, h: 0.6, E: 30000, Ks: 15000, P1: 600, x1: 2.5, P2: 600, x2: 7.5, R: 150, s: 1 };
    var g1 = ui.group('Dầm móng (băng) dưới hai cột');
    [['L', 'Chiều dài L (m)', 2, 30, 0.5], ['b', 'Bề rộng b (m)', 0.4, 4, 0.1], ['h', 'Chiều cao h (m)', 0.2, 2, 0.05], ['E', 'Môđun đàn hồi bê tông E (MPa)', 20000, 40000, 500], ['P1', 'Tải cột 1 (kN)', 0, 3000, 10], ['x1', 'Vị trí cột 1 (m)', 0, 30, 0.25], ['P2', 'Tải cột 2 (kN)', 0, 3000, 10], ['x2', 'Vị trí cột 2 (m)', 0, 30, 0.25]].forEach(function (p) {
      ui.number({ label: p[1], value: st[p[0]], min: p[2], max: p[3], step: p[4], onChange: function (v) { st[p[0]] = v; calc(); } }, g1);
    });
    var g2 = ui.group('Hệ số nền Ks (lò xo diện tích, kN/m³)');
    var inKs = ui.number({ label: 'Ks (kN/m³)', value: st.Ks, min: 100, max: 5000000, step: 500, onChange: function (v) { st.Ks = v; st.R = v * st.s / 100; syncRs(); calc(); } }, g2);
    var inR = ui.number({ label: 'Hoặc từ R tiêu chuẩn của nền (kPa)', value: st.R, min: 10, max: 2000, step: 10, onChange: function (v) { st.R = v; st.Ks = v / (st.s / 100); syncKs(); calc(); } }, g2);
    var inS = ui.number({ label: 'Độ lún giả định s (cm): Ks = R / s', value: st.s, min: 0.1, max: 10, step: 0.1, onChange: function (v) { st.s = v; st.Ks = st.R / (v / 100); syncKs(); calc(); } }, g2);
    function setv(c, v) { if (c && c.tagName === 'INPUT') c.value = v; }
    function syncKs() { setv(inKs, +st.Ks.toFixed(0)); }
    function syncRs() { setv(inR, +st.R.toFixed(1)); }
    var out = ui.readout([['ei', 'Độ cứng EI (kN·m²) · λ = (Ks·b/4EI)^¼ (1/m) · λL'], ['kind', 'Phân loại độ cứng tương đối'], ['smax', 'Độ lún lớn nhất / nhỏ nhất (mm)'], ['p', 'Áp lực nền lớn nhất / nhỏ nhất (kPa)'], ['mp', 'Mô men dương lớn nhất (căng thớ dưới) (kN·m)'], ['mn', 'Mô men âm lớn nhất (căng thớ trên) (kN·m)'], ['rig', 'Móng cứng: p đều (kPa) · M+ / M− (kN·m)'], ['chk', 'Kiểm tra cân bằng ΣR − ΣP (kN)'], ['kps', 'M+ lớn nhất khi Ks = 1e3, 5e3, 1,5e4, 5e4, 1,5e5, 1e6 (kN·m)'], ['kpt', 'p lớn nhất, cùng sáu giá trị Ks (kPa)']]);
    function params(Ks) { return { L: st.L, b: st.b, h: st.h, E: st.E, Ks: Ks, P: [[st.P1, st.x1], [st.P2, st.x2]] }; }
    function ext(a) { var mx = -1e18, mn = 1e18; a.forEach(function (v) { if (v > mx) mx = v; if (v < mn) mn = v; }); return [mx, mn]; }
    function calc() {
      var r = solve(params(st.Ks)), rg = rigid(params(st.Ks), r.x), lam = Math.pow(st.Ks * st.b / (4 * r.EI), 0.25), lL = lam * st.L, S = st.P1 + st.P2;
      var ew = ext(r.w), ep = ext(r.pr), em = ext(r.M), er = ext(rg.M);
      out('ei', f(r.EI, 0) + ' · ' + f(lam, 3) + ' · λL = ' + f(lL, 2));
      out('kind', lL < Math.PI / 4 ? 'cứng (λL < π/4)' : lL < Math.PI ? 'trung bình' : 'mềm (λL > π)');
      out('smax', f(ew[0] * 1000, 2) + ' / ' + f(ew[1] * 1000, 2));
      out('p', f(ep[0], 1) + ' / ' + f(ep[1], 1));
      out('mp', f(Math.max(0, em[0]), 1));
      out('mn', f(Math.min(0, em[1]), 1));
      out('rig', f(rg.q0 / st.b, 1) + ' · ' + f(Math.max(0, er[0]), 1) + ' / ' + f(Math.min(0, er[1]), 1));
      out('chk', f(r.R - S, 2) + ' kN');
      var ks = [1000, 5000, 15000, 50000, 150000, 1000000], tm = [], tp = [];
      ks.forEach(function (k) { var q = solve(params(k)); tm.push(f(Math.max(0, ext(q.M)[0]), 0)); tp.push(f(ext(q.pr)[0], 0)); });
      out('kps', tm.join(' · '));
      out('kpt', tp.join(' · '));
      draw(r, rg, S);
      st.res = { r: r, lL: lL, sMax: ew[0], pMax: ep[0], Mp: em[0], Mn: em[1], sum: r.R };
    }
    function draw(r, rg, S) {
      var Wd = 560, H = 330, x0 = 50, pw = 490, X = function (v) { return x0 + v / st.L * pw; }, i, s, ew = ext(r.w), em = ext(r.M), er = ext(rg.M);
      s = '<svg viewBox="0 0 ' + Wd + ' ' + H + '" style="width:100%;height:auto;max-height:380px;font:11px sans-serif" role="img" aria-label="Dầm trên nền Winkler">';
      /* Dầm và lò xo */
      s += '<rect x="' + x0 + '" y="50" width="' + pw + '" height="12" fill="var(--muted)" stroke="var(--text)"/>';
      [[st.P1, st.x1], [st.P2, st.x2]].forEach(function (q) { var x = X(q[1]); s += '<line x1="' + x + '" y1="14" x2="' + x + '" y2="48" stroke="#c0392b" stroke-width="2.5"/><polygon points="' + (x - 5) + ',42 ' + (x + 5) + ',42 ' + x + ',50" fill="#c0392b"/><text x="' + x + '" y="11" text-anchor="middle" fill="#c0392b">' + f(q[0], 0) + ' kN</text>'; });
      for (i = 0; i <= 20; i++) { var xs = x0 + i * pw / 20; s += '<path d="M' + xs + ',62 l-4,4 l8,5 l-8,5 l8,5 l-4,4" fill="none" stroke="#2f6fdb" stroke-width="1.2"/>'; }
      s += '<text x="' + (x0 + 4) + '" y="96" fill="#2f6fdb">lò xo Winkler (Ks)</text>';
      /* Độ lún */
      var yw0 = 120, hw = 50, wmax = Math.max(ew[0], 1e-9), pts = '';
      for (i = 0; i < r.x.length; i++) pts += X(r.x[i]) + ',' + (yw0 + r.w[i] / wmax * hw) + ' ';
      s += '<line x1="' + x0 + '" x2="' + (x0 + pw) + '" y1="' + yw0 + '" y2="' + yw0 + '" stroke="var(--border)"/><polyline points="' + pts + '" fill="none" stroke="#2f6fdb" stroke-width="2.2"/>';
      s += '<text x="' + x0 + '" y="' + (yw0 - 5) + '" fill="var(--muted)">Độ lún w (xuống dưới); lớn nhất ' + f(ew[0] * 1000, 2) + ' mm</text>';
      /* Mô men */
      var ym0 = 245, mm = Math.max(Math.abs(em[0]), Math.abs(em[1]), Math.abs(er[0]), Math.abs(er[1]), 1), hm = 55, pm = '', pr = '';
      for (i = 0; i < r.x.length; i++) { pm += X(r.x[i]) + ',' + (ym0 - r.M[i] / mm * hm) + ' '; pr += X(r.x[i]) + ',' + (ym0 - rg.M[i] / mm * hm) + ' '; }
      s += '<line x1="' + x0 + '" x2="' + (x0 + pw) + '" y1="' + ym0 + '" y2="' + ym0 + '" stroke="var(--border)"/>';
      s += '<polyline points="' + pr + '" fill="none" stroke="#999" stroke-dasharray="5 3" stroke-width="1.6"/><polyline points="' + pm + '" fill="none" stroke="#e8872b" stroke-width="2.4"/>';
      s += '<text x="' + x0 + '" y="' + (ym0 - hm - 8) + '" fill="var(--muted)">Mô men M (dương = căng thớ dưới, vẽ lên trên). Cam: lò xo Winkler · Xám nét đứt: móng cứng</text>';
      s += '<text x="' + (x0 + pw) + '" y="' + (H - 4) + '" text-anchor="end" fill="var(--muted)">x (m) từ 0 đến L = ' + f(st.L, 1) + '</text></svg>';
      ui.stage.innerHTML = s;
    }
    calc();
    el.__debug = function () { return st; };
  });
  if (typeof module !== 'undefined' && module.exports) module.exports = { solve: solve, rigid: rigid };
})();
