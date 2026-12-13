/* Hoạt hình ch17 bài 2: cộng phân thức = quy đồng; 1/3 + 1/6 = 1/2 rồi 3/(x(x−1)) + 2/(x−1) = (2x+3)/(x(x−1)) */
GeoAnim.register('ch17_cong_tru_phan_thuc', {
  bbox: [-1.4, 5.4, 14.6, -4.6],
  build: function (S, K) {
    function rect(x0, x1, y0) { return [[x0, y0], [x1, y0], [x1, y0 + 1], [x0, y0 + 1]]; }
    var yA = 3, yB = 1.4, yC = -0.4;
    var frames = [yA, yB, yC].map(function (y) { return S.polygon(rect(0, 6, y), { color: K.grey, width: 2, fill: K.grey, fillOpacity: 0.05 }); });
    var cap = S.text([3, 4.55], 'Cả bể = 6 ô', { color: K.muted, size: 0.9 });
    var blue = S.polygon(rect(0, 2, yA), { color: K.blue, fill: K.blue, fillOpacity: 0.45, width: 2 });
    var green = S.polygon(rect(0, 1, yB), { color: K.green, fill: K.green, fillOpacity: 0.45, width: 2 });
    var lb = S.tex([6.9, yA + 0.5], '\\dfrac13', { color: K.blue, size: 1 });
    var lg = S.tex([6.9, yB + 0.5], '\\dfrac16', { color: K.green, size: 1 });
    var ticks = [];
    [yA, yB, yC].forEach(function (y) { for (var i = 1; i < 6; i++) ticks.push(S.segment([i, y], [i, y + 1], { color: K.grey, width: 1, dash: 4 })); });
    var lb2 = S.tex([6.9, yA + 0.5], '\\dfrac26', { color: K.blue, size: 1 });
    var blueC = S.polygon(rect(0, 2, yA), { color: K.blue, fill: K.blue, fillOpacity: 0.45, width: 2 });
    var greenC = S.polygon(rect(0, 1, yB), { color: K.green, fill: K.green, fillOpacity: 0.45, width: 2 });
    var sum = S.tex([9.6, yC + 0.5], '\\dfrac{2+1}{6}=\\dfrac12', { color: K.yellow, size: 1 });
    var A1 = S.tex([10.8, 4.2], '\\dfrac{3}{x(x-1)}+\\dfrac{2}{x-1}', { size: 1.0 });
    var A2 = S.tex([10.8, 2.5], '=\\dfrac{3}{x(x-1)}+\\dfrac{2\\cdot\\textcolor{' + K.yellow + '}{x}}{(x-1)\\cdot\\textcolor{' + K.yellow + '}{x}}', { size: 0.95 });
    var A3 = S.tex([10.8, 0.7], '=\\dfrac{2x+3}{x(x-1)}', { size: 1.1, color: K.yellow });
    var mtc = S.text([10.8, 5.0], 'Mẫu thức chung: $x(x-1)$', { color: K.yellow, size: 0.85 });
    var xv = S.value(2);
    var C1 = S.tex([10.8, -1.1], function () { var x = xv.s.v; return 'x=' + S.fmt(x, 2) + ':\\ \\dfrac{3}{x(x-1)}+\\dfrac{2}{x-1}=' + S.fmt(3 / (x * (x - 1)) + 2 / (x - 1), 3); }, { color: K.orange, size: 0.72 });
    var C2 = S.tex([10.8, -2.3], function () { var x = xv.s.v; return '\\dfrac{2x+3}{x(x-1)}=' + S.fmt((2 * x + 3) / (x * (x - 1)), 3); }, { color: K.yellow, size: 0.8 });
    var C3 = S.text([10.8, -3.5], 'Hai giá trị luôn bằng nhau', { color: K.green, size: 0.9 });

    S.step('Một bể nước chia thành $6$ ô. Vòi thứ nhất chảy đầy bể trong $3$ giờ, nên mỗi giờ nó chảy $\\dfrac13$ bể.',
      [S.create(frames[0]), S.write(cap, { delay: 0.5 }), S.create(blue, { delay: 0.8 }), S.write(lb, { delay: 1.4 })]);
    S.step('Vòi thứ hai chảy đầy bể trong $6$ giờ: mỗi giờ chỉ $\\dfrac16$ bể.',
      [S.create(frames[1]), S.create(green, { delay: 0.5 }), S.write(lg, { delay: 1 })]);
    S.step('Hai phân số có mẫu khác nhau chưa cộng được. Ta <b>quy đồng</b> về mẫu $6$: $\\dfrac13=\\dfrac26$.',
      [S.fadeIn(ticks, { dur: 0.6 }), S.fadeOut(lb, { dur: 0.4 }), S.write(lb2, { delay: 0.5 }), S.indicate(blue, { delay: 0.8 })]);
    S.step('Giờ cùng đơn vị (một ô) nên ghép lại: $2$ ô $+$ $1$ ô $=3$ ô, tức $\\dfrac{2+1}{6}=\\dfrac12$ bể mỗi giờ.',
      [S.create(frames[2]), S.fadeIn([blueC, greenC], { delay: 0.3 }),
       S.transform(blueC, rect(0, 2, yC), { dur: 1.2, delay: 0.8 }), S.transform(greenC, rect(2, 3, yC), { dur: 1.2, delay: 1.2 }), S.write(sum, { delay: 2.3 })]);
    S.step('Với phân thức cũng vậy: cộng $\\dfrac{3}{x(x-1)}+\\dfrac{2}{x-1}$. Hai mẫu khác nhau nên phải tìm <b>mẫu thức chung</b>.',
      [S.fadeOut([sum, lb2, lg, cap], { dur: 0.4 }), S.write(A1, { delay: 0.5 }), S.write(mtc, { delay: 1.6 })]);
    S.step('Mẫu thức chung là $x(x-1)$. Mẫu của phân thức thứ hai thiếu nhân tử $x$, nên nhân cả tử và mẫu của nó với $x$.',
      [S.write(A2, { dur: 1.6 }), S.indicate(mtc, { delay: 1 })]);
    S.step('Cùng mẫu rồi, cộng hai tử: $3+2x$. Kết quả là $\\dfrac{2x+3}{x(x-1)}$.',
      [S.write(A3), S.indicate(A3, { delay: 1.2 })]);
    S.step('Kiểm tra bằng số: cho $x$ chạy, giá trị của tổng ban đầu và của kết quả luôn <b>bằng nhau</b> (với $x\\ne0,\\ x\\ne1$).',
      [S.fadeIn([C1, C2, C3]), S.set(xv, { v: 5, dur: 4, delay: 0.5, ease: 'inOut' })]);
    S.step('<b>Cộng, trừ phân thức:</b> quy đồng về mẫu thức chung (BCNN các mẫu), rồi cộng hoặc trừ các tử.',
      [S.indicate(A3, { dur: 1.2 }), S.indicate(mtc, { delay: 0.3 })], { wait: 1.5 });
  }
});
