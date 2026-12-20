/* ch02__lib.js — Tiện ích riêng chương 2 (nhà nhịp lớn): hàng mũi tên tải, vòm parabol hai khớp / ba khớp,
   bộ giải mái dây (dây đơn và dây hai lớp có dây ổn định, rời rạc theo nút, phi tuyến hình học, dây đàn hồi).
   Mọi lực tính bằng kN, chiều dài m. */
(function () {
  'use strict';
  var GW = window.GeoWidget || (window.GeoWidget = {});
  var L2 = {};

  /* Hàng mũi tên tải phân bố từ x1 đến x2, đỉnh mũi tên tại yTip(x) (số hoặc hàm), dài len; dir = -1 (xuống) | 1 (lên) */
  L2.loadRow = function (board, C, x1, x2, yTip, len, label, o) {
    o = o || {};
    var col = o.color || C.red, n = Math.max(2, Math.round(Math.abs(x2 - x1) / (o.gap || len * 0.8))), dir = o.dir || -1;
    var yt = typeof yTip === 'function' ? yTip : function () { return yTip; };
    var tails = [], topY = -Infinity;
    for (var i = 0; i <= n; i++) {
      var x = x1 + (x2 - x1) * i / n, tip = yt(x), tail = tip - dir * len;
      tails.push([x, tail]); topY = Math.max(topY, tail, tip);
      board.create('arrow', [[x, tail], [x, tip]], { fixed: true, highlight: false, strokeColor: col, strokeWidth: o.width || 1.3, lastArrow: { type: 2, size: 3 } });
    }
    board.create('curve', [tails.map(function (p) { return p[0]; }), tails.map(function (p) { return p[1]; })], { strokeColor: col, strokeWidth: o.width || 1.3, fixed: true, highlight: false });
    if (label) board.create('text', [(x1 + x2) / 2, topY + (o.ly != null ? o.ly : len * 0.45), label],
      { fixed: true, highlight: false, color: col, fontSize: o.size || 13, anchorX: 'middle', anchorY: 'middle', parse: false });
  };

  /* Nới hộp nhìn bb = [x1, y2, x2, y1] cho đúng tỉ lệ khung vẽ của board2d (cao = rộng·ratio, kẹp 320…maxH px),
     để giữ tỉ lệ trục mà không cắt mép hình */
  L2.fit = function (ui, bb, ratio, maxH) {
    var w = (ui.stage && ui.stage.clientWidth) || 600, h = Math.max(320, Math.min(maxH || 520, Math.round(w * ratio))), asp = h / w;
    var bw = bb[2] - bb[0], bh = bb[1] - bb[3], cx = (bb[0] + bb[2]) / 2, cy = (bb[1] + bb[3]) / 2;
    if (bh / bw < asp) bh = bw * asp; else bw = bh / asp;
    return [cx - bw / 2, cy + bh / 2, cx + bw / 2, cy - bh / 2];
  };

  /* Vòm parabol y = 4f x(L−x)/L², chân cùng cao độ, tải đứng. load: {type:'full'|'half'|'P', q, P, a}.
     kind: 'two' (hai khớp; giả thiết I = Ic/cosφ, kể biến dạng dọc vòm A_c và thanh căng A_t nếu có) | 'three' (ba khớp).
     Trả về hàm M0, Q0, M, N, Q và lực xô H, H0 (hai khớp, gối cứng, bỏ qua biến dạng dọc). */
  L2.arch = function (o) {
    var L = o.L, f = o.f, ld = o.load;
    function y(x) { return 4 * f * x * (L - x) / (L * L); }
    function yp(x) { return 4 * f * (L - 2 * x) / (L * L); }
    var VA, VB;
    if (ld.type === 'full') { VA = VB = ld.q * L / 2; }
    else if (ld.type === 'half') { VA = 0.375 * ld.q * L; VB = 0.125 * ld.q * L; }
    else { VB = ld.P * ld.a / L; VA = ld.P - VB; }
    function M0(x) {
      if (ld.type === 'P') return VA * x - (x > ld.a ? ld.P * (x - ld.a) : 0);
      var e = Math.min(x, ld.type === 'half' ? L / 2 : L);
      return VA * x - ld.q * e * (x - e / 2);
    }
    function Q0(x) {
      if (ld.type === 'P') return VA - (x > ld.a ? ld.P : 0);
      return VA - ld.q * Math.min(x, ld.type === 'half' ? L / 2 : L);
    }
    var H, H0, kappa = 0;
    if (o.kind === 'three') { H = M0(L / 2) / f; H0 = H; }
    else {
      var n = 600, s1 = 0, s2 = 0;
      for (var i = 0; i < n; i++) { var x = (i + 0.5) * L / n; s1 += M0(x) * y(x); s2 += y(x) * y(x); }
      H0 = s1 / s2;                                     // = ∫M0 y dx / ∫y² dx
      kappa = 15 * o.Ic / (8 * f * f) * (1 / o.Ac + (o.At ? 1 / o.At : 0));
      H = H0 / (1 + kappa);
    }
    function M(x) { return M0(x) - H * y(x); }
    function N(x) { var p = Math.atan(yp(x)); return -(Q0(x) * Math.sin(p) + H * Math.cos(p)); }
    function Q(x) { var p = Math.atan(yp(x)); return Q0(x) * Math.cos(p) - H * Math.sin(p); }
    return { y: y, yp: yp, VA: VA, VB: VB, M0: M0, Q0: Q0, M: M, N: N, Q: Q, H: H, H0: H0, kappa: kappa };
  };

  /* ---------- Mái dây ---------- */
  /* Mômen dầm đơn giản tại các nút trong 1..n−1 do tải nút P[1..n−1] (P > 0 theo chiều của dây đang xét) */
  function M0nodes(P, n, a) {
    var L = n * a, RA = 0, i, M = [0];
    for (i = 1; i < n; i++) RA += P[i] * (L - i * a) / L;
    var V = RA, m = 0;
    for (i = 1; i < n; i++) { m += V * a; M.push(m); V -= P[i]; }
    M.push(0);
    return M;
  }
  function geoLen(y, a) { var s = 0; for (var i = 1; i < y.length; i++) s += Math.hypot(a, y[i] - y[i - 1]); return s; }
  function elastK(y, a, EA) { var s = 0; for (var i = 1; i < y.length; i++) { var l2 = a * a + (y[i] - y[i - 1]) * (y[i] - y[i - 1]); s += l2 / a; } return s / EA; } // ΣT·l/EA = H·k
  function solveLin(A, b) {
    var n = b.length, M = A.map(function (r, i) { return r.slice().concat([b[i]]); });
    for (var c = 0; c < n; c++) {
      var p = c; for (var r = c + 1; r < n; r++) if (Math.abs(M[r][c]) > Math.abs(M[p][c])) p = r;
      var t = M[c]; M[c] = M[p]; M[p] = t;
      if (Math.abs(M[c][c]) < 1e-14) return null;
      for (r = 0; r < n; r++) if (r !== c) { var k = M[r][c] / M[c][c]; for (var j = c; j <= n; j++) M[r][j] -= k * M[c][j]; }
    }
    return M.map(function (r, i) { return r[n] / r[i]; });
  }
  /* Dây đơn: tải nút q[1..n−1] (xuống), chiều dài tự do S0 → H (chia đôi) và tung độ y (âm = võng xuống) */
  function single(q, n, a, S0, EA) {
    var M = M0nodes(q, n, a);
    function shape(H) { return M.map(function (m) { return -m / H; }); }
    function res(H) { var y = shape(H); return geoLen(y, a) - S0 - H * elastK(y, a, EA); }
    var lo = 1e-3, hi = 1e7;
    if (res(hi) > 0) return null;
    for (var k = 0; k < 200; k++) { var mid = Math.sqrt(lo * hi); if (res(mid) > 0) lo = mid; else hi = mid; }
    var H = Math.sqrt(lo * hi);
    return { H: H, y: shape(H) };
  }
  /* o: {L, n, mode:'one'|'two', f1 (võng dây chịu lực), f2 (vồng dây ổn định), g (kN/m), H2 (căng trước dây ổn định, kN),
         EA1, EA2 (kN), load:{type:'full'|'half'|'wind', p (kN/m, hướng xuống; gió hút: hướng lên)}} */
  L2.cable = function (o) {
    var n = o.n || 16, a = o.L / n, i, x = [];
    for (i = 0; i <= n; i++) x.push(i * a);
    var two = o.mode === 'two' && o.H2 > 0;
    var p0 = two ? 8 * o.H2 * o.f2 / (o.L * o.L) : 0;          // lực nén thanh chống / m ở trạng thái căng trước
    var H1i = (o.g + p0) * o.L * o.L / (8 * o.f1);
    var y1i = x.map(function (xx) { return -4 * o.f1 * xx * (o.L - xx) / (o.L * o.L); });
    var y2i = x.map(function (xx) { return two ? 4 * o.f2 * xx * (o.L - xx) / (o.L * o.L) : 0; });
    var S1 = geoLen(y1i, a) - H1i * elastK(y1i, a, o.EA1);
    var S2 = two ? geoLen(y2i, a) - o.H2 * elastK(y2i, a, o.EA2) : 0;
    var q = [0];
    for (i = 1; i < n; i++) {
      var xx = x[i], p = o.load.p, add = 0;
      if (o.load.type === 'full') add = p; else if (o.load.type === 'half') add = xx < o.L / 2 - 1e-9 ? p : (Math.abs(xx - o.L / 2) < 1e-9 ? p / 2 : 0);
      else add = -p;
      q.push((o.g + add) * a);
    }
    q.push(0);
    var r = { x: x, y1i: y1i, y2i: y2i, H1i: H1i, H2i: two ? o.H2 : 0, two: two, ok: true, slack2: false, slack1: false, p0: p0 };
    // phản lực đứng của tải liên tục trên dây chịu lực (gối cùng cao độ: bằng phản lực dầm đơn giản)
    var pL = o.load.p * o.L;
    r.VA = o.g * o.L / 2 + (o.load.type === 'full' ? pL / 2 : o.load.type === 'half' ? 3 * pL / 8 : -pL / 2);
    r.VB = o.g * o.L / 2 + (o.load.type === 'full' ? pL / 2 : o.load.type === 'half' ? pL / 8 : -pL / 2);
    function finishSingle() {
      var qt = 0; for (i = 1; i < n; i++) qt += q[i];
      if (qt <= 1e-9 || q.slice(1, n).some(function (v) { return v < 0; })) { r.ok = false; r.slack1 = true; r.y1 = y1i.slice(); r.H1 = 0; return r; }
      var s = single(q, n, a, S1, o.EA1);
      if (!s) { r.ok = false; return r; }
      r.H1 = s.H; r.y1 = s.y; r.H2 = 0; r.y2 = two ? y2i.slice() : null; r.s = null;
      return r;
    }
    if (!two) return finishSingle();
    var h0 = y2i.map(function (v, k) { return v - y1i[k]; });
    // ẩn: s_1..s_{n−1} (lực nén thanh chống), H1, H2
    var X = [];
    for (i = 1; i < n; i++) X.push(p0 * a);
    X.push(H1i, o.H2);
    function resid(X) {
      var s = [0].concat(X.slice(0, n - 1)).concat([0]), H1 = X[n - 1], H2 = X[n];
      var P1 = q.map(function (v, k) { return v + s[k]; }), M1 = M0nodes(P1, n, a), M2 = M0nodes(s, n, a);
      var y1 = M1.map(function (m) { return -m / H1; }), y2 = M2.map(function (m) { return m / H2; });
      var R = [];
      for (var k = 1; k < n; k++) R.push((y2[k] - y1[k] - h0[k]) * 1000);
      R.push((geoLen(y1, a) - S1 - H1 * elastK(y1, a, o.EA1)) * 1000);
      R.push((geoLen(y2, a) - S2 - H2 * elastK(y2, a, o.EA2)) * 1000);
      return { R: R, y1: y1, y2: y2, s: s };
    }
    var conv = false;
    for (var it = 0; it < 60; it++) {
      var F0 = resid(X), nr = Math.max.apply(null, F0.R.map(Math.abs));
      if (nr < 1e-7) { conv = true; break; }
      var J = F0.R.map(function () { return []; });
      for (var j = 0; j < X.length; j++) {
        var hh = Math.max(1e-6, Math.abs(X[j]) * 1e-6), Xp = X.slice(); Xp[j] += hh;
        var Fp = resid(Xp).R;
        for (var k = 0; k < Fp.length; k++) J[k][j] = (Fp[k] - F0.R[k]) / hh;
      }
      var dX = solveLin(J, F0.R.map(function (v) { return -v; }));
      if (!dX) break;
      var lam = 1;
      for (var t = 0; t < 30; t++) {
        var Xn = X.map(function (v, k) { return v + lam * dX[k]; });
        if (Xn[n - 1] > 0 && Xn[n] > 0) {
          var nn = Math.max.apply(null, resid(Xn).R.map(Math.abs));
          if (nn < nr || lam < 1e-3) { X = Xn; break; }
        }
        lam /= 2;
      }
      if (X[n] < 1e-3) break;
    }
    if (!conv || X[n] <= 0) {            // dây ổn định chùng: chỉ còn dây chịu lực
      r.slack2 = true;
      var rr = finishSingle(); rr.y2 = null; return rr;
    }
    var F = resid(X);
    r.H1 = X[n - 1]; r.H2 = X[n]; r.y1 = F.y1; r.y2 = F.y2; r.s = F.s;
    return r;
  };
  /* Lực căng lớn nhất trong dây chịu lực: tại gối, T = √(H² + V²) với V là phản lực đứng của dây (kể cả lực từ thanh chống) */
  L2.Tmax = function (r) {
    var VA = r.VA, VB = r.VB, L = r.x[r.x.length - 1];
    if (r.s) for (var i = 1; i < r.s.length - 1; i++) { VA += r.s[i] * (L - r.x[i]) / L; VB += r.s[i] * r.x[i] / L; }
    return Math.sqrt(r.H1 * r.H1 + Math.max(VA * VA, VB * VB));
  };

  GW.ch02 = L2;
})();
