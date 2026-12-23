/* Hoạt hình ch08 bài 6: đưa ma trận 4 × 4 về tam giác trên rồi nhân đường chéo. */
GeoAnim.register('ch08_tam_giac', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var W = window.CH08A, P = [-3, 0.8], o = { dx: 1.3, dy: 1.15, size: 1.2 };
    var states = [
      [[1, 2, 0, 1], [2, 5, 1, 1], [0, 1, 3, 2], [1, 2, 1, 4]],
      [[1, 2, 0, 1], [0, 1, 1, -1], [0, 1, 3, 2], [0, 0, 1, 3]],
      [[1, 2, 0, 1], [0, 1, 1, -1], [0, 0, 2, 3], [0, 0, 1, 3]],
      [[1, 2, 0, 1], [0, 1, 1, -1], [0, 0, 2, 3], [0, 0, 0, '\\tfrac32']]
    ].map(function (M) { return W.mat(S, K, P, M, o); });
    var m0 = states[0], m1 = states[1], m2 = states[2], m3 = states[3];
    var ops = [S.tex([4, 2.6], 'd_2 \\to d_2 - 2d_1,\\ \\ d_4 \\to d_4 - d_1', { color: K.yellow }), S.tex([4, 1.4], 'd_3 \\to d_3 - d_2', { color: K.yellow }), S.tex([4, 0.2], 'd_4 \\to d_4 - \\tfrac12 d_3', { color: K.yellow })];
    var keep = S.tex([4, -1.2], '\\text{không phép nào đổi } \\det', { color: K.muted });
    var diag = [0, 1, 2, 3].map(function (i) { return m3.box(i, i, i, i, { color: K.green, fill: K.green }); });
    var low = S.polygon((function () {
      function p(i, j, sx, sy) { var c = m3.at(i, j); return [c[0] + sx * 0.6, c[1] + sy * 0.52]; }
      return [p(1, 0, -1, 1), p(1, 0, 1, 1), p(2, 1, -1, 1), p(2, 1, 1, 1), p(3, 2, -1, 1), p(3, 2, 1, 1), p(3, 2, 1, -1), p(3, 0, -1, -1)];
    })(), { color: K.grey, fill: K.grey, fillOpacity: 0.18, width: 1 });
    var res = S.tex([0, -3.8], '\\det A = 1 \\cdot 1 \\cdot 2 \\cdot \\tfrac32 = 3', { color: K.green, size: 1.4 });

    S.step('Muốn tính định thức $4 \\times 4$, khai triển thì dài. Ta khử về dạng tam giác.', [S.create(m0.all)]);
    S.step('Dùng dòng 1 khử cột 1.', [S.write(ops[0]), S.fadeOut(m0.all, { delay: 1 }), S.fadeIn(m1.all, { delay: 1.5 })]);
    S.step('Dùng dòng 2 khử cột 2.', [S.write(ops[1]), S.fadeOut(m1.all, { delay: 0.8 }), S.fadeIn(m2.all, { delay: 1.3 })]);
    S.step('Dùng dòng 3 khử cột 3. Mọi số dưới đường chéo đã bằng $0$.', [S.write(ops[2]), S.fadeOut(m2.all, { delay: 0.8 }), S.fadeIn(m3.all, { delay: 1.3 }), S.create(low, { delay: 1.9 })]);
    S.step('Cả ba bước đều là cộng bội dòng này vào dòng khác, nên định thức không đổi.', [S.write(keep)]);
    S.step('Với ma trận tam giác, định thức là <b>tích các phần tử trên đường chéo chính</b>.', [S.lag(diag.map(function (b) { return S.create(b, { dur: 0.5 }); }), 0.4), S.write(res, { delay: 1.8 })], { wait: 1 });
  }
});
