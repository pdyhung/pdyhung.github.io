/* Hoạt hình ch06 bài 3: đa giác trên mặt phẳng tọa độ, chu vi, diện tích */
GeoAnim.register('ch06_da_giac_tren_mat_phang_toa_do', {
  bbox: [-3.5, 7, 8.5, -2],
  axes: true, grid: true, gridStep: 1,
  build: function (S, K) {
    var d = function (a, b) { return Math.abs(b - a); };
    /* hình chữ nhật ABCD */
    var P = [[-2, -1], [4, -1], [4, 3], [-2, 3]];
    var w = d(P[0][0], P[1][0]), h = d(P[1][1], P[2][1]);
    var pts = ['A', 'B', 'C', 'D'].map(function (n, i) {
      var dir = [[-0.35, -0.5], [0.35, -0.5], [0.35, 0.4], [-0.35, 0.4]][i];
      return S.point(P[i], { color: K.white, label: n, labelDir: dir });
    });
    var poly = S.polygon(P, { color: K.yellow, fill: K.yellow, fillOpacity: 0.12, width: 4 });
    var lw = S.tex([1, -1.8], 'AB = |4-(-2)| = ' + w, { color: K.blue });
    var lh = S.tex([4.3, 1], 'BC = ' + h, { color: K.green, anchor: 'left' });
    var sq = [];
    for (var i = 0; i < w; i++) for (var j = 0; j < h; j++)
      sq.push(S.polygon([[-2 + i, -1 + j], [-1 + i, -1 + j], [-1 + i, j], [-2 + i, j]], { color: K.yellow, fill: K.yellow, fillOpacity: 0.4, width: 1 }));
    var fa = S.tex([6, 5.7], 'S = ' + w + '\\cdot' + h + ' = ' + (w * h), { color: K.yellow, size: 1.15 });
    var fp = S.tex([6, 4.7], 'P = 2(' + w + '+' + h + ') = ' + (2 * (w + h)), { color: K.white, size: 1.15 });
    var rectGroup = [poly].concat(pts, [lw, lh, fa, fp]);
    /* tam giác */
    var T = [[1, 1], [7, 1], [3, 5]];
    var tb = d(T[0][0], T[1][0]), th = d(T[0][1], T[2][1]);
    var tpts = ['A', 'B', 'C'].map(function (n, i) {
      return S.point(T[i], { color: K.white, label: n, labelDir: [[-0.35, -0.5], [0.35, -0.5], [0, 0.5]][i] });
    });
    var tri = S.polygon(T, { color: K.yellow, fill: K.yellow, fillOpacity: 0.25, width: 4 });
    var box = S.polygon([[1, 1], [7, 1], [7, 5], [1, 5]], { color: K.grey, dash: 8, width: 2 });
    var hh = S.segment([3, 5], [3, 1], { color: K.green, dash: 7, width: 3 });
    var tbt = S.tex([4, 0.2], 'AB = ' + tb, { color: K.blue });
    var tht = S.tex([3.3, 3], 'h = ' + th, { color: K.green, anchor: 'left' });
    var ta = S.tex([5.6, 5.9], 'S = \\tfrac12 \\cdot ' + tb + '\\cdot ' + th + ' = ' + (tb * th / 2), { color: K.yellow, size: 1.15 });
    var triGroup = tpts.concat([tri, box, hh, tbt, tht, ta]);
    /* hình chữ L */
    var L = [[0, 0], [6, 0], [6, 2], [2, 2], [2, 5], [0, 5]];
    var lpts = L.map(function (p, i) { return S.point(p, { color: K.white, r: 4 }); });
    var Lp = S.polygon(L, { color: K.yellow, fill: K.yellow, fillOpacity: 0.12, width: 4 });
    var Lb = S.polygon([[0, 0], [6, 0], [6, 2], [0, 2]], { color: K.blue, fill: K.blue, fillOpacity: 0.35, width: 2 });
    var Lt = S.polygon([[0, 2], [2, 2], [2, 5], [0, 5]], { color: K.green, fill: K.green, fillOpacity: 0.35, width: 2 });
    var cut = S.segment([0, 2], [2, 2], { color: K.white, dash: 6, width: 2 });
    var lb = S.tex([4, 1], '6\\cdot 2 = 12', { color: K.blue });
    var lt = S.tex([1, 3.5], '2\\cdot 3 = 6', { color: K.green, size: 0.9 });
    var ls = S.tex([4.6, 6.6], 'S = 12 + 6 = 18', { color: K.yellow, size: 1.15 });
    var lp = S.tex([4.6, 5.7], 'P = 6+2+4+3+2+5 = 22', { color: K.white, size: 1 });
    var Lgroup = lpts.concat([Lp, Lb, Lt, cut, lb, lt, ls, lp]);

    S.step('Biết tọa độ các đỉnh $A(-2;-1)$, $B(4;-1)$, $C(4;3)$, $D(-2;3)$, ta đánh dấu từng điểm rồi nối theo thứ tự.',
      [S.lag(pts.map(function (p) { return S.create(p); }), 0.4), S.create(poly, { delay: 1.8, dur: 1.6 })]);
    S.step('$AB$ nằm ngang nên $AB = |4-(-2)| = 6$; $BC$ thẳng đứng nên $BC = |3-(-1)| = 4$. Đây là hình chữ nhật $6 \\times 4$.',
      [S.write(lw), S.write(lh, { delay: 1 })]);
    S.step('Lát hình bằng các ô vuông đơn vị: ' + w + ' cột, ' + h + ' hàng, tổng cộng ' + (w * h) + ' ô. Vậy diện tích $= 6 \\cdot 4 = 24$; đi một vòng quanh hình được chu vi $2(6+4) = 20$.',
      [S.lag(sq.map(function (s) { return S.fadeIn(s, { dur: 0.3 }); }), 0.08), S.write(fa, { delay: 3 }), S.write(fp, { delay: 3.8 })]);
    S.step('Chuyển sang tam giác $ABC$ với $A(1;1)$, $B(7;1)$, $C(3;5)$. Đáy $AB$ nằm ngang, dài $6$; chiều cao hạ từ $C$ xuống đường $y=1$ dài $|5-1| = 4$.',
      [S.fadeOut(rectGroup.concat(sq)), S.create(tpts, { delay: 0.8 }), S.create(tri, { delay: 1.2 }), S.create(hh, { delay: 2 }), S.write(tbt, { delay: 2.2 }), S.write(tht, { delay: 2.6 })]);
    S.step('Đặt tam giác vào hình chữ nhật $6 \\times 4$: nó chiếm đúng một nửa. Vậy $S = \\tfrac12 \\cdot 6 \\cdot 4 = 12$.',
      [S.create(box, { dur: 1.4 }), S.write(ta, { delay: 1.2 }), S.indicate(tri, { delay: 2 })]);
    S.step('Hình chữ L: các cạnh dài $6, 2, 4, 3, 2, 5$ nên chu vi là $22$. Để tính diện tích, ta cắt hình thành hai hình chữ nhật.',
      [S.fadeOut(triGroup), S.create(lpts, { delay: 0.8 }), S.create(Lp, { delay: 1, dur: 1.6 }), S.write(lp, { delay: 2.8 })]);
    S.step('Phần dưới $6 \\times 2 = 12$, phần trên $2 \\times 3 = 6$. Diện tích hình chữ L là $12 + 6 = 18$.',
      [S.create(cut), S.fadeIn(Lb, { delay: 0.6 }), S.fadeIn(Lt, { delay: 1.2 }), S.write(lb, { delay: 1.6 }), S.write(lt, { delay: 2.2 }), S.write(ls, { delay: 3 })]);
    S.step('Tóm lại: cạnh ngang/đứng có độ dài bằng hiệu tọa độ; hình chữ nhật $S = ab$, tam giác $S = \\tfrac12 \\cdot$ đáy $\\cdot$ cao; hình phức tạp thì chia nhỏ.',
      [S.indicate(ls, { dur: 1.3 }), S.indicate(lp, { delay: 1.4, dur: 1.3 })], { wait: 1.5 });
  }
});
