/* Hoạt hình ch24: ch24_dinh_thuc_cap_3 */
(function () {
GeoAnim.register('ch24_dinh_thuc_cap_3', {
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


    var M3 = [[1, 2, 3], [0, 1, 4], [5, 6, 0]];
    function d2(a, b, c, d) { return a * d - b * c; }
    var minors = [d2(1, 4, 6, 0), d2(0, 4, 5, 0), d2(0, 1, 5, 6)];       /* -24, -20, -5 */
    var cof = [[-24, 18, 5], [20, -15, -4], [-5, 4, 1]];                   /* kiểm tra bằng ma trận phụ hợp */
    var sign = [1, -1, 1];
    var cf0 = minors.map(function (m, j) { return sign[j] * m; });
    var det = M3[0][0] * cf0[0] + M3[0][1] * cf0[1] + M3[0][2] * cf0[2];
    var cofM = [[-24, 20, -5], [18, -15, 4], [5, -4, 1]];               /* ma trận phần bù đại số (C_ij) */
    var adj = cofM[0].map(function (_, j) { return cofM.map(function (r) { return r[j]; }); });
    if (minors.join() !== '-24,-20,-5' || cf0.join() !== '-24,20,-5' || det !== 1 || JSON.stringify(adj) !== JSON.stringify(cof)) throw new Error('cap3');
    var Mt = mat(-4.6, 1.6, M3, K.white, { dx: 1.35, dy: 1.0, size: 1.1 });
    var nameA = S.tex([-4.6, 3.8], 'A', { color: K.yellow, size: 1.2 });
    var rb = rowBox(Mt, 0, K.orange);
    var cb = [0, 1, 2].map(function (j) { return colBox(Mt, j, K.red); });
    var mt = [[1, 4, 6, 0], [0, 4, 5, 0], [0, 1, 5, 6]].map(function (q, j) {
      return S.tex([3.6, 2.6], 'M_{1' + (j + 1) + '} = \\begin{vmatrix}' + q[0] + '&' + q[1] + '\\\\' + q[2] + '&' + q[3] + '\\end{vmatrix} = ' + minors[j], { color: K.blue, size: 1.1 });
    });
    var sg = [0, 1, 2].map(function (j) { return S.tex([3.6, 1.0], 'C_{1' + (j + 1) + '} = ' + (sign[j] < 0 ? '-' : '+') + '(' + minors[j] + ') = ' + cf0[j], { color: K.green, size: 1.1 }); });
    var fd = S.tex([-4.3, -1.4], '\\det A = ' + M3[0][0] + '\\cdot(' + cf0[0] + ')', { color: K.yellow, size: 1.0 });
    var fd2 = S.tex([-4.3, -1.4], '\\det A = ' + M3[0][0] + '\\cdot(' + cf0[0] + ') + ' + M3[0][1] + '\\cdot ' + cf0[1], { color: K.yellow, size: 1.0 });
    var fd3 = S.tex([-4.3, -1.4], '\\det A = ' + M3[0][0] + '\\cdot(' + cf0[0] + ') + ' + M3[0][1] + '\\cdot ' + cf0[1] + ' + ' + M3[0][2] + '\\cdot(' + cf0[2] + ')', { color: K.yellow, size: 0.78 });
    var fd4 = S.tex([-4.6, -2.8], '= ' + M3[0][0] * cf0[0] + ' + ' + M3[0][1] * cf0[1] + ' - ' + Math.abs(M3[0][2] * cf0[2]) + ' = ' + det, { color: K.yellow, size: 1.2 });
    var tC = S.tex([3.4, 3.0], 'C = (C_{ij}) = ' + pmx(cofM), { color: K.green, size: 0.95 });
    var tAdj = S.tex([3.4, 0.0], '\\operatorname{adj}A = C^{T} = ' + pmx(adj), { color: K.blue, size: 0.95 });
    var tInv = S.tex([3.4, -3.0], 'A^{-1} = \\dfrac{1}{' + det + '}\\operatorname{adj}A = ' + pmx(adj), { color: K.yellow, size: 0.95 });

    S.step('Ma trận cấp $3$ này có $\\det A$ ta chưa biết. Cách tính: “gỡ” nó thành các định thức cấp $2$ bằng cách khai triển theo <b>hàng 1</b>.',
      [S.write(nameA), S.create(Mt.br), S.fadeIn(Mt.all, { scale: 0.3, delay: 0.4 }), S.create(rb, { delay: 1.2 })]);
    S.step('Lấy $a_{11} = 1$: bỏ hàng 1 và cột 1, còn lại định thức cấp $2$ là $M_{11} = ' + minors[0] + '$. Dấu của vị trí $(1,1)$ là $+$.',
      [S.create(cb[0]), S.write(mt[0], { delay: 0.6 }), S.write(sg[0], { delay: 1.6 }), S.write(fd, { delay: 2.4 })]);
    S.step('Lấy $a_{12} = 2$: bỏ hàng 1 và cột 2, $M_{12} = ' + minors[1] + '$. Vị trí $(1,2)$ mang dấu $-$ nên $C_{12} = ' + cf0[1] + '$.',
      [S.fadeOut([cb[0], mt[0], sg[0]]), S.create(cb[1], { delay: 0.3 }), S.write(mt[1], { delay: 0.6 }), S.write(sg[1], { delay: 1.6 }), S.fadeOut(fd), S.fadeIn(fd2, { delay: 2.4 })]);

    S.step('Lấy $a_{13} = 3$: bỏ hàng 1 và cột 3, $M_{13} = ' + minors[2] + '$. Vị trí $(1,3)$ mang dấu $+$.',
      [S.fadeOut([cb[1], mt[1], sg[1], fd2]), S.create(cb[2], { delay: 0.3 }), S.write(mt[2], { delay: 0.6 }), S.write(sg[2], { delay: 1.6 }), S.write(fd3, { delay: 2.4 })]);
    S.step('Cộng ba số hạng: $\\det A = ' + det + ' \\neq 0$, nên $A$ khả nghịch.',
      [S.fadeOut([cb[2], mt[2], sg[2], rb]), S.write(fd4, { delay: 0.4 }), S.indicate(fd4, { delay: 1.4 })]);
    S.step('Để tìm $A^{-1}$, lập ma trận các <b>phần bù đại số</b> $C_{ij} = (-1)^{i+j}M_{ij}$ của cả chín phần tử.',
      [S.write(tC, { dur: 2 })]);
    S.step('Chuyển vị $C$ (đổi hàng thành cột) được ma trận phụ hợp, rồi chia cho $\\det A = ' + det + '$: $A^{-1} = \\dfrac{1}{\\det A}\\operatorname{adj}A$.',
      [S.write(tAdj, { dur: 1.8 }), S.write(tInv, { dur: 1.8, delay: 2.4 }), S.indicate(tInv, { delay: 4.4 })]);

  }
});
})();
