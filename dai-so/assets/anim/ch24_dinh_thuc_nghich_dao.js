/* Hoạt hình ch24: ch24_dinh_thuc_nghich_dao */
(function () {
GeoAnim.register('ch24_dinh_thuc_nghich_dao', {
  bbox: [-3.5, 5, 12.5, -5], grid: true, axes: true,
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


    var A = [[3, 1], [1, 2]], Bm = [[2, 1], [4, 2]];
    var dA = A[0][0] * A[1][1] - A[0][1] * A[1][0], dB = Bm[0][0] * Bm[1][1] - Bm[0][1] * Bm[1][0];
    if (dA !== 5 || dB !== 0) throw new Error('det');
    var t = S.value(0), u = S.value(0);
    function ap(M, s, x, y) { return [(1 + s * (M[0][0] - 1)) * x + s * M[0][1] * y, s * M[1][0] * x + (1 + s * (M[1][1] - 1)) * y]; }
    function area(M, s) { return (1 + s * (M[0][0] - 1)) * (1 + s * (M[1][1] - 1)) - s * s * M[0][1] * M[1][0]; }
    var sq = S.polygon(function () { return [ap(A, t.s.v, 0, 0), ap(A, t.s.v, 1, 0), ap(A, t.s.v, 1, 1), ap(A, t.s.v, 0, 1)]; }, { color: K.yellow, fill: K.yellow, fillOpacity: 0.3, width: 3 });
    var ai = S.arrow([0, 0], function () { return ap(A, t.s.v, 1, 0); }, { color: K.green, width: 4 });
    var aj = S.arrow([0, 0], function () { return ap(A, t.s.v, 0, 1); }, { color: K.red, width: 4 });
    var sq2 = S.polygon(function () { return [ap(Bm, u.s.v, 0, 0), ap(Bm, u.s.v, 1, 0), ap(Bm, u.s.v, 1, 1), ap(Bm, u.s.v, 0, 1)]; }, { color: K.orange, fill: K.orange, fillOpacity: 0.3, width: 3 });
    var bi = S.arrow([0, 0], function () { return ap(Bm, u.s.v, 1, 0); }, { color: K.green, width: 4 });
    var bj = S.arrow([0, 0], function () { return ap(Bm, u.s.v, 0, 1); }, { color: K.red, width: 4 });
    var ar = S.tex([6, 3.9], function () { return '\\text{diện tích} = ' + S.fmt(area(A, t.s.v), 2); }, { color: K.yellow, size: 1.15, anchor: 'left' });
    var ar2 = S.tex([6, 3.9], function () { return '\\text{diện tích} = ' + S.fmt(Math.max(0, area(Bm, u.s.v)), 2); }, { color: K.orange, size: 1.15, anchor: 'left' });
    var mA = S.tex([6, 2.2], 'A = ' + pmx(A), { size: 1.1, anchor: 'left' });
    var dtx = S.tex([6, 0.7], '\\det A = ' + A[0][0] + '\\cdot' + A[1][1] + ' - ' + A[0][1] + '\\cdot' + A[1][0] + ' = ' + dA, { color: K.yellow, size: 1.1, anchor: 'left' });
    var inv = S.tex([6, -1.1], 'A^{-1} = \\dfrac{1}{' + dA + '}\\begin{pmatrix}' + A[1][1] + '&' + (-A[0][1]) + '\\\\' + (-A[1][0]) + '&' + A[0][0] + '\\end{pmatrix}', { color: K.blue, size: 1.1, anchor: 'left' });
    var chk = S.tex([6, -3.0], 'AA^{-1} = I', { color: K.white, size: 1.1, anchor: 'left' });
    var mB = S.tex([6, 2.2], 'B = ' + pmx(Bm), { color: K.orange, size: 1.1, anchor: 'left' });
    var dB0 = S.tex([6, 0.7], '\\det B = ' + Bm[0][0] + '\\cdot' + Bm[1][1] + ' - ' + Bm[0][1] + '\\cdot' + Bm[1][0] + ' = ' + dB, { color: K.orange, size: 1.1, anchor: 'left' });
    var why = S.text([6, -1.2], 'Mọi điểm bị dồn lên một đường thẳng: không thể hoàn tác.', { color: K.orange, size: 0.95, anchor: 'left' });
    var fin = S.tex([6, -3.4], '\\det \\neq 0 \\iff A^{-1}\\text{ tồn tại}', { color: K.yellow, size: 1.15, anchor: 'left' });

    S.step('Hình vuông đơn vị có cạnh là hai vectơ cơ sở $\\vec{i}$, $\\vec{j}$ và diện tích $1$.',
      [S.fadeIn(sq), S.create([ai, aj], { delay: 0.4 }), S.write(ar, { delay: 0.8 })]);
    S.step('Áp dụng ma trận $A$: hình vuông biến thành hình bình hành, diện tích tăng dần lên.',
      [S.write(mA), S.set(t, { v: 1, dur: 3, delay: 0.6, ease: 'inOut' })]);
    S.step('Diện tích mới chính là <b>định thức</b>: $\\det A = ad - bc = ' + dA + '$. Phép biến đổi phóng to diện tích ' + dA + ' lần.',
      [S.write(dtx, { dur: 1.6 }), S.indicate(sq, { delay: 1.6 })]);
    S.step('Muốn quay về hình vuông ban đầu ta dùng <b>ma trận nghịch đảo</b> $A^{-1}$: đảo ngược phép biến đổi, thu diện tích lại $' + dA + '$ lần.',
      [S.write(inv, { dur: 1.8 }), S.set(t, { v: 0, dur: 3, delay: 1.2, ease: 'inOut' }), S.write(chk, { delay: 4 })]);
    S.step('Thử ma trận $B$ có $\\det B = 0$: hai cột cùng phương. Hình vuông bị ép thành đoạn thẳng, diện tích bằng $0$.',
      [S.fadeOut([sq, ai, aj, ar, mA, dtx, inv, chk]), S.fadeIn([sq2, bi, bj], { delay: 0.6 }), S.write([mB, dB0, ar2], { delay: 0.8 }), S.set(u, { v: 1, dur: 3, delay: 1.8, ease: 'inOut' })]);
    S.step('Nhiều điểm bị dồn thành một điểm, không biết điểm ban đầu ở đâu: $B$ <b>không có</b> ma trận nghịch đảo.',
      [S.write(why), S.indicate(sq2)]);
    S.step('Tổng kết: ma trận cấp 2 có nghịch đảo khi và chỉ khi định thức $ad - bc \\neq 0$, và $A^{-1} = \\dfrac{1}{ad - bc}\\begin{pmatrix}d & -b\\\\ -c & a\\end{pmatrix}$.',
      [S.fadeOut([sq2, bi, bj, mB, dB0, ar2, why]), S.fadeIn([mA, inv], { delay: 0.3 }), S.write(fin, { delay: 0.6 }), S.indicate(fin, { delay: 1.8 })]);

  }
});
})();
