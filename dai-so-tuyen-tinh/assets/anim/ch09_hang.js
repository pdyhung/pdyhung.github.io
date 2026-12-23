/* Hoạt hình ch09 bài 4: hạng dòng bằng hạng cột; lật ma trận không đổi hạng. */
GeoAnim.register('ch09_hang', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var M = [[1, 0, 2], [0, 1, 3], [1, 1, 5]], d = 1.6, x0 = -5, y0 = 1.8, tiles = [];
    M.forEach(function (r, i) { r.forEach(function (v, j) { tiles.push({ t: S.tex([x0 + j * d, y0 - i * d], String(v), { size: 1.6 }), i: i, j: j }); }); });
    var all = tiles.map(function (o) { return o.t; });
    function pick(f) { return tiles.filter(f).map(function (o) { return o.t; }); }
    function box(x1, y1, x2, y2, c) { return S.polygon([[x1, y1], [x2, y1], [x2, y2], [x1, y2]], { color: c, fill: c, fillOpacity: 0.18 }); }
    var r = [0, 1].map(function (i) { return box(x0 - 0.6, y0 - i * d + 0.55, x0 + 2 * d + 0.6, y0 - i * d - 0.55, i ? K.orange : K.blue); });
    var c = [0, 1].map(function (j) { return box(x0 + j * d - 0.55, y0 + 0.6, x0 + j * d + 0.55, y0 - 2 * d - 0.6, j ? K.teal : K.green); });
    var name = S.tex([x0 + d, 3.6], 'A', { size: 1.4 }), name2 = S.tex([x0 + d, 3.6], 'A^T', { size: 1.4, color: K.yellow });
    var er = S.tex([3, 2], 'd_3 = d_1 + d_2', { size: 1.3 }), nr = S.tex([3, 0.9], '\\dim C(A^T) = 2', { size: 1.2, color: K.blue });
    var ec = S.tex([3, -0.8], '\\vec a_3 = 2\\vec a_1 + 3\\vec a_2', { size: 1.3 }), nc = S.tex([3, -1.9], '\\dim C(A) = 2', { size: 1.2, color: K.green });
    var res = S.tex([0, -3.9], '\\operatorname{rank}(A^T) = \\operatorname{rank}(A) = 2', { size: 1.3, color: K.yellow });
    S.step('Xét ma trận $3\\times 3$ này. Nó có bao nhiêu dòng độc lập? Bao nhiêu cột độc lập?', [S.write(name), S.lag(all.map(function (t) { return S.fadeIn(t, { dur: 0.4 }); }), 0.1, 0.3)]);
    S.step('Nhìn theo <b>dòng</b>: hai dòng đầu độc lập.', [S.create(r)]);
    S.step('Dòng ba là tổng của hai dòng đầu, nên không gian dòng chỉ có $2$ chiều.', [S.write(er), S.indicate(pick(function (o) { return o.i === 2; }), { delay: 0.5 }), S.write(nr, { delay: 1.2 })]);
    S.step('Nhìn theo <b>cột</b>: hai cột đầu độc lập.', [S.fadeOut(r), S.create(c, { delay: 0.5 })]);
    S.step('Cột ba bằng $2$ lần cột một cộng $3$ lần cột hai. Không gian cột cũng chỉ có $2$ chiều.', [S.write(ec), S.indicate(pick(function (o) { return o.j === 2; }), { delay: 0.5 }), S.write(nc, { delay: 1.2 })]);
    S.step('Chuyển vị: dòng thành cột, cột thành dòng. Hai con số chỉ <b>đổi vai</b> cho nhau.',
      tiles.map(function (o) { return S.move(o.t, [x0 + o.i * d, y0 - o.j * d], { dur: 2, delay: 0.5 }); }).concat([S.fadeOut(c.concat([er, ec, nr, nc, name]), { dur: 0.4 }), S.fadeIn(name2, { delay: 1.8 })]), { wait: 0.6 });
    S.step('Vì hạng dòng luôn bằng hạng cột (với mọi ma trận), ta có $\\operatorname{rank}(A^T) = \\operatorname{rank}(A)$.', [S.write(res), S.indicate(res, { delay: 1.3 })], { wait: 1 });
  }
});
