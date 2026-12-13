/* Hoạt hình ch10 bài 5: hoàn thành bình phương bằng hình vuông — x^2 + 6x = 16 */
GeoAnim.register('ch10_hoan_thanh_bp', {
  bbox: [-4.5, 7, 12.5, -2.5],
  build: function (S, K) {
    var b = 6, c = -16, h = b / 2;            // x^2 + 6x - 16 = 0
    var rhs = h * h - c, sq = Math.sqrt(rhs), x1 = -h + sq, x2 = -h - sq;   // 25, 5, 2, -8
    var X = x1;                                // vẽ với x = nghiệm dương để hình vừa khít
    function rect(x0, y0, w, hh) { return [[x0, y0], [x0 + w, y0], [x0 + w, y0 + hh], [x0, y0 + hh]]; }
    var sqX = S.polygon(rect(0, 0, X, X), { color: K.blue, fill: K.blue, fillOpacity: 0.35, width: 3 });
    var lx1 = S.tex([X / 2, -0.55], 'x', { color: K.blue, size: 1 });
    var lx2 = S.tex([-0.55, X / 2], 'x', { color: K.blue, size: 1 });
    var lsq = S.tex([X / 2, X / 2], 'x^2', { color: K.white, size: 1.1 });
    // dải 6x: hình chữ nhật cạnh 6 và x ghép bên phải
    var bar = S.polygon(rect(X, 0, b, X), { color: K.green, fill: K.green, fillOpacity: 0.35, width: 3 });
    var lbar = S.tex([X + b / 2, X / 2], '6x', { color: K.white, size: 1.1 });
    var l6 = S.tex([X + b / 2, -0.55], '6', { color: K.green, size: 1 });
    var eq1 = S.tex([9.2, 5.8], 'x^2+6x=16', { color: K.white, size: 1.3 });
    // cắt dải làm hai mảnh 3 x x
    var pA = S.polygon(rect(X, 0, h, X), { color: K.green, fill: K.green, fillOpacity: 0.35, width: 3 });
    var pB = S.polygon(rect(X + h, 0, h, X), { color: K.green, fill: K.green, fillOpacity: 0.35, width: 3 });
    var cut = S.segment([X + h, 0], [X + h, X], { color: K.white, dash: 6, width: 2 });
    var lh1 = S.tex([X + h / 2, -0.55], '3', { color: K.green, size: 1 });
    var lh2 = S.tex([-0.55, X + h / 2], '3', { color: K.green, size: 1 });
    // mảnh B quay 90 độ lên trên hình vuông: (p,q) -> (X - q, X + p)
    var pBt = [[X, X], [X, X + h], [0, X + h], [0, X]];
    // ô góc h x h
    var corner = S.polygon(rect(X, X, h, h), { color: K.yellow, fill: K.yellow, fillOpacity: 0.4, width: 3, dash: 8 });
    var lcor = S.tex([X + h / 2, X + h / 2], h * h + '', { color: K.yellow, size: 1.3 });
    var big = S.polygon(rect(0, 0, X + h, X + h), { color: K.yellow, fill: K.yellow, fillOpacity: 0.0, width: 3 });
    var lbigx = S.tex([(X + h) / 2, -1.2], 'x+3', { color: K.yellow, size: 1 });
    var e2 = S.tex([9.2, 4.4], 'x^2+6x+9=16+9', { color: K.white, size: 1.1 });
    var e3 = S.tex([9.2, 3.0], '(x+3)^2=' + rhs, { color: K.yellow, size: 1.3 });
    var e4 = S.tex([9.2, 1.6], 'x+3=\\pm' + sq, { color: K.white, size: 1.2 });
    var e5 = S.tex([9.2, 0.3], 'x=' + x1 + '\\ \\text{ hoặc }\\ x=' + x2, { color: K.yellow, size: 1.2 });
    var g1 = S.tex([9.2, 5.8], 'x^2+bx+c=0', { color: K.white, size: 1.2 });
    var g2 = S.tex([9.2, 4.3], '\\left(x+\\tfrac{b}{2}\\right)^2=\\tfrac{b^2}{4}-c', { color: K.yellow, size: 1.1 });
    var g3 = S.tex([9.2, 2.8], '\\tfrac{b^2}{4}-c<0\\Rightarrow\\ \\text{vô nghiệm}', { color: K.red, size: 0.95 });
    var g4 = S.tex([9.2, 1.4], 'x^2+6x-16=(x+3)^2-25', { color: K.blue, size: 1 });
    var g5 = S.tex([9.2, 0.2], '\\text{đỉnh } (-3;\\,-25)', { color: K.blue, size: 1 });

    S.step('Một hình vuông cạnh $x$ có diện tích $x^2$. Để dễ nhìn, ta vẽ $x$ bằng nghiệm dương của bài toán mà ta sắp tìm ra.',
      [S.create(sqX, { dur: 1.2 }), S.write([lx1, lx2], { delay: 0.8 }), S.write(lsq, { delay: 1 })]);
    S.step('Ghép thêm một dải chữ nhật cạnh $6$ và $x$: diện tích $6x$. Hai phần ghép lại có diện tích $x^2 + 6x = 16$.',
      [S.fadeIn(bar, { shift: [1, 0] }), S.write([lbar, l6], { delay: 0.8 }), S.write(eq1, { delay: 1.2 })]);
    S.step('Cắt dải làm đôi: mỗi mảnh có cạnh $3$ và $x$. Chuyển một mảnh lên đầu hình vuông.',
      [S.fadeOut([bar, lbar, l6], { dur: 0.3 }), S.fadeIn([pA, pB, cut], { delay: 0.3, dur: 0.4 }), S.write(lh1, { delay: 0.6 }),
       S.transform(pB, pBt, { delay: 1.4, dur: 1.8 }), S.fadeOut(cut, { delay: 1.4, dur: 0.3 }), S.write(lh2, { delay: 3 })]);
    S.step('Hình chữ L vừa tạo còn <b>thiếu một ô vuông</b> ở góc, cạnh $3$, diện tích $3^2 = 9$. Bù ô đó vào!',
      [S.create(corner, { dur: 1 }), S.write(lcor, { delay: 0.8 })]);
    S.step('Ta được hình vuông lớn cạnh $x + 3$. Cộng $9$ vào cả hai vế: $x^2 + 6x + 9 = 16 + 9$, tức $(x+3)^2 = 25$.',
      [S.create(big, { dur: 1 }), S.write(lbigx, { delay: 0.6 }), S.write(e2, { delay: 0.8 }), S.write(e3, { delay: 1.8 })]);
    S.step('Khai căn (bài 2): $x + 3 = \\pm 5$. Vậy $x = 2$ hoặc $x = -8$; với độ dài, ta chọn $x = 2$, đúng như hình đã vẽ.',
      [S.write(e4), S.write(e5, { delay: 1 }), S.indicate(e5, { delay: 2 })]);
    S.step('Tổng quát: cộng $\\left(\\tfrac{b}{2}\\right)^2$ rồi khai căn. Nếu vế phải âm thì phương trình <b>vô nghiệm</b>. Cũng cách này đổi dạng chuẩn sang dạng đỉnh.',
      [S.fadeOut([eq1, e2, e3, e4, e5], { dur: 0.5 }), S.write(g1, { delay: 0.6 }), S.write(g2, { delay: 1.4 }), S.write(g3, { delay: 2.4 }), S.write(g4, { delay: 3.4 }), S.write(g5, { delay: 4.2 })], { wait: 1.5 });
  }
});
