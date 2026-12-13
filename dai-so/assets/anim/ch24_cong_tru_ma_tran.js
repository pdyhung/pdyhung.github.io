/* Hoạt hình ch24: ch24_cong_tru_ma_tran */
(function () {
GeoAnim.register('ch24_cong_tru_ma_tran', {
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


    var A = [[2, -1], [3, 4]], B = [[5, 0], [-2, 1]];
    var S1 = A.map(function (r, i) { return r.map(function (v, j) { return v + B[i][j]; }); });
    var S2 = A.map(function (r, i) { return r.map(function (v, j) { return v - B[i][j]; }); });
    var K2 = A.map(function (r) { return r.map(function (v) { return 2 * v; }); });
    if (JSON.stringify(S1) !== '[[7,-1],[1,5]]' || JSON.stringify(S2) !== '[[-3,-1],[5,3]]') throw new Error('sum');
    var cy = 1.2;
    var Ma = mat(-5.5, cy, A, K.blue), Mb = mat(-0.9, cy, B, K.green), Mr = mat(4.2, cy, S1, K.yellow);
    var plus = S.tex([-3.2, cy], '+', { size: 1.5 }), eqs = S.tex([1.5, cy], '=', { size: 1.5 });
    var na = S.tex([-5.5, cy + 2.3], 'A', { color: K.blue, size: 1.2 }), nb = S.tex([-0.9, cy + 2.3], 'B', { color: K.green, size: 1.2 });
    var sz = S.tex([-2.2, -2.4], '2 \\times 2\\ \\text{ và }\\ 2 \\times 2:\\ \\text{cùng cỡ, cộng được}', { color: K.muted, size: 0.95 });
    var hA = [], hB = [], hR = [];
    for (var i = 0; i < 2; i++) for (var j = 0; j < 2; j++) { hA.push(cellBox(Ma, i, j, K.blue)); hB.push(cellBox(Mb, i, j, K.green)); hR.push(cellBox(Mr, i, j, K.yellow)); }
        var fcell = [], ii, jj;
    for (ii = 0; ii < 2; ii++) for (jj = 0; jj < 2; jj++) fcell.push(S.tex([0.2, -3.2], A[ii][jj] + ' + ' + (B[ii][jj] < 0 ? '(' + B[ii][jj] + ')' : B[ii][jj]) + ' = ' + S1[ii][jj], { color: K.yellow, size: 1.15 }));
    /* nhân với số */
    var Mk = mat(4.2, cy, K2, K.orange);
    var kt = S.tex([1.5, cy], '2\\cdot A =', { size: 1.1, anchor: 'right' });
    var Md = mat(4.2, cy, S2, K.red);
    var bad = S.tex([0, 0], '(2 \\times 2) + (2 \\times 3)\\ \\text{ không xác định}', { color: K.red, size: 1.2 });
    var fin = S.tex([0, -3.7], 'A \\pm B:\\ \\text{cộng/trừ từng ô};\\qquad kA:\\ \\text{nhân từng ô với }k', { color: K.yellow, size: 1.0 });

    S.step('Hai ma trận $A$ và $B$ cùng cỡ $2 \\times 2$. Ta muốn gộp chúng lại: $A + B$.',
      [S.write([na, nb]), S.create(Ma.br.concat(Mb.br)), S.fadeIn(Ma.all.concat(Mb.all), { scale: 0.3 }), S.write(plus, { delay: 0.8 }), S.fadeIn(sz, { delay: 1.2 })]);
    S.step('Quy tắc: cộng <b>từng cặp phần tử cùng vị trí</b>. Ô trên-trái: $2 + 5 = 7$.',
      [S.fadeOut(sz), S.create([hA[0], hB[0]]), S.write(eqs), S.create(Mr.br), S.fadeIn(fcell[0], { delay: 0.4 }), S.fadeIn(Mr.cells[0][0], { delay: 1, scale: 0.3 })]);
    var rest = [];
    for (var k = 1; k < 4; k++) {
      var d = 0.5 + (k - 1) * 1.7;
      rest.push(S.fadeOut(fcell[k - 1], { delay: d - 0.1, dur: 0.3 }), S.create([hA[k], hB[k]], { delay: d, dur: 0.5 }), S.fadeIn(fcell[k], { delay: d + 0.3 }), S.fadeIn(Mr.cells[Math.floor(k / 2)][k % 2], { delay: d + 0.8, dur: 0.5, scale: 0.3 }));
    }
    S.step('Làm tương tự với các ô còn lại; kết quả cùng cỡ $2 \\times 2$.', rest);
    S.step('Phép <b>trừ</b> cũng từng ô một: $A - B$ có phần tử $a_{ij} - b_{ij}$, tức $A + (-1)B$.',
      [S.fadeOut(hA.concat(hB, [fcell[3]])), S.fadeOut(Mr.all, { dur: 0.5 }), S.retex(plus, '-'), S.fadeIn(Md.all, { delay: 0.6, scale: 0.3 })]);
    S.step('Nhân ma trận với một số $k$: nhân <b>mọi phần tử</b> với $k$. Với $k = 2$: $2A$.',
      [S.fadeOut([Mb.br, Mb.all, nb, plus, Md.all, Mr.br, eqs].flat(), { dur: 0.5 }), S.write(kt, { delay: 0.5 }), S.create(Mk.br, { delay: 0.5 }), S.lag(S.fadeIn(Mk.all, { scale: 0.3 }), 0.15, 1)]);
    S.step('Hai ma trận khác kích thước thì <b>không</b> cộng được, vì không ghép ô với ô.',
      [S.fadeOut([Ma.br, Ma.all, na, Mk.br, Mk.all, kt].flat(), { dur: 0.5 }), S.write(bad, { delay: 0.6 })]);
    S.step('Tổng kết: cộng, trừ <b>từng ô</b> (cùng cỡ); nhân với số thì nhân <b>từng ô</b> với số đó.',
      [S.fadeOut(bad), S.write(fin, { delay: 0.5 }), S.indicate(fin, { delay: 1.5 })]);

  }
});
})();
