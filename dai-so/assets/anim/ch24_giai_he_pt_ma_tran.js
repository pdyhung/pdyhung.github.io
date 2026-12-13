/* Hoạt hình ch24: ch24_giai_he_pt_ma_tran */
(function () {
GeoAnim.register('ch24_giai_he_pt_ma_tran', {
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


    var A = [[3, 4], [2, 3]], Bv = [[10], [7]];
    var detA = A[0][0] * A[1][1] - A[0][1] * A[1][0];
    var Ai = [[A[1][1], -A[0][1]], [-A[1][0], A[0][0]]].map(function (r) { return r.map(function (v) { return v / detA; }); });
    var X = mmul(Ai, Bv);
    if (detA !== 1 || X[0][0] !== 2 || X[1][0] !== 1) throw new Error('he');
    var G = function (x, y) { return [1.7 + 1.5 * x, -3.5 + 1.4 * y]; };
    function clip(a, b, c) {
      var xl = -0.4, xh = 3.6, yl = -0.3, yh = 3.4, pts = [], e = 1e-9;
      if (Math.abs(b) > e) [xl, xh].forEach(function (x) { var y = (c - a * x) / b; if (y >= yl - e && y <= yh + e) pts.push([x, y]); });
      if (Math.abs(a) > e) [yl, yh].forEach(function (y) { var x = (c - b * y) / a; if (x >= xl - e && x <= xh + e) pts.push([x, y]); });
      return [G.apply(null, pts[0]), G.apply(null, pts[pts.length - 1])];
    }
    var sys = S.tex([-4.3, 3.2], '\\begin{cases}' + colr(K.blue, '3x + 4y = 10') + '\\\\' + colr(K.green, '2x + 3y = 7') + '\\end{cases}', { size: 1.1 });
    var ax1 = S.arrow(G(-0.4, 0), G(3.8, 0), { color: K.grey, width: 2 }), ax2 = S.arrow(G(0, -0.3), G(0, 3.6), { color: K.grey, width: 2 });
    var l1 = S.polyline(clip(3, 4, 10), { color: K.blue, width: 3.5 }), l2 = S.polyline(clip(2, 3, 7), { color: K.green, width: 3.5 });
    var P = S.point(G(2, 1), { color: K.yellow, r: 7, label: '(2;\\,1)', labelDir: [0.9, 0.5] });
    var form = S.tex([-4.3, 0.3], pmx(A) + colr(K.yellow, pmx([['x'], ['y']])) + ' = ' + pmx(Bv), { size: 1.15 });
    var nm = S.tex([-4.3, -1.3], 'A\\,X = B', { color: K.yellow, size: 1.3 });
    var di = S.tex([-4.3, -2.4], '\\det A = 3\\cdot3 - 4\\cdot2 = ' + detA + ' \\neq 0', { color: K.white, size: 1.05 });
    var iv = S.tex([-4.3, -3.7], 'A^{-1} = ' + pmx(Ai), { color: K.blue, size: 1.1 });
    var sol = S.tex([-4.0, -2.4], 'X = A^{-1}B = ' + pmx(Ai) + pmx(Bv) + ' = ' + colr(K.yellow, pmx(X)), { size: 0.85 });
    var chk = S.tex([-4.3, -4.0], 'x = ' + X[0][0] + ',\\quad y = ' + X[1][0], { color: K.yellow, size: 1.3 });
    /* góc nhìn cột: x*u + y*v = w (ví dụ khác) */
    var V = function (x, y) { return [1.7 + 0.8 * x, -2.4 + 0.8 * y]; };
    var u = [1, 2], v = [3, -1], w = [5, 3];
    if (2 * u[0] + v[0] !== w[0] || 2 * u[1] + v[1] !== w[1]) throw new Error('combo');
    var au = S.arrow(V(0, 0), V(2 * u[0], 2 * u[1]), { color: K.blue, width: 4 });
    var av = S.arrow(V(2 * u[0], 2 * u[1]), V(w[0], w[1]), { color: K.green, width: 4 });
    var aw = S.arrow(V(0, 0), V(w[0], w[1]), { color: K.yellow, width: 4 });
    var tu = S.tex(V(0.5, 2.4), '2\\vec{u}', { color: K.blue, size: 1 }), tv = S.tex(V(4.0, 3.9), '1\\vec{v}', { color: K.green, size: 1 }), tw = S.tex(V(3.0, 0.9), '\\vec{w}', { color: K.yellow, size: 1.1 });
    var cmb = S.tex([-4.3, 3.2], 'x\\vec{u} + y\\vec{v} = \\vec{w}', { color: K.yellow, size: 1.2 });
    var vals = S.tex([-3.9, 1.5], '\\vec{u} = (1;\\,2),\\ \\vec{v} = (3;\\,-1),\\ \\vec{w} = (5;\\,3)', { color: K.white, size: 0.95 });
    var comb2 = S.tex([-4.3, -0.3], '2\\binom{1}{2} + 1\\binom{3}{-1} = \\binom{5}{3}', { color: K.yellow, size: 1.1 });
    var fin = S.tex([-4.3, -4.0], 'AX = B\\ \\Rightarrow\\ X = A^{-1}B', { color: K.yellow, size: 1.2 });

    S.step('Hai lần mua hàng: $3x + 4y = 10$ và $2x + 3y = 7$ ($x$, $y$ là giá hai món). Mỗi phương trình là một đường thẳng; giao điểm cho giá cần tìm.',
      [S.write(sys), S.create([ax1, ax2]), S.create(l1, { delay: 0.6 }), S.create(l2, { delay: 1.2 }), S.create(P, { delay: 2.2 })]);
    S.step('Gói cả hệ vào một phương trình ma trận: ma trận hệ số $A$, cột ẩn $X$, cột vế phải $B$, tức $AX = B$.',
      [S.write(form, { dur: 1.8 }), S.write(nm, { delay: 1.8 })]);
    S.step('Muốn “gỡ” $A$ ra khỏi $X$ ta cần $A^{-1}$. Nó tồn tại vì $\\det A = ' + detA + ' \\neq 0$, và tính được theo công thức cấp $2$.',
      [S.write(di), S.write(iv, { delay: 1.2 })]);
    S.step('Nhân $A^{-1}$ vào <b>bên trái</b> hai vế: $A^{-1}AX = IX = X$. Vậy $X = A^{-1}B$, tính bằng dòng nhân cột.',
      [S.fadeOut([di, iv]), S.write(sol, { dur: 2, delay: 0.4 })]);
    S.step('Kết quả $x = ' + X[0][0] + '$, $y = ' + X[1][0] + '$ trùng đúng với giao điểm của hai đường thẳng.',
      [S.write(chk), S.indicate([P, chk], { delay: 0.8 })]);
    S.step('Cách nhìn khác: <b>tổ hợp vectơ</b>. Với $\\vec{u} = (1;2)$, $\\vec{v} = (3;-1)$, $\\vec{w} = (5;3)$, giải $x\\vec{u} + y\\vec{v} = \\vec{w}$ là tìm số bước theo $\\vec{u}$ và $\\vec{v}$: đi $2$ lần $\\vec{u}$ rồi $1$ lần $\\vec{v}$.',
      [S.fadeOut([ax1, ax2, l1, l2, P, sol, chk, nm, sys, form].flat()), S.write(cmb, { delay: 0.6 }), S.create([au, av], { delay: 0.6 }), S.write([tu, tv], { delay: 1.4 }), S.create(aw, { delay: 2.2 }), S.write(tw, { delay: 2.6 }), S.write([vals, comb2], { delay: 3 })]);
    S.step('Tổng kết: hệ viết thành $AX = B$; khi $\\det A \\neq 0$ thì nghiệm duy nhất là $X = A^{-1}B$.',
      [S.write(fin), S.indicate(fin, { delay: 1.2 })]);

  }
});
})();
