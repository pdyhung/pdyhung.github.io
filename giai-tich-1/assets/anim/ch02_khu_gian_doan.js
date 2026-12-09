/* Hoạt hình ch02 bài 3: khử gián đoạn (x²−4)/(x−2) và tham số k nối liền hàm từng khúc */
GeoAnim.register('ch02_khu_gian_doan', {
  bbox: [-3, 7, 9, -2], axes: true,
  build: function (S, K) {
    var BG = K.bg || '#0f1117';
    var X = 4.7;
    /* phần A */
    var gA = S.graph(function (x) { return x + 2; }, -2.5, 4.9, { color: K.blue, width: 3 });
    var hA = S.circle([2, 4], 0.11, { color: K.blue, fill: BG, fillOpacity: 1, width: 2.5 });
    var fA = S.tex([X, 2.2], 'f(x) = \\dfrac{x^2 - 4}{x - 2}', { size: 0.8, anchor: 'left' });
    var fB = S.tex([X, 0.8], 'f(2)\\ \\text{không xác định}', { color: K.red, size: 0.7, anchor: 'left' });
    var fC = S.tex([X, 2.2], '=\\dfrac{(x-2)(x+2)}{x-2} = x + 2\\ (x \\ne 2)', { size: 0.7, anchor: 'left' });
    var tl = S.value(0.2), tr = S.value(4.2);
    var PL = S.point(function () { return [tl.s.v, tl.s.v + 2]; }, { color: K.orange, r: 5 });
    var PR = S.point(function () { return [tr.s.v, tr.s.v + 2]; }, { color: K.green, r: 5 });
    var fL = S.tex([X, 0.8], '\\lim_{x \\to 2} f(x) = 2 + 2 = 4', { color: K.yellow, size: 0.75, anchor: 'left' });
    var fill = S.point([2, 4], { color: K.yellow, r: 6 });
    var fD = S.tex([X, -0.6], 'g(x)=\\begin{cases} f(x) & x \\ne 2 \\\\ 4 & x = 2 \\end{cases}', { color: K.yellow, size: 0.75, anchor: 'left' });
    /* phần B */
    var k = S.value(0.5);
    var bl = S.graph(function (x) { return 0.5 * x + 1; }, -2.5, 2, { color: K.blue, width: 3 });
    var br = S.path(function () { var p = []; for (var i = 0; i <= 30; i++) { var x = 2 + 2.2 * i / 30; p.push([x, k.s.v * x - 2]); } return p; }, { color: K.green, width: 3 });
    var bh = S.circle([2, 2], 0.11, { color: K.blue, fill: BG, fillOpacity: 1, width: 2.5 });
    var bp = S.point(function () { return [2, 2 * k.s.v - 2]; }, { color: K.green, r: 6 });
    var eq1 = S.tex([X, 5.4], 'f(x) = \\begin{cases} \\tfrac{1}{2}x + 1 & x < 2 \\\\ kx - 2 & x \\ge 2 \\end{cases}', { size: 0.7, anchor: 'left' });
    var eq2 = S.tex([X, 3.8], '\\lim_{x \\to 2^-} f(x) = 2', { color: K.blue, size: 0.62, anchor: 'left' });
    var eq2b = S.tex([X, 3.1], function () { return '\\lim_{x \\to 2^+} f(x) = 2k - 2 = ' + S.fmt(2 * k.s.v - 2, 1); }, { color: K.green, size: 0.62, anchor: 'left' });
    var eq3 = S.tex([X, 1.6], '2k - 2 = 2 \\Rightarrow k = 2', { color: K.yellow, size: 0.8, anchor: 'left' });

    S.step('Xét $f(x) = \\dfrac{x^2 - 4}{x - 2}$. Tại $x = 2$ mẫu bằng $0$ nên $f(2)$ không xác định: đồ thị có một lỗ thủng, $f$ gián đoạn tại $2$.',
      [S.create(gA, { dur: 1.5 }), S.create(hA, { delay: 1.3 }), S.write(fA, { delay: 0.3 }), S.write(fB, { delay: 1.8 })]);
    S.step('Phân tích tử thành $(x - 2)(x + 2)$ rồi rút gọn: với $x \\ne 2$ thì $f(x) = x + 2$, một đường thẳng.',
      [S.fadeOut(fA, { dur: 0.3 }), S.write(fC, { delay: 0.3 })]);
    S.step('Cho $x$ tiến tới $2$ từ hai phía, $f(x)$ cùng tiến tới $4$. Giới hạn tồn tại và hữu hạn.',
      [S.fadeOut(fB, { dur: 0.3 }), S.fadeIn([PL, PR]), S.set(tl, { v: 1.97, dur: 3, ease: 'inOut' }), S.set(tr, { v: 2.03, dur: 3, ease: 'inOut' }), S.write(fL, { delay: 2.5 })]);
    S.step('Ta <b>lấp lỗ thủng</b> bằng cách đặt $g(2) = 4$. Hàm $g$ trùng $f$ ở mọi $x \\ne 2$ và liên tục tại $2$: gián đoạn đã được <b>khử</b>.',
      [S.fadeOut([PL, PR, fC], { dur: 0.3 }), S.fadeIn(fill, { delay: 0.3, scale: 0.2 }), S.write(fD, { delay: 0.8 })]);
    S.step('Bây giờ xét hàm từng khúc: nhánh trái $\\tfrac{1}{2}x + 1$ khi $x < 2$ (tiến tới $2$), nhánh phải $kx - 2$ khi $x \\ge 2$ với tham số $k$ chưa biết.',
      [S.fadeOut([gA, hA, fill, fL, fD], { dur: 0.5 }), S.create(bl, { delay: 0.6 }), S.create(bh, { delay: 1.6 }), S.create(br, { delay: 1.2 }), S.fadeIn(bp, { delay: 1.8 }), S.write(eq1, { delay: 1 })]);
    S.step('Với $k = 0{,}5$ nhánh phải xuất phát thấp hơn: đồ thị gián đoạn bước nhảy. Tăng dần $k$ để nhánh phải xoay lên.',
      [S.write([eq2, eq2b]), S.set(k, { v: 2, dur: 4, delay: 1.5, ease: 'inOut' })]);
    S.step('Khi $2k - 2 = 2$, tức $k = 2$, hai nhánh gặp nhau tại điểm $(2; 2)$: đồ thị liền nét, $f$ liên tục tại $2$.',
      [S.write(eq3), S.indicate(bp, { delay: 0.5 })]);
    S.step('<b>Ghi nhớ:</b> muốn nối liền hàm từng khúc, cho giới hạn trái bằng giới hạn phải bằng giá trị tại điểm nối rồi giải tham số.',
      [S.indicate([eq2b, eq3], { dur: 1.2 })], { wait: 1.5 });
  }
});
