/* Hoạt hình ch24: ch24_ma_tran_bien_doi */
(function () {
GeoAnim.register('ch24_ma_tran_bien_doi', {
  bbox: [-8, 5, 8, -5], grid: true, axes: true,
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


    var M = [[2, -1], [1, 1]], vv = [1, 2];
    var t = S.value(0);
    function ap(x, y) { var s = t.s.v, a = 1 + s * (M[0][0] - 1), b = s * M[0][1], c = s * M[1][0], d = 1 + s * (M[1][1] - 1); return [a * x + b * y, c * x + d * y]; }
    var grid = [], k;
    for (k = -9; k <= 9; k++) {
      (function (k) {
        grid.push(S.polyline(function () { return [ap(k, -9), ap(k, 9)]; }, { color: K.blue, width: k === 0 ? 0 : 1.3 }));
        grid.push(S.polyline(function () { return [ap(-9, k), ap(9, k)]; }, { color: K.blue, width: k === 0 ? 0 : 1.3 }));
      })(k);
    }
    var ai = S.arrow([0, 0], function () { return ap(1, 0); }, { color: K.green, width: 4 });
    var aj = S.arrow([0, 0], function () { return ap(0, 1); }, { color: K.red, width: 4 });
    var li = S.tex(function () { var p = ap(1, 0); return [p[0] + 0.3, p[1] - 0.4]; }, '\\vec{i}', { color: K.green, size: 1.1 });
    var lj = S.tex(function () { var p = ap(0, 1); return [p[0] - 0.4, p[1] + 0.2]; }, '\\vec{j}', { color: K.red, size: 1.1 });
    var Mtx = S.tex([-5.6, 3.6], 'M = \\begin{pmatrix}' + colr(K.green, M[0][0]) + '&' + colr(K.red, M[0][1]) + '\\\\' + colr(K.green, M[1][0]) + '&' + colr(K.red, M[1][1]) + '\\end{pmatrix}', { size: 1.1 });
    var av = S.arrow([0, 0], function () { return ap(vv[0], vv[1]); }, { color: K.yellow, width: 4 });
    var lv = S.tex(function () { var p = ap(vv[0], vv[1]); return [p[0] + 0.5, p[1] + 0.2]; }, '\\vec{v}', { color: K.yellow, size: 1.1 });
    var comp = S.arrow(function () { return ap(1, 0); }, function () { return ap(vv[0], vv[1]); }, { color: K.red, width: 3, dash: 7 });
    var vtex = S.tex([5.6, 3.6], '\\vec{v} = 1\\vec{i} + 2\\vec{j}', { color: K.yellow, size: 1.05 });
    var img = M.map(function (r) { return r[0] * vv[0] + r[1] * vv[1]; });
    if (img[0] !== 0 || img[1] !== 3) throw new Error('Mv');
    var res = S.tex([0, -4.2], 'M\\vec{v} = 1\\begin{pmatrix}' + M[0][0] + '\\\\' + M[1][0] + '\\end{pmatrix} + 2\\begin{pmatrix}' + M[0][1] + '\\\\' + M[1][1] + '\\end{pmatrix} = \\begin{pmatrix}' + img[0] + '\\\\' + img[1] + '\\end{pmatrix}', { color: K.yellow, size: 1.05 });
    var sq = S.polygon(function () { return [ap(0, 0), ap(1, 0), ap(1, 1), ap(0, 1)]; }, { color: K.yellow, fill: K.yellow, fillOpacity: 0.3, width: 2 });
    var dt = M[0][0] * M[1][1] - M[0][1] * M[1][0];
    var dtex = S.tex([5.4, 3.6], '\\det M = 2\\cdot 1 - (-1)\\cdot 1 = ' + dt, { color: K.yellow, size: 1.0 });

    S.step('Một mặt phẳng với lưới tọa độ và hai vectơ cơ sở: $\\vec{i} = (1;\\,0)$ màu xanh lá, $\\vec{j} = (0;\\,1)$ màu đỏ.',
      [S.fadeIn(grid, { dur: 0.8 }), S.create([ai, aj], { delay: 0.5 }), S.write([li, lj], { delay: 1 })]);
    S.step('Một ma trận $M$ là một phép biến đổi mặt phẳng. Hãy nhớ hai cột: cột 1 sẽ là nơi $\\vec{i}$ đến, cột 2 là nơi $\\vec{j}$ đến.',
      [S.write(Mtx)]);
    S.step('Lấy vectơ $\\vec{v} = (1;\\,2)$. Ta viết $\\vec{v} = 1\\vec{i} + 2\\vec{j}$: đi $1$ bước theo $\\vec{i}$ rồi $2$ bước theo $\\vec{j}$.',
      [S.create(av), S.write(lv, { delay: 0.6 }), S.create(comp, { delay: 1 }), S.write(vtex, { delay: 1.4 })]);
    S.step('Áp dụng $M$: cả lưới bị kéo giãn, nhưng vẫn là những đường thẳng song song cách đều. $\\vec{i}$ và $\\vec{j}$ chạy tới đúng hai cột của $M$.',
      [S.set(t, { v: 1, dur: 3.2, ease: 'inOut' })]);
    S.step('$\\vec{v}$ vẫn là “$1$ bước theo $\\vec{i}$ mới và $2$ bước theo $\\vec{j}$ mới”. Vì vậy $M\\vec{v}$ là tổ hợp của hai cột.',
      [S.write(res, { dur: 2 }), S.indicate(av, { delay: 1.5 })]);
    S.step('Hình vuông đơn vị biến thành hình bình hành có diện tích $|\\det M| = ' + Math.abs(dt) + '$: định thức là hệ số nhân diện tích.',
      [S.fadeOut([comp, vtex, res]), S.fadeIn(sq, { delay: 0.4 }), S.write(dtex, { delay: 0.8 })]);
    S.step('Tổng kết: hai cột của ma trận chính là ảnh của $\\vec{i}$ và $\\vec{j}$. Biết hai cột là biết cả phép biến đổi.',
      [S.fadeOut([sq, dtex]), S.indicate(Mtx, { color: K.yellow })]);

  }
});
})();
