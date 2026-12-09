/* Hoạt hình ch09: định lý Pythagore — 9 + 16 ô vuông lấp đầy hình vuông trên cạnh huyền */
GeoAnim.register('ch09_pythagore', {
  bbox: [-4.6, 7.8, 13.6, -4.8],
  build: function (S, K) {
    var C = [0, 0], B = [0, 3], A = [4, 0];
    var tri = S.polygon([C, A, B], { color: K.white, fill: K.white, fillOpacity: 0.12, width: 3 });
    var right = S.angle(A, C, B, { right: true, r: 0.55, color: K.white, width: 2 });
    var la = S.tex([0.2, 1.45], 'a = 3', { color: K.blue, size: 0.85, anchor: 'left' });
    var lb = S.tex([2.1, 0.35], 'b = 4', { color: K.green, size: 0.85 });
    var lc = S.tex([1.95, 1.25], 'c', { color: K.yellow, size: 0.9 });
    var sqA = S.polygon([[0, 0], [0, 3], [-3, 3], [-3, 0]], { color: K.blue, fill: K.blue, fillOpacity: 0.15 });
    var sqB = S.polygon([[0, 0], [4, 0], [4, -4], [0, -4]], { color: K.green, fill: K.green, fillOpacity: 0.15 });
    var u = [(B[0] - A[0]) / 5, (B[1] - A[1]) / 5], v = [0.6, 0.8];
    var sqC = S.polygon([A, B, [3, 7], [7, 4]], { color: K.yellow, fill: K.yellow, fillOpacity: 0.08 });
    function cellC(i, j) {
      var o = [A[0] + i * u[0] + j * v[0], A[1] + i * u[1] + j * v[1]];
      return [o, [o[0] + u[0], o[1] + u[1]], [o[0] + u[0] + v[0], o[1] + u[1] + v[1]], [o[0] + v[0], o[1] + v[1]]];
    }
    function cell(x, y) { return [[x, y], [x + 1, y], [x + 1, y + 1], [x, y + 1]]; }
    var cellsA = [], cellsB = [], k;
    for (k = 0; k < 9; k++) cellsA.push(S.polygon(cell(-3 + k % 3, Math.floor(k / 3)), { color: K.blue, fill: K.blue, fillOpacity: 0.55, width: 1.5 }));
    for (k = 0; k < 16; k++) cellsB.push(S.polygon(cell(k % 4, -4 + Math.floor(k / 4)), { color: K.green, fill: K.green, fillOpacity: 0.55, width: 1.5 }));
    var nA = S.tex([-1.5, 1.5], 'a^2 = 9', { color: K.white, size: 1.1 });
    var nB = S.tex([2, -2], 'b^2 = 16', { color: K.white, size: 1.1 });
    var eq1 = S.tex([10.3, 3.4], 'a^2 + b^2 = c^2', { size: 1.6, color: K.yellow });
    var eq2 = S.tex([10.3, 1.9], '9 + 16 = 25 = 5^2', { size: 1.15 });
    var eq3 = S.tex([10.3, 0.6], '\\Rightarrow\\; c = 5', { size: 1.15, color: K.yellow });

    S.step('Một <b>tam giác vuông</b>: hai cạnh góc vuông $a$, $b$ và cạnh huyền $c$ nằm đối diện góc vuông.',
      [S.create(tri, { dur: 1.5 }), S.create(right, { delay: 1 }), S.lag([S.write(la), S.write(lb), S.write(lc)], 0.3)]);
    S.step('Trên mỗi cạnh, ta dựng một hình vuông ra phía ngoài tam giác.',
      S.lag([S.create(sqA), S.create(sqB), S.create(sqC)], 0.5));
    S.step('Hình vuông dựng trên cạnh $a = 3$ gồm $3 \\times 3 = 9$ ô vuông đơn vị.',
      [S.lag(S.fadeIn(cellsA, { scale: 0.2, dur: 0.5 }), 0.08), S.write(nA, { delay: 0.8 })]);
    S.step('Hình vuông dựng trên cạnh $b = 4$ gồm $4 \\times 4 = 16$ ô.',
      [S.lag(S.fadeIn(cellsB, { scale: 0.2, dur: 0.5 }), 0.06), S.write(nB, { delay: 0.9 })]);
    var moves = [];
    cellsA.forEach(function (m, i) { moves.push(S.transform(m, cellC(i % 3, Math.floor(i / 3)), { dur: 1.6 })); });
    cellsB.forEach(function (m, i) {
      var r = Math.floor(i / 4), c = i % 4;
      // 16 ô còn lại: phủ phần hình vuông lớn ngoài khối 3×3 đã chiếm
      var slots = []; for (var j = 0; j < 5; j++) for (var q = 0; q < 5; q++) if (!(q < 3 && j < 3)) slots.push([q, j]);
      var sl = slots[r * 4 + c];
      moves.push(S.transform(m, cellC(sl[0], sl[1]), { dur: 1.6 }));
    });
    S.step('Giờ hãy chuyển cả $9 + 16$ ô sang hình vuông dựng trên cạnh huyền…',
      [S.fadeOut([nA, nB], { dur: 0.4 }), S.lag(moves, 0.07)], { wait: 0.6 });
    S.step('…chúng lấp <b>vừa khít</b>! Diện tích hình vuông trên cạnh huyền bằng tổng diện tích hai hình vuông kia.',
      [S.indicate(sqC, { dur: 1.2 }), S.write(eq1, { delay: 0.4 })]);
    S.step('Với tam giác này: $9 + 16 = 25 = 5^2$, nên cạnh huyền $c = 5$.',
      [S.write(eq2), S.write(eq3, { delay: 0.9 }), S.retex(lc, 'c = 5', { delay: 1.2 })]);
    S.step('<b>Định lý Pythagore:</b> trong mọi tam giác vuông, $a^2 + b^2 = c^2$ — bình phương cạnh huyền bằng tổng bình phương hai cạnh góc vuông.',
      [S.indicate(eq1, { dur: 1.2 })], { wait: 1.5 });
  }
});
