/* ch13_chung.js — Tiện ích dùng chung cho các widget Chương 13: trị riêng thực, không gian riêng, định dạng. */
(function () {
  'use strict';
  var C13 = {};
  C13.f = function (x, d) { if (Math.abs(x) < 5e-9) x = 0; return GeoWidget.fmt(x, d == null ? 2 : d); };
  C13.tex = function (x) { return C13.f(x).replace(',', '{,}').replace('−', '-'); };
  C13.tup = function (v) { return '(' + v.map(function (x) { return C13.f(x); }).join('; ') + ')'; };
  C13.mv = function (A, v) { return A.map(function (r) { return r.reduce(function (s, a, j) { return s + a * v[j]; }, 0); }); };
  C13.det = function (M) {
    if (M.length === 2) return M[0][0] * M[1][1] - M[0][1] * M[1][0];
    return M[0][0] * (M[1][1] * M[2][2] - M[1][2] * M[2][1]) - M[0][1] * (M[1][0] * M[2][2] - M[1][2] * M[2][0]) + M[0][2] * (M[1][0] * M[2][1] - M[1][1] * M[2][0]);
  };
  C13.shift = function (A, l) { return A.map(function (r, i) { return r.map(function (a, j) { return (i === j ? l : 0) - a; }); }); };
  /* Hệ số đa thức đặc trưng: 2×2 → [1, -tr, det]; 3×3 → [1, -tr, m, -det] */
  C13.charPoly = function (A) {
    if (A.length === 2) return [1, -(A[0][0] + A[1][1]), C13.det(A)];
    var m = 0; [[0, 1], [0, 2], [1, 2]].forEach(function (p) { m += A[p[0]][p[0]] * A[p[1]][p[1]] - A[p[0]][p[1]] * A[p[1]][p[0]]; });
    return [1, -(A[0][0] + A[1][1] + A[2][2]), m, -C13.det(A)];
  };
  C13.polyAt = function (c, x) { return c.reduce(function (s, a) { return s * x + a; }, 0); };
  function snap(x) { var r = Math.round(x * 1000) / 1000; return Math.abs(r - x) < 2e-5 ? r : x; }
  /* Nghiệm thực (kèm bội) của đa thức bậc 2 hoặc 3 hệ số đầu bằng 1, tăng dần: [{l, m}] */
  C13.roots = function (c) {
    var sc = 1 + Math.max.apply(null, c.map(Math.abs));
    function quad(p, q) {
      var D = p * p - 4 * q;
      if (Math.abs(D) < 1e-9 * sc * sc) return [-p / 2, -p / 2];
      if (D < 0) return [];
      var s = Math.sqrt(D); return [(-p - s) / 2, (-p + s) / 2];
    }
    var rs;
    if (c.length === 3) rs = quad(c[1], c[2]);
    else {
      /* nghiệm kép của bậc ba là nghiệm của đạo hàm → thử trước để khỏi sai số */
      var a = c[1], b = c[2], D = 4 * a * a - 12 * b, x0 = null;
      if (D >= -1e-9 * sc * sc) {
        var s = Math.sqrt(Math.max(D, 0));
        [(-2 * a - s) / 6, (-2 * a + s) / 6].forEach(function (x) { if (x0 === null && Math.abs(C13.polyAt(c, x)) < 1e-7 * sc * sc) x0 = x; });
      }
      if (x0 === null) {
        var lo = -sc - 1, hi = sc + 1;
        for (var i = 0; i < 100; i++) { var mid = (lo + hi) / 2; if (C13.polyAt(c, mid) < 0) lo = mid; else hi = mid; }
        x0 = (lo + hi) / 2;
      }
      rs = [x0].concat(quad(a + x0, b + x0 * (a + x0)));
    }
    var out = [];
    rs.map(snap).sort(function (x, y) { return x - y; }).forEach(function (x) {
      var last = out[out.length - 1];
      if (last && Math.abs(last.l - x) < 1e-4) last.m++; else out.push({ l: x, m: 1 });
    });
    return out;
  };
  /* Đổi vectơ về dạng số nguyên gọn nếu được, không thì chia cho thành phần lớn nhất */
  C13.nice = function (v) {
    var mx = 0; v.forEach(function (x) { if (Math.abs(x) > Math.abs(mx) + 1e-9) mx = x; });
    if (!mx) return v;
    var min = Infinity; v.forEach(function (x) { if (Math.abs(x) > 1e-7) min = Math.min(min, Math.abs(x)); });
    var first = 0; for (var i = 0; i < v.length; i++) if (Math.abs(v[i]) > 1e-7) { first = v[i]; break; }
    var sg = first < 0 ? -1 : 1;
    var u = v.map(function (x) { return sg * x / min; });
    for (var k = 1; k <= 12; k++) {
      var w = u.map(function (x) { return x * k; });
      if (w.every(function (x) { return Math.abs(x - Math.round(x)) < 1e-5 && Math.abs(x) <= 60; })) return w.map(function (x) { return Math.round(x) || 0; });
    }
    return v.map(function (x) { return x / mx; });
  };
  /* Cơ sở của không gian nghiệm (khử Gauss số thực, chọn trụ lớn nhất) */
  C13.nullBasis = function (M) {
    var R = M.map(function (r) { return r.slice(); }), n = R[0].length, piv = [], row = 0;
    var tol = 1e-4 * (1 + Math.max.apply(null, R.map(function (r) { return Math.max.apply(null, r.map(Math.abs)); })));
    for (var c = 0; c < n && row < R.length; c++) {
      var b = row; for (var i = row + 1; i < R.length; i++) if (Math.abs(R[i][c]) > Math.abs(R[b][c])) b = i;
      if (Math.abs(R[b][c]) < tol) continue;
      var t = R[b]; R[b] = R[row]; R[row] = t;
      var p = R[row][c]; R[row] = R[row].map(function (x) { return x / p; });
      for (var k = 0; k < R.length; k++) if (k !== row) { var q = R[k][c]; R[k] = R[k].map(function (x, j) { return x - q * R[row][j]; }); }
      piv.push(c); row++;
    }
    var out = [];
    for (var f = 0; f < n; f++) if (piv.indexOf(f) < 0) {
      var v = []; for (var j = 0; j < n; j++) v.push(j === f ? 1 : 0);
      piv.forEach(function (pc, r) { v[pc] = -R[r][f]; });
      out.push(C13.nice(v));
    }
    return out;
  };
  /* [{l, m, basis}] của ma trận 2×2 hoặc 3×3 số thường */
  C13.eig = function (A) {
    return C13.roots(C13.charPoly(A)).map(function (r) { return { l: r.l, m: r.m, basis: C13.nullBasis(C13.shift(A, r.l)) }; });
  };
  C13.colTex = function (v) { return '\\begin{bmatrix} ' + v.map(C13.tex).join(' \\\\ ') + ' \\end{bmatrix}'; };
  C13.matTex = function (M) { return '\\begin{bmatrix} ' + M.map(function (r) { return r.map(C13.tex).join(' & '); }).join(' \\\\ ') + ' \\end{bmatrix}'; };
  window.CH13 = C13;
})();
