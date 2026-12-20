/* ch01b__lib.js — Tiện ích chung cho các bài 6–9 chương 1 (cột thép, chi tiết cột, dầm cầu trục, sườn tường).
   GeoWidget.ch01b = { phi, phie, cCoef, Isec, Tsec, chan, stepCol, alpha3, alpha4, crane…, table, draw… }
   Đơn vị: tiết diện cm, cm², cm⁴, cm³; lực kN; mômen kN·m; ứng suất MPa (1 kN/cm² = 10 MPa). */
(function () {
  'use strict';
  var GW = window.GeoWidget || (window.GeoWidget = {});
  var E = 2.1e5;   // MPa

  /* Hệ số uốn dọc φ của cột nén đúng tâm theo độ mảnh quy ước λ̄ (dạng công thức của TCVN 5575). */
  function phi(lb, f) {
    f = f || 210;
    if (lb <= 0) return 1;
    if (lb <= 2.5) return Math.min(1, 1 - (0.073 - 5.53 * f / E) * lb * Math.sqrt(lb));
    if (lb <= 4.5) return 1.47 - 13 * f / E - (0.371 - 27.3 * f / E) * lb + (0.0275 - 5.53 * f / E) * lb * lb;
    return 332 / (lb * lb * (51 - lb));
  }
  /* φ_e gần đúng của sách (thiên về an toàn): σ/(φ f) + m_e σ/(f (1 − σ/σ_E)) = 1, σ_E = π²E/λ². Giá trị minh họa. */
  function phie(lb, me, f) {
    f = f || 210;
    var p = phi(lb, f), sE = lb > 1e-6 ? Math.PI * Math.PI / (lb * lb) : 1e9, lo = 0, hi = Math.min(p, sE);
    if (me <= 0) return p;
    for (var k = 0; k < 80; k++) { var x = (lo + hi) / 2; if (x / p + me * x / (1 - x / sE) > 1) hi = x; else lo = x; }
    return lo;
  }
  /* Hệ số c kể đến mômen khi kiểm tra ổn định ngoài mặt phẳng (tiết diện chữ I, m_x ≤ 5). */
  function cCoef(mx, lamy, f) {
    f = f || 210;
    var al = mx <= 1 ? 0.65 + 0.05 * mx : 0.7, lc = 3.14 * Math.sqrt(E / f), py = phi(lamy * Math.sqrt(f / E), f);
    var be = lamy <= lc ? 1 : Math.sqrt(phi(lc * Math.sqrt(f / E), f) / py);
    return { c: be / (1 + al * mx), alpha: al, beta: be, lc: lc };
  }
  /* Tiết diện chữ I đối xứng hàn (cm) */
  function Isec(h, bf, tf, tw) {
    var hw = h - 2 * tf, A = 2 * bf * tf + hw * tw;
    var Ix = tw * hw * hw * hw / 12 + 2 * (bf * tf * tf * tf / 12 + bf * tf * Math.pow((h - tf) / 2, 2));
    var Iy = 2 * tf * bf * bf * bf / 12 + hw * tw * tw * tw / 12;
    return { A: A, Ix: Ix, Iy: Iy, Wx: Ix / (h / 2), ix: Math.sqrt(Ix / A), iy: Math.sqrt(Iy / A), hw: hw, h: h, bf: bf, tf: tf, tw: tw };
  }
  /* Tiết diện chữ I không đối xứng (cánh trên bt×tt, cánh dưới bb×tb), cm; yc tính từ mép dưới */
  function Tsec(h, tw, bt, tt, bb, tb) {
    var hw = h - tt - tb, A = bt * tt + bb * tb + hw * tw;
    var yc = (bt * tt * (h - tt / 2) + hw * tw * (tb + hw / 2) + bb * tb * tb / 2) / A;
    var I = bt * tt * tt * tt / 12 + bt * tt * Math.pow(h - tt / 2 - yc, 2) + tw * hw * hw * hw / 12 + tw * hw * Math.pow(tb + hw / 2 - yc, 2) + bb * tb * tb * tb / 12 + bb * tb * Math.pow(tb / 2 - yc, 2);
    return { A: A, yc: yc, I: I, Wt: I / (h - yc), Wb: I / yc, hw: hw, Wyt: tt * bt * bt / 6, St: bt * tt * (h - yc - tt / 2) };
  }
  /* Tiết diện chữ C ghép từ các hình chữ nhật (mm): bụng h×tw, hai cánh b×tf. Trục x khỏe, y yếu. */
  function chan(h, b, tw, tf) {
    var hw = h - 2 * tf, A = hw * tw + 2 * b * tf;
    var Ix = tw * hw * hw * hw / 12 + 2 * (b * tf * tf * tf / 12 + b * tf * Math.pow((h - tf) / 2, 2));
    var xc = (hw * tw * tw / 2 + 2 * b * tf * b / 2) / A;
    var Iy = hw * tw * tw * tw / 12 + hw * tw * Math.pow(xc - tw / 2, 2) + 2 * (tf * b * b * b / 12 + b * tf * Math.pow(b / 2 - xc, 2));
    return { A: A, Ix: Ix, Wx: Ix / (h / 2), Iy: Iy, Wy: Iy / (b - xc), xc: xc };
  }

  /* ---- Ổn định đàn hồi của cột bậc (chân ngàm), phần tử hữu hạn dầm Hermite + ma trận hình học ----
     l1, I1, N1: đoạn dưới (dài, mômen quán tính, lực nén); l2, I2, N2: đoạn trên. top: 'free' | 'slide' | 'pin' | 'fixed'.
     Trả về { lam: hệ số tải tới hạn, mu1, mu2, mode: [[x, v]…] } (x từ chân lên). */
  function chol(A, n) {
    var L = []; for (var i = 0; i < n; i++) L.push(new Float64Array(n));
    for (i = 0; i < n; i++) for (var j = 0; j <= i; j++) {
      var s = A[i][j]; for (var k = 0; k < j; k++) s -= L[i][k] * L[j][k];
      if (i === j) { if (s <= 0) return null; L[i][i] = Math.sqrt(s); } else L[i][j] = s / L[j][j];
    }
    return L;
  }
  function cholSolve(L, b, n) {
    var y = new Float64Array(n), x = new Float64Array(n), i, k, s;
    for (i = 0; i < n; i++) { s = b[i]; for (k = 0; k < i; k++) s -= L[i][k] * y[k]; y[i] = s / L[i][i]; }
    for (i = n - 1; i >= 0; i--) { s = y[i]; for (k = i + 1; k < n; k++) s -= L[k][i] * x[k]; x[i] = s / L[i][i]; }
    return x;
  }
  function stepCol(l1, l2, I1, I2, N1, N2, top, ne) {
    ne = ne || 14;
    var Ls = [], Is = [], Ns = [], e, i, j;
    for (e = 0; e < ne; e++) { Ls.push(l1 / ne); Is.push(I1); Ns.push(N1); }
    for (e = 0; e < ne; e++) { Ls.push(l2 / ne); Is.push(I2); Ns.push(N2); }
    var nn = Ls.length + 1, nd = 2 * nn, K = [], G = [];
    for (i = 0; i < nd; i++) { K.push(new Float64Array(nd)); G.push(new Float64Array(nd)); }
    Ls.forEach(function (le, e) {
      var I = Is[e], N = Ns[e], L2 = le * le, c = I / (le * L2), g = N / (30 * le);
      var k = [[12, 6 * le, -12, 6 * le], [6 * le, 4 * L2, -6 * le, 2 * L2], [-12, -6 * le, 12, -6 * le], [6 * le, 2 * L2, -6 * le, 4 * L2]];
      var gg = [[36, 3 * le, -36, 3 * le], [3 * le, 4 * L2, -3 * le, -L2], [-36, -3 * le, 36, -3 * le], [3 * le, -L2, -3 * le, 4 * L2]];
      for (var a = 0; a < 4; a++) for (var b = 0; b < 4; b++) { K[2 * e + a][2 * e + b] += c * k[a][b]; G[2 * e + a][2 * e + b] += g * gg[a][b]; }
    });
    var fix = { 0: 1, 1: 1 }, t = 2 * (nn - 1);
    if (top === 'slide') fix[t + 1] = 1;
    if (top === 'pin') fix[t] = 1;
    if (top === 'fixed') { fix[t] = 1; fix[t + 1] = 1; }
    var free = []; for (i = 0; i < nd; i++) if (!fix[i]) free.push(i);
    var n = free.length, Kr = [], Gr = [];
    for (i = 0; i < n; i++) { Kr.push(new Float64Array(n)); Gr.push(new Float64Array(n)); for (j = 0; j < n; j++) { Kr[i][j] = K[free[i]][free[j]]; Gr[i][j] = G[free[i]][free[j]]; } }
    var Lc = chol(Kr, n); if (!Lc) return null;
    var x = new Float64Array(n), mu = 0;
    for (i = 0; i < n; i++) x[i] = (i % 2 === 0) ? (i + 1) / n : 0;
    for (var it = 0; it < 400; it++) {             // lặp lũy thừa cho K⁻¹G: trị riêng lớn nhất = 1/λ_min
      var y = new Float64Array(n);
      for (i = 0; i < n; i++) { var s = 0; for (j = 0; j < n; j++) s += Gr[i][j] * x[j]; y[i] = s; }
      var z = cholSolve(Lc, y, n), nm = 0;
      for (i = 0; i < n; i++) nm = Math.max(nm, Math.abs(z[i]));
      if (nm === 0) return null;
      var mu2 = nm; for (i = 0; i < n; i++) z[i] /= nm;
      var d = 0; for (i = 0; i < n; i++) d = Math.max(d, Math.abs(z[i] - x[i]));
      x = z; mu = mu2;
      if (it > 5 && d < 1e-10) break;
    }
    var lam = 1 / mu, full = new Float64Array(nd); free.forEach(function (fi, k) { full[fi] = x[k]; });
    var mode = [], xx = 0, vmax = 0;
    for (i = 0; i < nn; i++) { mode.push([xx, full[2 * i]]); vmax = Math.max(vmax, Math.abs(full[2 * i])); if (i < Ls.length) xx += Ls[i]; }
    var sgn = full[2 * (nn - 1)] < 0 ? -1 : 1;
    if (Math.abs(full[2 * (nn - 1)]) < 1e-6 * vmax) { var mid = Math.round(nn / 2); sgn = full[2 * mid] < 0 ? -1 : 1; }
    mode = mode.map(function (p) { return [p[0], sgn * p[1] / (vmax || 1)]; });
    return { lam: lam, mu1: Math.PI / l1 * Math.sqrt(I1 / (lam * N1)), mu2: N2 > 0 ? Math.PI / l2 * Math.sqrt(I2 / (lam * N2)) : Infinity, mode: mode };
  }

  /* ---- Hệ số mômen ô bản đế (tấm đàn hồi, ν = 0,3; tác giả tự tính bằng sai phân hữu hạn, làm tròn) ---- */
  var A3 = [[0.5, 0.060], [0.6, 0.075], [0.7, 0.087], [0.8, 0.097], [0.9, 0.105], [1.0, 0.112], [1.2, 0.121], [1.4, 0.126], [1.6, 0.129], [2.0, 0.132], [99, 0.133]];
  var A4 = [[1.0, 0.048], [1.2, 0.063], [1.4, 0.076], [1.6, 0.086], [1.8, 0.095], [2.0, 0.102], [99, 0.125]];
  function interp(T, r) {
    if (r <= T[0][0]) return T[0][1];
    for (var i = 1; i < T.length; i++) if (r <= T[i][0]) { var a = T[i - 1], b = T[i]; return a[1] + (b[1] - a[1]) * (r - a[0]) / (b[0] - a[0]); }
    return T[T.length - 1][1];
  }
  /* Ô kê 3 cạnh (a1: cạnh tự do, b1: cạnh vuông góc): M = α_b σ a1². b1/a1 < 0,5 → coi như công xôn dài b1. */
  function alpha3(b1a1) { return interp(A3, b1a1); }
  /* Ô kê 4 cạnh (a: cạnh ngắn, b: cạnh dài): M = α σ a² ; b/a > 2 tiến tới dải dầm 1/8. */
  function alpha4(ba) { return ba > 2 ? 0.102 + (0.125 - 0.102) * Math.min(1, (ba - 2) / 2) : interp(A4, ba); }

  /* ---- Đoàn bánh xe cầu trục trên dầm đơn giản nhịp L ---- */
  function wheelSet(K, B, two) { return two ? [0, K, B, B + K] : [0, K]; }
  /* M tại x khi bánh đầu tiên (bên trái nhất) ở vị trí s; P: áp lực mỗi bánh */
  function Mx(L, xs, s, P, x) {
    var M = 0;
    xs.forEach(function (xi) { var a = s + xi; if (a < -1e-9 || a > L + 1e-9) return; M += P * (a <= x ? a * (L - x) / L : x * (L - a) / L); });
    return M;
  }
  function Vleft(L, xs, s, P, x) { // lực cắt ngay bên phải mặt cắt x
    var R = 0, left = 0;
    xs.forEach(function (xi) { var a = s + xi; if (a < -1e-9 || a > L + 1e-9) return; R += P * (L - a) / L; if (a <= x + 1e-9) left += P; });
    return R - left;
  }
  function absMax(L, xs, P) {
    var best = { M: 0, s: 0, x: L / 2, i: 0 }, span = xs[xs.length - 1], n = 1200;
    for (var k = 0; k <= n; k++) {
      var s = -span + (L + span) * k / n;
      tryS(s);
    }
    // tinh chỉnh theo định lý: bánh i cách giữa nhịp một nửa khoảng cách tới hợp lực
    xs.forEach(function (xi, i) {
      for (var it = 0; it < 3; it++) {
        var s0 = best.i === i ? best.s : L / 2 - xi;
        var on = xs.filter(function (xj) { var a = s0 + xj; return a >= -1e-9 && a <= L + 1e-9; });
        if (!on.length) break;
        var xr = on.reduce(function (t, xj) { return t + xj; }, 0) / on.length, s = L / 2 - (xr - xi) / 2 - xi;
        tryS(s);
      }
    });
    function tryS(s) {
      xs.forEach(function (xi, i) { var a = s + xi; if (a < 0 || a > L) return; var m = Mx(L, xs, s, P, a); if (m > best.M + 1e-9) best = { M: m, s: s, x: a, i: i }; });
    }
    return best;
  }
  function Vmax(L, xs, P) { // bánh đầu tiên đặt sát gối trái, các bánh sau trên nhịp
    var best = 0;
    xs.forEach(function (xi) { var s = -xi, R = 0; xs.forEach(function (xj) { var a = s + xj; if (a >= -1e-9 && a <= L + 1e-9) R += P * (L - a) / L; }); best = Math.max(best, R); });
    return best;
  }
  /* độ võng lớn nhất (mm) của dầm đơn giản dưới các lực tập trung (kN), L (m), EI (kN·m²) */
  function deflMax(L, loads, EI) {
    var best = 0;
    for (var k = 1; k < 60; k++) {
      var x = L * k / 60, v = 0;
      loads.forEach(function (ld) { var a = ld[0], P = ld[1], b = L - a; if (a < 0 || a > L) return;
        v += x <= a ? P * b * x * (L * L - b * b - x * x) / (6 * L * EI) : P * a * (L - x) * (2 * L * x - x * x - a * a) / (6 * L * EI); });
      best = Math.max(best, v);
    }
    return best * 1000;
  }

  /* ---- Bảng kiểm tra trong khung điều khiển: rows = [[tên, giá trị (chuỗi), giới hạn (chuỗi), tỷ số]] ---- */
  function table(ui, title) {
    var div = document.createElement('div'); div.style.fontSize = '13.5px'; div.style.overflowX = 'auto'; div.style.marginTop = '6px';
    ui.side.appendChild(div);
    return function (rows, note) {
      var h = '<table style="width:100%;border-collapse:collapse"><tr><th style="text-align:left">' + title + '</th><th style="text-align:right">Tính được</th><th style="text-align:right">Giới hạn</th><th></th></tr>';
      rows.forEach(function (r) {
        var ok = r[3] == null ? null : r[3] <= 1.0001, col = ok === null ? 'var(--muted)' : ok ? 'var(--ok)' : 'var(--bad)';
        var bar = r[3] == null ? '' : '<div style="height:5px;background:var(--border);border-radius:3px;margin-top:2px"><div style="height:5px;border-radius:3px;background:' + col + ';width:' + Math.min(100, Math.round(100 * r[3])) + '%"></div></div>';
        h += '<tr style="border-top:1px solid var(--border)"><td style="padding:3px 2px">' + r[0] + bar + '</td><td style="text-align:right;padding:3px 2px">' + r[1] + '</td><td style="text-align:right;padding:3px 2px">' + r[2] + '</td><td style="text-align:center;color:' + col + ';font-weight:600">' + (ok === null ? '' : ok ? '✓' : '✗') + '</td></tr>';
      });
      div.innerHTML = h + '</table>' + (note ? '<div class="ctl-note" style="margin-top:4px">' + note + '</div>' : '');
    };
  }

  /* Vẽ tiết diện chữ I (cm) tâm (cx, cy), tỷ lệ k (đơn vị bảng / cm) */
  function drawI(M, C, cx, cy, k, s, o) {
    o = o || {};
    var h = s.h * k, bt = (s.bt || s.bf) * k, tt = (s.tt || s.tf) * k, bb = (s.bb || s.bf) * k, tb = (s.tb || s.tf) * k, tw = s.tw * k, y0 = cy - h / 2;
    var fill = o.fill || C.fillBlue, col = o.color || C.blue;
    M.poly([[cx - bb / 2, y0], [cx + bb / 2, y0], [cx + bb / 2, y0 + tb], [cx + tw / 2, y0 + tb], [cx + tw / 2, y0 + h - tt], [cx + bt / 2, y0 + h - tt], [cx + bt / 2, y0 + h],
      [cx - bt / 2, y0 + h], [cx - bt / 2, y0 + h - tt], [cx - tw / 2, y0 + h - tt], [cx - tw / 2, y0 + tb], [cx - bb / 2, y0 + tb]], { fill: fill, color: col, width: 1.5 });
  }

  GW.ch01b = { E: E, phi: phi, phie: phie, cCoef: cCoef, Isec: Isec, Tsec: Tsec, chan: chan, stepCol: stepCol, alpha3: alpha3, alpha4: alpha4,
    wheelSet: wheelSet, Mx: Mx, Vleft: Vleft, absMax: absMax, Vmax: Vmax, deflMax: deflMax, table: table, drawI: drawI };
})();
