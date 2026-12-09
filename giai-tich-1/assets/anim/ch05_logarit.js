/* Hoạt hình ch05 bài 6: đạo hàm logarit của y = x^x */
GeoAnim.register('ch05_logarit', {
  bbox: [-1.6, 4.4, 6.4, -0.6], axes: true,
  build: function (S, K) {
    var y = function (x) { return Math.pow(x, x); }, dy = function (x) { return Math.pow(x, x) * (Math.log(x) + 1); };
    var xm = Math.exp(-1);
    var v = S.value(1);
    var gr = S.graph(y, 0.03, 2.0, { color: K.blue, width: 3 });
    var P = S.point(function () { return [v.s.v, y(v.s.v)]; }, { color: K.orange, r: 5 });
    var tg = S.segment(function () { var x = v.s.v, m = dy(x); return [x - 0.8, y(x) - 0.8 * m]; }, function () { var x = v.s.v, m = dy(x); return [x + 0.8, y(x) + 0.8 * m]; }, { color: K.yellow, width: 3 });
    var M = S.point([xm, y(xm)], { color: K.red, r: 6, label: 'M', labelDir: [0, -0.45] });
    var R1 = S.tex([2.5, 4.05], 'y = x^x', { color: K.blue, size: 1.1, anchor: 'left' });
    var R2 = S.tex([2.5, 3.1], '\\ln y = x \\ln x', { color: K.orange, size: 1, anchor: 'left' });
    var R3 = S.tex([2.5, 2.1], "\\dfrac{y'}{y} = \\ln x + 1", { color: K.green, size: 1, anchor: 'left' });
    var R4 = S.tex([2.5, 1.2], "y' = x^x\\,(\\ln x + 1)", { color: K.yellow, size: 1.05, anchor: 'left' });
    var R5 = S.tex([2.5, 0.4], "y' = 0 \\iff x = e^{-1} \\approx " + S.fmt(xm, 2), { color: K.red, size: 0.8, anchor: 'left' });
    var Rd = S.tex([2.5, -0.3], function () { return "x = " + S.fmt(v.s.v, 2) + ":\\ y' = " + S.fmt(dy(v.s.v), 2); }, { color: K.white, size: 0.75, anchor: 'left' });

    S.step('Hàm $y = x^x$ có $x$ ở <b>cả cơ số lẫn số mũ</b>. Quy tắc $(x^n)\'$ và $(a^x)\'$ đều không áp dụng trực tiếp được.',
      [S.create(gr, { dur: 1.6 }), S.write(R1, { delay: 0.6 })]);
    S.step('Lấy logarit tự nhiên hai vế: $\\ln y = x \\ln x$. Số mũ “tụt xuống” thành phép nhân.',
      [S.write(R2)]);
    S.step('Đạo hàm hai vế theo $x$. Vế trái: $(\\ln y)\' = \\dfrac{y\'}{y}$ (dây chuyền). Vế phải: quy tắc tích $(x \\ln x)\' = \\ln x + x \\cdot \\dfrac{1}{x}$.',
      [S.write(R3)]);
    S.step('Nhân hai vế với $y = x^x$: $y\' = x^x(\\ln x + 1)$.',
      [S.write(R4), S.indicate(R4, { delay: 1 })]);
    S.step('Kiểm tra tại $x = 1$: $y\' = 1 \\cdot (0 + 1) = 1$. Tiếp tuyến tại điểm $(1;1)$ có hệ số góc $1$.',
      [S.fadeIn([P, tg, Rd])]);
    S.step('Cho điểm trượt về bên trái: hệ số góc giảm dần, rồi bằng $0$ ở đúng chỗ $\\ln x + 1 = 0$.',
      [S.set(v, { v: xm, dur: 4, ease: 'inOut' })]);
    S.step('$y\' = 0 \\iff \\ln x = -1 \\iff x = e^{-1} \\approx 0{,}37$: điểm $M$ là điểm thấp nhất của đồ thị trên $(0;\\ +\\infty)$.',
      [S.fadeIn(M), S.write(R5, { delay: 0.5 })]);
    S.step('<b>Đạo hàm logarit:</b> lấy $\\ln$ hai vế, đạo hàm hai vế, rồi nhân lại với $y$: $y\' = y \\cdot (\\ln y)\'$.',
      [S.indicate([R2, R4], { dur: 1.2 })], { wait: 1.5 });
  }
});
