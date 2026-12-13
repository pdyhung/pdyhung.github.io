/* Hoạt hình ch24: ch24_ma_tran_bieu_dien_he_pt */
(function () {
GeoAnim.register('ch24_ma_tran_bieu_dien_he_pt', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
  function cpos(Mt, i, j) { return [Mt.cx + (j - (Mt.n - 1) / 2) * Mt.dx, Mt.cy + ((Mt.m - 1) / 2 - i) * Mt.dy]; }
  function mat(cx, cy, M, color, o) {
    o = o || {};
    var Mt = { cx: cx, cy: cy, m: M.length, n: M[0].length, dx: o.dx || 1.5, dy: o.dy || 1.1, cells: [], all: [] };
    var size = o.size || 1.1, hx = Mt.n * Mt.dx / 2, hy = Mt.m * Mt.dy / 2, i, j;
    for (i = 0; i < Mt.m; i++) { Mt.cells.push([]); for (j = 0; j < Mt.n; j++) { var t = S.tex(cpos(Mt, i, j), String(M[i][j]), { color: color, size: size }); Mt.cells[i].push(t); Mt.all.push(t); } }
    Mt.L = S.polyline([[cx - hx + 0.22, cy + hy], [cx - hx, cy + hy], [cx - hx, cy - hy], [cx - hx + 0.22, cy - hy]], { color: K.white, width: 3 });
    Mt.R = S.polyline([[cx + hx - 0.22, cy + hy], [cx + hx, cy + hy], [cx + hx, cy - hy], [cx + hx - 0.22, cy - hy]], { color: K.white, width: 3 });
    Mt.br = [Mt.L, Mt.R]; Mt.hx = hx; Mt.hy = hy;
    return Mt;
  }
  function box(x0, y0, x1, y1, color, op) { return S.polygon([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], { color: color, fill: color, fillOpacity: op || 0.2, width: 2 }); }
  function rowBox(Mt, i, color) { var y = Mt.cy + ((Mt.m - 1) / 2 - i) * Mt.dy; return box(Mt.cx - Mt.hx + 0.1, y - Mt.dy / 2 + 0.06, Mt.cx + Mt.hx - 0.1, y + Mt.dy / 2 - 0.06, color); }
  function colBox(Mt, j, color) { var x = Mt.cx + (j - (Mt.n - 1) / 2) * Mt.dx; return box(x - Mt.dx / 2 + 0.06, Mt.cy - Mt.hy + 0.05, x + Mt.dx / 2 - 0.06, Mt.cy + Mt.hy - 0.05, color); }
  function cellBox(Mt, i, j, color) { var p = cpos(Mt, i, j); return box(p[0] - Mt.dx / 2 + 0.1, p[1] - Mt.dy / 2 + 0.08, p[0] + Mt.dx / 2 - 0.1, p[1] + Mt.dy / 2 - 0.08, color, 0.3); }
  function pmx(A) { return '\\begin{pmatrix}' + A.map(function (r) { return r.join('&'); }).join('\\\\') + '\\end{pmatrix}'; }
  function mmul(A, B) { return A.map(function (r) { return B[0].map(function (_, j) { return r.reduce(function (s, v, k) { return s + v * B[k][j]; }, 0); }); }); }
  function colr(c, s) { return '\\textcolor{' + c + '}{' + s + '}'; }


    var G = function (x, y) { return [1.8 + 1.5 * x, -3.4 + 1.4 * y]; };
    function clip(a, b, c) {
      var xl = -0.5, xh = 3.7, yl = -0.4, yh = 3.6, pts = [], e = 1e-9;
      if (Math.abs(b) > e) [xl, xh].forEach(function (x) { var y = (c - a * x) / b; if (y >= yl - e && y <= yh + e) pts.push([x, y]); });
      if (Math.abs(a) > e) [yl, yh].forEach(function (y) { var x = (c - b * y) / a; if (x >= xl - e && x <= xh + e) pts.push([x, y]); });
      return [G.apply(null, pts[0]), G.apply(null, pts[pts.length - 1])];
    }
    /* hệ x + y = 3, 2x - y = 0 */
    var R1 = [1, 1, 3], R2 = [2, -1, 0];
    var R2b = [R2[0] - 2 * R1[0], R2[1] - 2 * R1[1], R2[2] - 2 * R1[2]];      /* 0, -3, -6 */
    var R2c = R2b.map(function (v) { return v / R2b[1]; });                     /* 0, 1, 2 */
    var R1b = [R1[0] - R2c[0], R1[1] - R2c[1], R1[2] - R2c[2]];                 /* 1, 0, 1 */
    if (R2b.join() !== '0,-3,-6' || R2c.join() !== '0,1,2' || R1b.join() !== '1,0,1') throw new Error('gauss');
    function aug(r1, r2) { return '\\left(\\begin{array}{cc|c}' + r1.join('&') + '\\\\' + r2.join('&') + '\\end{array}\\right)'; }
    function augc(r1, r2) { return '\\left(\\begin{array}{cc|c}' + r1.map(function (v) { return colr(K.blue, v); }).join('&') + '\\\\' + r2.map(function (v) { return colr(K.green, v); }).join('&') + '\\end{array}\\right)'; }
    var sys = S.tex([-4.3, 3.0], '\\begin{cases}' + colr(K.blue, 'x + y = 3') + '\\\\' + colr(K.green, '2x - y = 0') + '\\end{cases}', { size: 1.1 });
    var am = S.tex([-4.3, 0.3], augc(R1, R2), { size: 1.15 });
    var op = S.tex([-4.3, -2.2], 'R_2 \\to R_2 - 2R_1', { color: K.yellow, size: 1.05 });
    var ax1 = S.arrow(G(-0.5, 0), G(3.9, 0), { color: K.grey, width: 2 }), ax2 = S.arrow(G(0, -0.4), G(0, 3.8), { color: K.grey, width: 2 });
    var lx = S.tex(G(3.95, -0.35), 'x', { color: K.grey, size: 0.9 }), ly = S.tex(G(0.25, 3.8), 'y', { color: K.grey, size: 0.9 });
    var l1 = S.polyline(clip(1, 1, 3), { color: K.blue, width: 3.5 });
    var l2 = S.polyline(clip(2, -1, 0), { color: K.green, width: 3.5 });
    var P = S.point(G(1, 2), { color: K.yellow, r: 7, label: '(1;\\,2)', labelDir: [0.9, 0.5] });
    var ans = S.tex([-4.3, -3.6], 'x = 1,\\quad y = 2', { color: K.yellow, size: 1.3 });

    S.step('Một hệ hai phương trình: $x + y = 3$ và $2x - y = 0$. Mỗi phương trình là một đường thẳng; nghiệm là giao điểm của chúng.',
      [S.write(sys), S.create([ax1, ax2]), S.fadeIn([lx, ly]), S.create(l1, { delay: 0.8 }), S.create(l2, { delay: 1.4 })]);
    S.step('Chỉ giữ lại các <b>hệ số</b>: mỗi phương trình thành một dòng, vạch đứng ngăn cách vế phải. Đó là <b>ma trận mở rộng</b>.',
      [S.write(am, { dur: 1.6 })]);
    S.step('Phép biến đổi dòng 1: trừ dòng 2 đi 2 lần dòng 1. Dòng 2 thành $(0,\\ -3 \\mid -6)$, tức $-3y = -6$.',
      [S.write(op), S.retex(am, augc(R1, R2b), { delay: 1 }), S.transform(l2, clip(R2b[0], R2b[1], R2b[2]), { delay: 1, dur: 1.6 }), S.create(P, { delay: 2.4 })]);
    S.step('Phép biến đổi dòng 2: nhân dòng 2 với $-\\tfrac13$ để có $y = 2$. Đường thẳng không đổi, giao điểm vẫn nguyên chỗ.',
      [S.retex(op, 'R_2 \\to -\\tfrac13 R_2'), S.retex(am, augc(R1, R2c), { delay: 0.8 }), S.indicate(P, { delay: 1.5 })]);
    S.step('Phép biến đổi dòng 3: lấy dòng 1 trừ dòng 2 để triệt $y$ ở dòng 1. Được $x = 1$: đường thẳng thứ nhất dựng đứng.',
      [S.retex(op, 'R_1 \\to R_1 - R_2'), S.retex(am, augc(R1b, R2c), { delay: 0.8 }), S.transform(l1, clip(R1b[0], R1b[1], R1b[2]), { delay: 0.8, dur: 1.6 })]);
    S.step('Ma trận hệ số đã thành ma trận đơn vị, cột cuối cho ngay nghiệm: $x = 1$, $y = 2$.',
      [S.fadeOut(op), S.write(ans, { delay: 0.4 }), S.indicate([P, ans], { delay: 1.2 })]);
    S.step('Tổng kết: ba phép biến đổi dòng (đổi chỗ, nhân với số khác $0$, cộng bội của dòng khác) cho hệ tương đương — đường thẳng đổi nhưng giao điểm không đổi.',
      [S.indicate(am, { color: K.yellow })]);

  }
});
})();
