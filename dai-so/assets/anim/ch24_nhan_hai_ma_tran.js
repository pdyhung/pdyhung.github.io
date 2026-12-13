/* Hoạt hình ch24: ch24_nhan_hai_ma_tran */
(function () {
GeoAnim.register('ch24_nhan_hai_ma_tran', {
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


    var Q = [[30, 12], [25, 18]], p = [[15], [20]], Rv = mmul(Q, p);
    var A = [[1, 2], [3, 4]], B = [[5, 6], [7, 8]], C = mmul(A, B);
    if (JSON.stringify(Rv) !== '[[690],[735]]' || JSON.stringify(C) !== '[[19,22],[43,50]]') throw new Error('mul');
    var cy = 0.9;
    /* giai đoạn 1: doanh thu */
    var Mq = mat(-5.0, cy, Q, K.blue, { dx: 1.6 }), Mp = mat(-1.6, cy, p, K.green, { dx: 1.5 }), Mrv = mat(2.4, cy, Rv, K.yellow, { dx: 1.8 });
    var e1 = S.tex([0.4, cy], '=', { size: 1.4 });
    var lq = S.text([-5.0, 3.2], 'Số bánh bán (2 ngày)', { color: K.blue, size: 0.95 }), lp = S.text([-1.6, 3.2], 'Giá', { color: K.green, size: 0.95 }), lr = S.text([2.4, 3.2], 'Doanh thu', { color: K.yellow, size: 0.95 });
    var rq = [rowBox(Mq, 0, K.orange), rowBox(Mq, 1, K.orange)], cp = colBox(Mp, 0, K.orange);
    function fq(i) { return Q[i][0] + '\\cdot' + p[0][0] + ' + ' + Q[i][1] + '\\cdot' + p[1][0] + ' = ' + Rv[i][0]; }
    var f1 = S.tex([0.5, -3.0], fq(0), { color: K.yellow, size: 1.25 }), f2 = S.tex([0.5, -3.0], fq(1), { color: K.yellow, size: 1.25 });
    var dimt = S.tex([0.5, -4.1], '(2 \\times 2)\\,(2 \\times 1) = (2 \\times 1)', { color: K.white, size: 1.1 });
    /* giai đoạn 2: tổng quát */
    var Ma = mat(-5.3, cy, A, K.blue), Mb = mat(-1.0, cy, B, K.green), Mc = mat(3.9, cy, C, K.yellow);
    var dot = S.tex([-3.15, cy], '\\cdot', { size: 1.5 }), e2 = S.tex([1.4, cy], '=', { size: 1.5 });
    var nA = S.tex([-5.3, 3.1], 'A', { color: K.blue, size: 1.2 }), nB = S.tex([-1.0, 3.1], 'B', { color: K.green, size: 1.2 }), nC = S.tex([3.9, 3.1], 'AB', { color: K.yellow, size: 1.2 });
    var rA = [rowBox(Ma, 0, K.orange), rowBox(Ma, 1, K.orange)], cB = [colBox(Mb, 0, K.orange), colBox(Mb, 1, K.orange)];
    function fc(i, j) { return A[i][0] + '\\cdot' + B[0][j] + ' + ' + A[i][1] + '\\cdot' + B[1][j] + ' = ' + C[i][j]; }
    var g = [[S.tex([0.5, -3.0], fc(0, 0), { color: K.yellow, size: 1.25 }), S.tex([0.5, -3.0], fc(0, 1), { color: K.yellow, size: 1.25 })], [S.tex([0.5, -3.0], fc(1, 0), { color: K.yellow, size: 1.25 }), S.tex([0.5, -3.0], fc(1, 1), { color: K.yellow, size: 1.25 })]];
    var cbx = [[cellBox(Mc, 0, 0, K.yellow), cellBox(Mc, 0, 1, K.yellow)], [cellBox(Mc, 1, 0, K.yellow), cellBox(Mc, 1, 1, K.yellow)]];
    var gen = S.tex([0.5, -4.2], 'c_{ij} = a_{i1}b_{1j} + a_{i2}b_{2j} + \\cdots', { color: K.yellow, size: 1.2 });
    var dim2 = S.tex([0.5, -3.0], '(m \\times n)(n \\times p) = (m \\times p)', { color: K.white, size: 1.2 });

    S.step('Một quán bán hai loại bánh với giá $15$ và $20$ nghìn đồng. Hai ngày bán lần lượt $30$, $12$ cái và $25$, $18$ cái. Ta xếp số bánh thành ma trận, giá thành một cột.',
      [S.fadeIn([lq, lp]), S.create(Mq.br.concat(Mp.br)), S.fadeIn(Mq.all.concat(Mp.all), { scale: 0.3, delay: 0.4 })]);
    S.step('Doanh thu ngày 1: lấy <b>dòng 1</b> nhân từng số với <b>cột giá</b> rồi cộng lại.',
      [S.write(e1), S.fadeIn(lr), S.create(Mrv.br), S.create([rq[0], cp], { delay: 0.4 }), S.write(f1, { delay: 0.8 }), S.fadeIn(Mrv.cells[0][0], { delay: 1.6, scale: 0.3 })]);
    S.step('Ngày 2 làm tương tự với dòng 2: ta được cột doanh thu $\\binom{' + Rv[0][0] + '}{' + Rv[1][0] + '}$.',
      [S.fadeOut([rq[0], f1]), S.create(rq[1]), S.write(f2, { delay: 0.4 }), S.fadeIn(Mrv.cells[1][0], { delay: 1.2, scale: 0.3 })]);
    S.step('Điều kiện để nhân được: <b>số cột của ma trận trước bằng số hàng của ma trận sau</b> (ở đây cùng bằng $2$). Kết quả có số hàng của ma trận trước, số cột của ma trận sau.',
      [S.fadeOut([f2, rq[1]]), S.write(dimt, { delay: 0.3 }), S.indicate(dimt, { delay: 1.5 })]);
    S.step('Bây giờ nhân hai ma trận cấp 2: $A \\cdot B$. Kết quả $AB$ cũng cỡ $2 \\times 2$.',
      [S.fadeOut([lq, lp, lr, e1, dimt, cp, Mq.br, Mq.all, Mp.br, Mp.all, Mrv.br, Mrv.all].flat()), S.create(Ma.br.concat(Mb.br, Mc.br), { delay: 0.6 }), S.fadeIn(Ma.all.concat(Mb.all), { scale: 0.3, delay: 0.8 }), S.write([dot, e2, nA, nB, nC], { delay: 1 })]);
    S.step('Ô trên-trái của $AB$: <b>dòng 1 của $A$</b> với <b>cột 1 của $B$</b>.',
      [S.create([rA[0], cB[0]]), S.write(g[0][0], { delay: 0.5 }), S.create(cbx[0][0], { delay: 1.4 }), S.fadeIn(Mc.cells[0][0], { delay: 1.6, scale: 0.3 })]);
    S.step('Ô trên-phải: dòng 1 của $A$ với <b>cột 2</b> của $B$.',
      [S.fadeOut([cB[0], g[0][0]]), S.create(cB[1]), S.write(g[0][1], { delay: 0.5 }), S.create(cbx[0][1], { delay: 1.4 }), S.fadeIn(Mc.cells[0][1], { delay: 1.6, scale: 0.3 })]);
    S.step('Hàng dưới: <b>dòng 2</b> của $A$ lần lượt với cột 1 rồi cột 2 của $B$.',
      [S.fadeOut([rA[0], cB[1], g[0][1]]), S.create([rA[1], cB[0]]), S.write(g[1][0], { delay: 0.5 }), S.create(cbx[1][0], { delay: 1.4 }), S.fadeIn(Mc.cells[1][0], { delay: 1.6, scale: 0.3 }),
       S.fadeOut([cB[0], g[1][0]], { delay: 2.6 }), S.create(cB[1], { delay: 2.8 }), S.write(g[1][1], { delay: 3.2 }), S.create(cbx[1][1], { delay: 4 }), S.fadeIn(Mc.cells[1][1], { delay: 4.2, scale: 0.3 })]);
    S.step('Tổng kết: $c_{ij}$ là tổng các tích của dòng $i$ của $A$ với cột $j$ của $B$; $(m \\times n)(n \\times p)$ cho ma trận $m \\times p$.',
      [S.fadeOut([rA[1], cB[1], g[1][1], cbx[0][0], cbx[0][1], cbx[1][0], cbx[1][1]].flat()), S.write(gen, { delay: 0.4 }), S.write(dim2, { delay: 1 }), S.indicate(gen, { delay: 2 })]);

  }
});
})();
