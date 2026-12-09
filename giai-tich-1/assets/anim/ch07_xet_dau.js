/* Hoạt hình ch07 bài 3: xét dấu f′ để tìm khoảng đồng biến, nghịch biến. f(x) = (x³ − 3x² − 9x)/12 */
GeoAnim.register('ch07_xet_dau', {
  bbox: [-5, 4.5, 7.5, -4.1], axes: 'numbers',
  build: function (S, K) {
    var f = function (x) { return (x * x * x - 3 * x * x - 9 * x) / 12; };
    var df = function (x) { return (x * x - 2 * x - 3) / 4; };
    var g = S.graph(f, -3.2, 4.8, { color: K.blue, width: 3.5 });
    var gl = S.tex([-4.8, 4.0], 'f(x) = \\dfrac{x^3 - 3x^2 - 9x}{12}', { color: K.blue, size: 0.9, anchor: 'left' });
    var fd = S.tex([-4.8, 2.9], "f'(x) = \\dfrac{x^2 - 2x - 3}{4} = \\dfrac{(x+1)(x-3)}{4}", { color: K.white, size: 0.9, anchor: 'left' });
    var v1 = S.segment([-1, -2.7], [-1, 1.9], { color: K.yellow, width: 2, dash: 6 });
    var v2 = S.segment([3, -2.7], [3, 1.9], { color: K.yellow, width: 2, dash: 6 });
    var l1 = S.tex([-1, 2.2], '-1', { color: K.yellow, size: 0.85 }), l2 = S.tex([3, 2.2], '3', { color: K.yellow, size: 0.85 });
    var gu1 = S.graph(f, -3.2, -1, { color: K.green, width: 4.5 });
    var gd = S.graph(f, -1, 3, { color: K.red, width: 4.5 });
    var gu2 = S.graph(f, 3, 4.8, { color: K.green, width: 4.5 });
    var t1 = S.tex([-3.0, 1.5], function () { return "f'(-2) = " + S.fmt(df(-2), 2) + " > 0"; }, { color: K.green, size: 0.7 });
    var t2 = S.tex([1, 1.5], function () { return "f'(0) = " + S.fmt(df(0), 2) + " < 0"; }, { color: K.red, size: 0.7 });
    var t3 = S.tex([5.25, 1.5], function () { return "f'(4) = " + S.fmt(df(4), 2) + " > 0"; }, { color: K.green, size: 0.7 });
    var s1 = S.tex([-3.0, 0.9], '+', { color: K.green, size: 1.6 }), s2 = S.tex([1, 0.9], '-', { color: K.red, size: 1.6 }), s3 = S.tex([5.25, 0.9], '+', { color: K.green, size: 1.6 });
    var r1 = S.tex([-4.8, -3.1], "\\text{Đồng biến: } (-\\infty;-1) \\text{ và } (3;+\\infty)", { color: K.green, size: 0.8, anchor: 'left' });
    var r2 = S.tex([-4.8, -3.7], "\\text{Nghịch biến: } (-1;3)", { color: K.red, size: 0.8, anchor: 'left' });
    var pr = S.tex([1.2, -3.7], "f' > 0 \\Rightarrow \\nearrow \\quad f' < 0 \\Rightarrow \\searrow", { color: K.yellow, size: 0.85, anchor: 'left' });

    S.step('Cho hàm bậc ba $f(x) = \\dfrac{x^3 - 3x^2 - 9x}{12}$. Câu hỏi: $f$ tăng ở đâu, giảm ở đâu?',
      [S.create(g, { dur: 1.6 }), S.write(gl, { delay: 1 })]);
    S.step('Hướng đi của đồ thị do <b>dấu của đạo hàm</b> quyết định. Tính $f\'(x)$ và phân tích thành nhân tử.',
      [S.write(fd)]);
    S.step('Giải $f\'(x) = 0$ được $x = -1$ và $x = 3$. Hai số này chia trục số thành ba khoảng.',
      [S.create([v1, v2], { dur: 0.8 }), S.write([l1, l2], { delay: 0.6 })]);
    S.step('Khoảng $(-\\infty;\\,-1)$: thử $x = -2$ cho $f\'(-2) > 0$. Đạo hàm dương nên $f$ <b>đồng biến</b>, đồ thị đi lên.',
      [S.write(t1), S.fadeIn(s1, { delay: 0.5 }), S.create(gu1, { dur: 1.2, delay: 0.5 })]);
    S.step('Khoảng $(-1;\\,3)$: thử $x = 0$ cho $f\'(0) < 0$. Đạo hàm âm nên $f$ <b>nghịch biến</b>, đồ thị đi xuống.',
      [S.write(t2), S.fadeIn(s2, { delay: 0.5 }), S.create(gd, { dur: 1.2, delay: 0.5 })]);
    S.step('Khoảng $(3;\\,+\\infty)$: thử $x = 4$ cho $f\'(4) > 0$, nên $f$ lại đồng biến.',
      [S.write(t3), S.fadeIn(s3, { delay: 0.5 }), S.create(gu2, { dur: 1.2, delay: 0.5 })]);
    S.step('Kết luận từ bảng xét dấu: $f$ đồng biến trên $(-\\infty;-1)$ và $(3;+\\infty)$, nghịch biến trên $(-1;3)$.',
      [S.write([r1, r2])]);
    S.step('<b>Ghi nhớ:</b> $f\'>0$ trên một khoảng thì $f$ đồng biến trên khoảng đó; $f\'<0$ thì nghịch biến.',
      [S.write(pr), S.indicate([s1, s2, s3], { delay: 0.8 })], { wait: 1.5 });
  }
});
