/* Hoạt hình ch09 bài 1: lật ma trận qua đường chéo; det giữ nguyên. */
GeoAnim.register('ch09_lat', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var vals = [[1, 2, 3], [4, 5, 6]], d = 1.7, x0 = -2, y0 = 1.8, tiles = [], rows = [[], []];
    vals.forEach(function (r, i) { r.forEach(function (v, j) {
      var t = S.tex([x0 + j * d, y0 - i * d], String(v), { color: i ? K.orange : K.blue, size: 1.7 });
      tiles.push({ t: t, i: i, j: j }); rows[i].push(t);
    }); });
    var w = S.value(2 * d), h = S.value(d);
    function br(side) { return function () {
      var x = side < 0 ? x0 - 0.7 : x0 + w.s.v + 0.7, t = y0 + 0.7, b = y0 - h.s.v - 0.7;
      return [[x - side * 0.3, t], [x, t], [x, b], [x - side * 0.3, b]];
    }; }
    var bl = S.polyline(br(-1), { color: K.white }), bro = S.polyline(br(1), { color: K.white });
    var na = S.tex([0, 3.6], 'A\\quad (2\\times 3)', { size: 1.2 }), nt = S.tex([0, 3.6], 'A^T\\quad (3\\times 2)', { size: 1.2, color: K.yellow });
    var diag = [[-0.4, -0.22], [0.25, 0.75], [1.25, 1.75]].map(function (p) { return S.segment([x0 + p[0] * d, y0 - p[0] * d], [x0 + p[1] * d, y0 - p[1] * d], { color: K.yellow, width: 4 }); });   // chừa trống chỗ các chữ số
    var rule = S.tex([0, -4], '(A^T)_{ij} = a_{ji}', { size: 1.3, color: K.yellow });
    S.step('Đây là ma trận $A$ cỡ $2 \\times 3$. Dòng thứ nhất màu xanh, dòng thứ hai màu cam.',
      [S.create([bl, bro]), S.write(na), S.lag(tiles.map(function (o) { return S.fadeIn(o.t, { dur: 0.5 }); }), 0.12, 0.4)]);
    S.step('Kẻ <b>đường chéo chính</b>, đi qua các phần tử có số dòng bằng số cột: $a_{11} = 1$, $a_{22} = 5$.', [S.create(diag), S.indicate([tiles[0].t, tiles[4].t], { delay: 0.8 })]);
    S.step('Lật qua đường chéo ấy: phần tử ở dòng $i$, cột $j$ chuyển sang dòng $j$, cột $i$.',
      tiles.map(function (o) { return S.move(o.t, [x0 + o.i * d, y0 - o.j * d], { dur: 2 }); }).concat([S.set(w, { v: d }, { dur: 2 }), S.set(h, { v: 2 * d }, { dur: 2 }), S.fadeOut(na), S.fadeIn(nt, { delay: 1.6 })]), { wait: 0.6 });
    S.step('Được ma trận chuyển vị $A^T$ cỡ $3 \\times 2$: mỗi <b>dòng</b> cũ nay là một <b>cột</b>.', [S.indicate(rows[0]), S.indicate(rows[1], { delay: 1 }), S.write(rule, { delay: 0.6 })]);

    var O1 = [-6.4, -2.6], O2 = [1.2, -2.6];
    function para(O, u, v, color) {
      var a = [O[0] + u[0], O[1] + u[1]], b = [O[0] + v[0], O[1] + v[1]], s = [a[0] + v[0], a[1] + v[1]];
      return [S.polygon([O, a, s, b], { color: color, width: 2, fill: color, fillOpacity: 0.3 }), S.arrow(O, a, { color: color, width: 5 }), S.arrow(O, b, { color: color, width: 5 })];
    }
    var p1 = para(O1, [3, 1], [2, 2], K.blue), p2 = para(O2, [3, 2], [1, 2], K.orange);
    var m1 = S.tex([-3.9, 3.1], 'A=\\begin{bmatrix}3&2\\\\1&2\\end{bmatrix}', { color: K.blue, size: 1.2 });
    var m2 = S.tex([3.7, 3.1], 'A^T=\\begin{bmatrix}3&1\\\\2&2\\end{bmatrix}', { color: K.orange, size: 1.2 });
    var d1 = S.tex([-3.9, -3.9], '\\det A = 3\\cdot 2 - 2\\cdot 1 = 4', { color: K.blue });
    var d2 = S.tex([3.7, -3.9], '\\det A^T = 3\\cdot 2 - 1\\cdot 2 = 4', { color: K.orange });
    var eq = S.tex([0, 1.2], '\\det A^T = \\det A', { color: K.yellow, size: 1.3 });
    S.step('Với ma trận vuông, xét hình bình hành dựng trên hai cột. Bên trái là $A$, bên phải là $A^T$.',
      [S.fadeOut(tiles.map(function (o) { return o.t; }).concat([bl, bro, nt, diag, rule]), { dur: 0.6 }), S.write(m1, { delay: 0.6 }), S.write(m2, { delay: 0.6 }), S.create(p1, { delay: 1 }), S.create(p2, { delay: 1.4 })]);
    S.step('Hai hình có dạng khác nhau, nhưng diện tích có dấu lại bằng nhau: cùng bằng $4$.', [S.write(d1), S.write(d2, { delay: 0.8 })]);
    S.step('Đó là quy luật chung: <b>chuyển vị không làm đổi định thức</b>.', [S.write(eq), S.indicate(eq, { delay: 1.2 })], { wait: 1 });
  }
});
