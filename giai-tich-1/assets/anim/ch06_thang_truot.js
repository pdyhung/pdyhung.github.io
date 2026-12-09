/* Hoạt hình ch06 bài 4: thang trượt - tốc độ liên quan */
GeoAnim.register('ch06_thang_truot', {
  bbox: [-2, 11, 16, -1.5],
  build: function (S, K) {
    var L = 10, X = S.value(6);
    var Y = function () { return Math.sqrt(L * L - X.s.v * X.s.v); };
    var wall = S.segment([0, 0], [0, 10.4], { color: K.muted, width: 6 });
    var floor = S.segment([0, 0], [11, 0], { color: K.muted, width: 6 });
    var top = S.point(function () { return [0, Y()]; }, { color: K.green, r: 6 });
    var foot = S.point(function () { return [X.s.v, 0]; }, { color: K.orange, r: 6 });
    var ladder = S.segment(top, foot, { color: K.yellow, width: 5 });
    var lx = S.segment([0, -0.7], function () { return [X.s.v, -0.7]; }, { color: K.orange, width: 3 });
    var ly = S.segment([-0.8, 0], function () { return [-0.8, Y()]; }, { color: K.green, width: 3 });
    var tx = S.tex(function () { return [X.s.v / 2, -1.15]; }, "x", { color: K.orange, size: 0.9 });
    var ty = S.tex(function () { return [-1.4, Y() / 2]; }, "y", { color: K.green, size: 0.9 });
    var tl = S.tex(function () { return [X.s.v / 2 + 0.7, Y() / 2 + 0.5]; }, "10\\ \\text{m}", { color: K.yellow, size: 0.85 });
    var e1 = S.tex([8.6, 9.2], "x^2 + y^2 = 100", { size: 1 });
    var e2 = S.tex([8.6, 7.6], "2x\\,x' + 2y\\,y' = 0", { color: K.blue, size: 0.95 });
    var e3 = S.tex([8.6, 6.2], "y' = -\\dfrac{x\\,x'}{y}", { color: K.blue, size: 0.95 });
    var e4 = S.tex([8.6, 4.5], "y' = -\\dfrac{6 \\cdot 1}{8} = -0{,}75\\ \\text{m/s}", { color: K.yellow, size: 0.95 });
    var live = S.tex([8.6, 3.0], function () { var x = X.s.v, y = Y(); return "x = " + S.fmt(x, 2) + ":\\ y' = " + S.fmt(-x / y, 2) + "\\ \\text{m/s}"; }, { color: K.green, size: 0.85 });

    S.step("Một chiếc thang dài $10$ m dựa vào tường thẳng đứng. Chân thang đang bị kéo ra xa tường với tốc độ $x' = 1$ m/s.",
      [S.create([wall, floor]), S.create(ladder, { delay: 0.5 }), S.create([top, foot], { delay: 0.8 }), S.fadeIn(tl, { delay: 1 })]);
    S.step("Gọi $x$ là khoảng cách từ chân thang đến tường, $y$ là độ cao của đỉnh thang. Cả hai đều thay đổi theo thời gian $t$.",
      [S.create([lx, ly]), S.fadeIn([tx, ty], { delay: 0.5 })]);
    S.step("Bước 1: lập phương trình liên hệ. Tam giác vuông cho $x^2 + y^2 = 100$, đúng ở mọi thời điểm.",
      [S.write(e1)]);
    S.step("Kéo chân thang ra: $x$ tăng thì $y$ giảm, đỉnh thang tụt xuống. Phương trình luôn đúng trong lúc thang trượt.",
      [S.set(X, { v: 8, dur: 2.5, ease: 'inOut' }), S.set(X, { v: 6, dur: 1.5, delay: 3, ease: 'inOut' })]);
    S.step("Bước 2: lấy đạo hàm hai vế theo $t$ (quy tắc dây chuyền): $2x\\,x' + 2y\\,y' = 0$.",
      [S.write(e2)]);
    S.step("Bước 3: rút $y' = -\\dfrac{x\\,x'}{y}$. Bước 4: thay số tại thời điểm $x = 6$, khi đó $y = 8$ và $x' = 1$.",
      [S.write(e3), S.write(e4, { delay: 1.2 })]);
    S.step("Kết quả $y' = -0{,}75$ m/s: đỉnh thang đang tụt xuống $0{,}75$ m mỗi giây. Dấu âm nghĩa là $y$ giảm.",
      [S.indicate(e4, { dur: 1.2 })]);
    S.step("Kéo tiếp chân thang: khi $x$ gần $10$ thì $y$ gần $0$, tốc độ tụt $|y'|$ tăng rất nhanh.",
      [S.fadeIn(live), S.set(X, { v: 9.6, dur: 4, delay: 0.5, ease: 'inOut' })], { wait: 1.2 });
  }
});
