/* ch13__lib.js — Tiện ích ma trận cho các widget chương 13 (phương pháp ma trận độ cứng).
   Trục tổng thể: x sang phải, y lên trên, góc xoay ngược chiều kim đồng hồ dương. Bậc tự do tự do đánh số trước. */
(function () {
  'use strict';
  var X = GeoWidget.MX = {};
  X.zeros = function (n, m) { var a = []; for (var i = 0; i < n; i++) { var r = []; for (var j = 0; j < m; j++) r.push(0); a.push(r); } return a; };
  X.mul = function (A, B) { var n = A.length, m = B[0].length, p = B.length, C = X.zeros(n, m); for (var i = 0; i < n; i++) for (var j = 0; j < m; j++) { var s = 0; for (var k = 0; k < p; k++) s += A[i][k] * B[k][j]; C[i][j] = s; } return C; };
  X.T = function (A) { return A[0].map(function (_, j) { return A.map(function (r) { return r[j]; }); }); };
  X.mv = function (A, v) { return A.map(function (r) { return r.reduce(function (s, a, j) { return s + a * v[j]; }, 0); }); };
  /* Thanh dàn: ma trận tổng thể 4×4 theo (x_i, y_i, x_j, y_j) */
  X.truss = function (EA, L, c, s) {
    var k = EA / L, a = c * c, b = c * s, d = s * s;
    return [[a, b, -a, -b], [b, d, -b, -d], [-a, -b, a, b], [-b, -d, b, d]].map(function (r) { return r.map(function (v) { return v * k; }); });
  };
  /* Phần tử dầm 4×4 theo (v_i, θ_i, v_j, θ_j) */
  X.beam = function (EI, L) {
    var a = 12 * EI / (L * L * L), b = 6 * EI / (L * L), c = 4 * EI / L, d = 2 * EI / L;
    return [[a, b, -a, b], [b, c, -b, d], [-a, -b, a, -b], [b, d, -b, c]];
  };
  /* Phần tử khung: ma trận cục bộ 6×6 theo (u', v', θ) mỗi đầu */
  X.frameLocal = function (EA, EI, L) {
    var A = EA / L, a = 12 * EI / (L * L * L), b = 6 * EI / (L * L), c = 4 * EI / L, d = 2 * EI / L;
    return [[A, 0, 0, -A, 0, 0], [0, a, b, 0, -a, b], [0, b, c, 0, -b, d], [-A, 0, 0, A, 0, 0], [0, -a, -b, 0, a, -b], [0, b, d, 0, -b, c]];
  };
  X.frameT = function (c, s) {
    var t = X.zeros(6, 6);
    [0, 3].forEach(function (o) { t[o][o] = c; t[o][o + 1] = s; t[o + 1][o] = -s; t[o + 1][o + 1] = c; t[o + 2][o + 2] = 1; });
    return t;
  };
  /* Ghép: K (n×n theo mã số 1…n), k phần tử, codes (mã số 1…n của từng bậc tự do phần tử) */
  X.assemble = function (K, k, codes) {
    codes.forEach(function (ci, a) { codes.forEach(function (cj, b) { K[ci - 1][cj - 1] += k[a][b]; }); });
  };
  X.solve = function (A, b) { return GeoWidget.Frame.solveLin(A, b); };
  function nf(v, sc, dec) {
    var x = v / sc;
    if (Math.abs(x) < 1e-9 * Math.max(1, Math.abs(sc))) return '0';
    var a = Math.abs(x), d = dec != null ? dec : (a >= 1000 ? 0 : a >= 100 ? 1 : a >= 10 ? 2 : 3);
    return GeoWidget.fmt(x, d);
  }
  X.nf = nf;
  /* Bảng HTML của ma trận. opts: { rows: nhãn hàng, cols: nhãn cột, scale, unit, title, hl: function(i,j) → màu nền, dec } */
  X.table = function (M, opts) {
    opts = opts || {};
    var sc = opts.scale || 1, h = '<div style="display:inline-block;vertical-align:top;margin:4px 14px 8px 0">';
    if (opts.title) h += '<div style="font-weight:600;margin-bottom:2px">' + opts.title + (sc !== 1 ? ' <span style="font-weight:400;color:var(--muted)">(× ' + GeoWidget.fmt(sc, 0).replace(/(\d)(?=(\d{3})+$)/g, '$1 ') + (opts.unit ? ' ' + opts.unit : '') + ')</span>' : (opts.unit ? ' <span style="font-weight:400;color:var(--muted)">(' + opts.unit + ')</span>' : '')) + '</div>';
    h += '<table class="mx" style="border-collapse:collapse;font-size:13px;width:auto;margin:0;font-variant-numeric:tabular-nums">';
    if (opts.cols) h += '<tr><td></td>' + opts.cols.map(function (c) { return '<td style="padding:1px 6px;color:var(--accent);text-align:center;font-weight:600">' + c + '</td>'; }).join('') + '</tr>';
    M.forEach(function (r, i) {
      h += '<tr>' + (opts.rows ? '<td style="padding:1px 6px;color:var(--accent);font-weight:600">' + opts.rows[i] + '</td>' : '');
      r.forEach(function (v, j) {
        var bg = opts.hl ? opts.hl(i, j) : '';
        h += '<td style="padding:2px 7px;text-align:right;border-left:' + (j === 0 ? '2px solid var(--text)' : '0') + ';border-right:' + (j === r.length - 1 ? '2px solid var(--text)' : '0') + (bg ? ';background:' + bg : '') + '">' + nf(v, sc, opts.dec) + '</td>';
      });
      h += '</tr>';
    });
    return h + '</table></div>';
  };
  X.vec = function (v, opts) { return X.table(v.map(function (x) { return [x]; }), opts); };
  X.panel = function (ui) {
    var d = document.createElement('div');
    d.style.cssText = 'padding:10px 16px 12px;border-top:1px solid var(--border);font-size:15px;line-height:1.5;overflow-x:auto';
    ui.el.appendChild(d);
    return d;
  };
  X.fit = function (B, bb) {
    if (!B || !B.board) return;
    var r = B.board.canvasWidth || 600, s = B.board.canvasHeight || 400, l = bb[2] - bb[0], h = bb[1] - bb[3], b = bb.slice();
    if (h / l < s / r) { var nh = l * s / r, e = (nh - h) / 2; b[1] += e; b[3] -= e; }
    else { var nl = h * r / s, g = (nl - l) / 2; b[0] -= g; b[2] += g; }
    B.board.setBoundingBox(b, true);
  };
  X.HL = ['rgba(31,111,235,0.13)', 'rgba(232,89,12,0.14)', 'rgba(26,127,55,0.14)'];
})();
