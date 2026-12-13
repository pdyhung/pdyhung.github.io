/* Hoạt hình ch14 bài 4: cộng cố định (tuyến tính) và nhân cố định (mũ); y = a·b^x */
GeoAnim.register('ch14_ham_so_mu', {
  bbox: [-3, 10, 13, -2], axes: true,
  build: function (S, K) {
    var YT = 9.6;
    function curve(fn, x0, x1, n) { var a = []; for (var i = 0; i <= n; i++) { var x = x0 + (x1 - x0) * i / n, y = fn(x); if (y <= YT) a.push([x, y]); } return a; }
    var Lf = function (x) { return 1 + x; }, Ef = function (x) { return Math.pow(2, x); };
    var Lp = [], Ep = [], Ll = [], El = [], i;
    for (i = 0; i <= 3; i++) {
      Lp.push(S.point([i, Lf(i)], { color: K.orange, r: 6 }));
      Ep.push(S.point([i, Ef(i)], { color: K.blue, r: 6 }));
    }
    var tagL = S.tex([5.2, 8.6], '\\text{Cộng cố định: }+1', { color: K.orange, size: 1.0, anchor: 'left' });
    var tagE = S.tex([5.2, 7.4], '\\text{Nhân cố định: }\\times 2', { color: K.blue, size: 1.0, anchor: 'left' });
    var Lg = S.path(curve(Lf, 0, 9, 40), { color: K.orange, width: 3 });
    var Eg = S.path(curve(Ef, 0, 3.4, 80), { color: K.blue, width: 3 });
    var df = S.tex([5.2, 5.6], '\\text{hiệu: }1,1,1\\ldots', { color: K.orange, size: 0.95, anchor: 'left' });
    var qt = S.tex([5.2, 4.4], '\\text{thương: }\\tfrac21,\\tfrac42,\\tfrac84=2,2,2\\ldots', { color: K.blue, size: 0.95, anchor: 'left' });
    var a = S.value(1), b = S.value(2);
    var G = S.path(function () { return curve(function (x) { return a.s.v * Math.pow(b.s.v, x); }, 0, 6, 120); }, { color: function () { return b.s.v < 1 ? K.red : K.green; }, width: 3.5 });
    var A0 = S.point(function () { return [0, a.s.v]; }, { color: K.yellow, r: 7 });
    var form = S.tex([5.2, 8.6], function () { return 'y='+S.fmt(a.s.v, 1)+'\\cdot '+S.fmt(b.s.v, 2)+'^{x}'; }, { color: K.yellow, size: 1.2, anchor: 'left' });
    var ab = S.tex([5.2, 7.2], 'a:\\text{ giá trị ban đầu}', { color: K.yellow, size: 0.9, anchor: 'left' });
    var bb = S.tex([5.2, 6.2], 'b:\\text{ tỉ số chung}', { color: K.green, size: 0.9, anchor: 'left' });
    var pc = S.tex([5.2, 4.6], 'b=1+\\dfrac{20}{100}=' + S.fmt(1.2, 1) + '\\ (\\text{tăng }20\\%)', { color: K.green, size: 0.95, anchor: 'left' });
    var pd = S.tex([5.2, 3.2], 'b=1-\\dfrac{20}{100}=' + S.fmt(0.8, 1) + '\\ (\\text{giảm }20\\%)', { color: K.red, size: 0.95, anchor: 'left' });
    var sm = S.tex([6.0, 3.0], '\\text{Mũ: nhân với }b\\text{ mỗi bước}', { color: K.yellow, size: 1.05, anchor: 'left' });

    S.step('Hai cách tiết kiệm, cùng bắt đầu từ $1$. An mỗi tháng <b>cộng thêm 1</b>; Bình mỗi tháng <b>nhân đôi</b>.',
      [S.write(tagL), S.write(tagE, { delay: 0.8 }), S.lag(S.fadeIn(Lp, { scale: 0.3 }), 0.3, 1.2), S.lag(S.fadeIn(Ep, { scale: 0.3 }), 0.3, 1.6)]);
    S.step('Nối các điểm: An đi theo <b>đường thẳng</b>, Bình đi theo <b>đường cong</b> cong dốc dần và vượt lên.',
      [S.create(Lg, { dur: 1.6 }), S.create(Eg, { dur: 1.6, delay: 0.4 })]);
    S.step('Phân biệt bằng bảng giá trị: tuyến tính có <b>hiệu</b> liên tiếp không đổi, hàm mũ có <b>thương</b> liên tiếp không đổi.',
      [S.write(df, { delay: 0.2 }), S.write(qt, { delay: 1.2 })]);
    S.step('Hàm số mũ có dạng $y=a\\cdot b^{x}$. Bắt đầu với $a=1$, $b=2$, rồi kéo thử $b$ và $a$.',
      [S.fadeOut([tagL, tagE, df, qt, Lg, Eg].concat(Lp, Ep), { dur: 0.6 }), S.fadeIn([G, A0], { delay: 0.5 }), S.write(form, { delay: 0.6 }), S.write(ab, { delay: 1.4 }), S.write(bb, { delay: 1.9 })]);
    S.step('Tăng $b$ thì đường cong dốc hơn; giảm $b$ về dưới $1$ thì đồ thị <b>đi xuống</b>. Điểm vàng $(0;a)$ là giá trị ban đầu.',
      [S.set(b, { v: 3, dur: 1.4 }), S.set(b, { v: 0.5, dur: 1.6, delay: 1.5 }), S.set(b, { v: 2, dur: 1.4, delay: 3.2 }), S.set(a, { v: 2, dur: 1.2, delay: 4.7 })]);
    S.step('Đổi phần trăm ra $b$: tăng $20\\%$ mỗi bước thì $b=1{,}2$; giảm $20\\%$ thì $b=0{,}8$.',
      [S.fadeOut([ab, bb], { dur: 0.4 }), S.set(a, { v: 1, dur: 1 }), S.set(b, { v: 1.2, dur: 1.2, delay: 1.2 }), S.write(pc, { delay: 1.6 }), S.set(b, { v: 0.8, dur: 1.2, delay: 3.4 }), S.write(pd, { delay: 3.8 })]);
    S.step('Tổng kết: hàm số mũ $y=a\\cdot b^{x}$ — mỗi bước <b>nhân với $b$</b>, khác tuyến tính là cộng một số cố định.',
      [S.fadeOut([pc, pd], { dur: 0.4 }), S.set(b, { v: 2, dur: 1.2 }), S.write(sm, { delay: 0.8 }), S.indicate(form, { delay: 1.5 })], { wait: 1.2 });
  }
});
