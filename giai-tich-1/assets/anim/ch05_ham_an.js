/* Hoạt hình ch05 bài 2: đạo hàm hàm ẩn — tiếp tuyến của đường tròn x² + y² = 25 tại P(3; 4) */
GeoAnim.register('ch05_ham_an', {
  bbox: [-8.5, 6.25, 11.5, -6.25],
  build: function (S, K) {
    var phi0 = Math.atan2(4, 3);
    var phi = S.value(phi0);
    var px = function () { return 5 * Math.cos(phi.s.v); }, py = function () { return 5 * Math.sin(phi.s.v); };
    var circ = S.circle([0, 0], 5, { color: K.blue, width: 3 });
    var P = S.point(function () { return [px(), py()]; }, { color: K.orange, r: 6, label: 'P', labelDir: [0.5, 0.5] });
    var O = S.point([0, 0], { color: K.muted, r: 3 });
    var rad = S.segment([0, 0], function () { return [px(), py()]; }, { color: K.grey, dash: 6, width: 1.5 });
    var tan = S.line(function () { return [px(), py()]; }, function () { return [px() - Math.sin(phi.s.v), py() + Math.cos(phi.s.v)]; }, { color: K.yellow, width: 3 });
    var R1 = S.tex([6.2, 5.2], 'x^2 + y^2 = 25', { color: K.blue, size: 1, anchor: 'left' });
    var R2 = S.tex([6.2, 3.9], "\\dfrac{d}{dx}\\left(y^2\\right) = 2y\\,y'", { color: K.orange, size: 0.9, anchor: 'left' });
    var R3 = S.tex([6.2, 2.6], "2x + 2y\\,y' = 0", { color: K.white, size: 1, anchor: 'left' });
    var R4 = S.tex([6.2, 1.2], "y' = -\\dfrac{x}{y}", { color: K.yellow, size: 1.1, anchor: 'left' });
    var R5 = S.tex([6.2, -0.4], "y'(3;4) = -\\dfrac{3}{4}", { color: K.green, size: 1, anchor: 'left' });
    var R6 = S.tex([6.2, -2.2], function () {
      var x = px(), y = py();
      return Math.abs(y) < 0.08 ? "y' \\to \\infty\\ (\\text{thẳng đứng})" : "y' = -\\dfrac{" + S.fmt(x, 2) + '}{' + S.fmt(y, 2) + '} = ' + S.fmt(-x / y, 2);
    }, { color: K.green, size: 0.9, anchor: 'left' });
    var eq = S.tex([6.2, -4.2], '\\text{P chạy trên đường tròn}', { color: K.muted, size: 0.7, anchor: 'left' });

    S.step('Đường tròn $x^2 + y^2 = 25$ không phải đồ thị của một hàm $y = f(x)$, nhưng tại mỗi điểm nó vẫn có tiếp tuyến. Làm sao tìm hệ số góc?',
      [S.create(circ, { dur: 1.5 }), S.write(R1, { delay: 1 })]);
    S.step('Lấy điểm $P(3;4)$: thật vậy $3^2 + 4^2 = 25$. Cần tìm hệ số góc tiếp tuyến tại $P$.',
      [S.fadeIn([O, P]), S.create(rad, { delay: 0.4 })]);
    S.step('Coi $y$ là hàm của $x$ (gần $P$) rồi <b>đạo hàm hai vế theo $x$</b>. Với $y^2$, quy tắc dây chuyền cho $(y^2)\' = 2y \\cdot y\'$.',
      [S.write(R2)]);
    S.step('Phương trình sau khi đạo hàm hai vế: $2x + 2y\\,y\' = 0$.',
      [S.write(R3)]);
    S.step('Giải ra $y\'$: $y\' = -\\dfrac{x}{y}$. Chú ý kết quả phụ thuộc cả $x$ lẫn $y$.',
      [S.write(R4), S.indicate(R4, { delay: 1 })]);
    S.step('Tại $P(3;4)$: $y\' = -\\dfrac{3}{4}$. Tiếp tuyến vuông góc với bán kính $OP$ có hệ số góc $\\dfrac{4}{3}$, tích hai hệ số góc bằng $-1$, khớp với kết quả.',
      [S.write(R5), S.create(tan, { delay: 0.6 })]);
    S.step('Cho $P$ chạy quanh đường tròn: tiếp tuyến luôn có hệ số góc $-\\dfrac{x}{y}$. Ở đỉnh $(0;5)$ hệ số góc bằng $0$; ở $(5;0)$ tiếp tuyến thẳng đứng vì $y = 0$.',
      [S.fadeIn([R6, eq]), S.set(phi, { v: phi0 + 2 * Math.PI, dur: 9, ease: 'linear' })]);
    S.step('<b>Quy trình:</b> đạo hàm hai vế theo $x$, nhớ nhân $y\'$ mỗi khi đạo hàm một biểu thức chứa $y$, rồi giải phương trình tìm $y\'$.',
      [S.indicate([R3, R4], { dur: 1.2 })], { wait: 1.2 });
  }
});
