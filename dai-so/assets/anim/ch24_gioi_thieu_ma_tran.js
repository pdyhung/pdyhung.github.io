/* Hoạt hình ch24: ch24_gioi_thieu_ma_tran */
(function () {
GeoAnim.register('ch24_gioi_thieu_ma_tran', {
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


    var D = [[12, 8, 5, 9], [7, 10, 6, 4], [9, 5, 11, 8]];
    var Mt = mat(0.8, 0.5, D, K.white, { dx: 2, dy: 1.5, size: 1.15 });
    var heads = ['Toán', 'Văn', 'Anh', 'KH'].map(function (s, j) { return S.text([cpos(Mt, 0, j)[0], 3.6], s, { color: K.muted }); });
    var rlab = [0, 1, 2].map(function (i) { return S.text([Mt.cx - Mt.hx - 0.3, cpos(Mt, i, 0)[1]], 'Cửa hàng ' + (i + 1), { color: K.muted, anchor: 'right' }); });
    var nameA = S.tex([Mt.cx - Mt.hx - 0.7, Mt.cy], 'A =', { color: K.yellow, size: 1.2, anchor: 'right' });
    var rows = [0, 1, 2].map(function (i) { return rowBox(Mt, i, K.orange); });
    var cols = [0, 1, 2, 3].map(function (j) { return colBox(Mt, j, K.green); });
    var nr = S.tex([-6.3, 0.5], '3\\text{ hàng}', { color: K.orange, size: 1 });
    var nc = S.tex([0.8, 3.6], '4\\text{ cột}', { color: K.green, size: 1 });
    var size = S.tex([0.8, -2.9], 'A\\text{ cỡ }3 \\times 4', { color: K.yellow, size: 1.2 });
    var el = cellBox(Mt, 1, 2, K.yellow);
    var elt = S.tex([0.8, -3.9], 'a_{23} = ' + D[1][2] + '\\quad(\\text{hàng }2,\\ \\text{cột }3)', { color: K.yellow, size: 1.05 });
    var rb = rowBox(Mt, 0, K.blue), cb = colBox(Mt, 3, K.purple);
    var rt = S.tex([0.8, -2.9], '1 \\times 4:\\ \\text{ma trận hàng}', { color: K.blue, size: 1 });
    var ct = S.tex([0.8, -3.9], '3 \\times 1:\\ \\text{ma trận cột (cột 4)}', { color: K.purple, size: 1 });
    var gen = S.tex([0.8, -3.6], 'A = (a_{ij})_{m \\times n}', { color: K.yellow, size: 1.35 });

    S.step('Ba cửa hàng sách bán bốn loại sách. Mỗi <b>hàng</b> là một cửa hàng, mỗi <b>cột</b> là một loại sách; mỗi ô là số cuốn bán được.',
      [S.lag(S.fadeIn(heads.concat(rlab)), 0.1), S.lag(S.fadeIn(Mt.all, { scale: 0.3 }), 0.07, 0.5)]);
    S.step('Bỏ phần chữ, đặt bảng số trong ngoặc: ta có một <b>ma trận</b> $A$.',
      [S.fadeOut(heads.concat(rlab)), S.create(Mt.br, { dur: 1.2 }), S.write(nameA, { delay: 0.8 })]);
    S.step('Ma trận này có <b>3 hàng</b> (nằm ngang) và <b>4 cột</b> (thẳng đứng).',
      [S.lag(S.create(rows), 0.4), S.write(nr, { delay: 0.4 }), S.fadeIn(cols, { delay: 1.8 }), S.write(nc, { delay: 1.8 })]);
    S.step('Kích thước viết <b>số hàng nhân số cột</b>: $A$ là ma trận cỡ $3 \\times 4$, có $3 \\cdot 4 = 12$ phần tử.',
      [S.fadeOut(rows.concat(cols, [nr, nc])), S.write(size, { delay: 0.5 }), S.indicate(size, { delay: 1.5 })]);
    S.step('Mỗi số là một <b>phần tử</b>. Phần tử ở hàng $i$, cột $j$ ký hiệu $a_{ij}$; ví dụ $a_{23} = ' + D[1][2] + '$.',
      [S.create(el), S.write(elt, { delay: 0.6 })]);
    S.step('Ma trận chỉ có <b>một hàng</b> gọi là ma trận hàng; chỉ có <b>một cột</b> gọi là ma trận cột. Số hàng bằng số cột thì là ma trận <b>vuông</b>.',
      [S.fadeOut([el, elt, size]), S.create(rb), S.write(rt, { delay: 0.4 }), S.create(cb, { delay: 1.8 }), S.write(ct, { delay: 2.2 })]);
    S.step('Tổng kết: ma trận là bảng số chữ nhật $m \\times n$, phần tử $a_{ij}$ ở hàng $i$, cột $j$. Hai ma trận bằng nhau khi cùng cỡ và mọi phần tử tương ứng bằng nhau.',
      [S.fadeOut([rb, cb, rt, ct]), S.write(gen, { delay: 0.5 }), S.indicate(gen, { delay: 1.8 })]);

  }
});
})();
