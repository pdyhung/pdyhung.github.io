/* Hoạt hình ch10 bài 1: parabol y = -(x-1)(x-5) — nghiệm, trục đối xứng, đỉnh, giao điểm Oy */
GeoAnim.register('ch10_gioi_thieu_parabol', {
  bbox: [-4.5, 6, 10.5, -5.5], axes: 'numbers',
  build: function (S, K) {
    var x1 = 1, x2 = 5, a = -1;
    var f = function (x) { return a * (x - x1) * (x - x2); };
    var xm = (x1 + x2) / 2, ym = f(xm), y0 = f(0);
    var g = S.graph(f, -0.1, 6.1, { color: K.blue, width: 3 });
    var ftex = S.tex([8.2, 4.8], 'y = -(x-1)(x-5)', { color: K.blue, size: 0.95 });
    var R1 = S.point([x1, 0], { color: K.orange, r: 6, label: 'x_1', labelDir: [0, -0.6] });
    var R2 = S.point([x2, 0], { color: K.orange, r: 6, label: 'x_2', labelDir: [0, -0.6] });
    var zp = S.tex([6.3, 3.5], '(x-1)(x-5)=0', { color: K.orange, size: 0.85, anchor: 'left' });
    var zp2 = S.tex([6.3, 2.7], 'x=1 \\ \\text{hoặc}\\ x=5', { color: K.orange, size: 0.85, anchor: 'left' });
    var ax = S.line([xm, -5], [xm, 6], { color: K.purple, dash: 8, width: 2 });
    var u = S.value(0.3);
    var PL = S.point(function () { return [u.s.v, f(u.s.v)]; }, { color: K.green, r: 5 });
    var PR = S.point(function () { return [2 * xm - u.s.v, f(2 * xm - u.s.v)]; }, { color: K.green, r: 5 });
    var hz = S.segment(function () { return [u.s.v, f(u.s.v)]; }, function () { return [2 * xm - u.s.v, f(u.s.v)]; }, { color: K.green, dash: 6, width: 2 });
    var axt = S.tex([6.3, 1.7], 'x=\\dfrac{1+5}{2}=' + xm, { color: K.purple, size: 0.85, anchor: 'left' });
    var V = S.point([xm, ym], { color: K.yellow, r: 7, label: '\\text{đỉnh}', labelDir: [0.9, 0.35] });
    var vt = S.tex([6.3, 0.6], 'y=f(' + xm + ')=' + ym, { color: K.yellow, size: 0.85, anchor: 'left' });
    var Y = S.point([0, y0], { color: K.teal, r: 6, label: '(0;\\,' + y0 + ')', labelDir: [1.4, -0.1] });
    var yt = S.tex([6.3, -0.5], 'x=0 \\Rightarrow y=' + y0, { color: K.teal, size: 0.85, anchor: 'left' });
    var sum = S.tex([6.3, -2.2], '\\text{Nghiệm } x_1, x_2', { color: K.orange, size: 0.8, anchor: 'left' });
    var sum2 = S.tex([6.3, -3.0], '\\text{Trục } x=\\tfrac{x_1+x_2}{2}', { color: K.purple, size: 0.8, anchor: 'left' });
    var sum3 = S.tex([6.3, -3.8], '\\text{Đỉnh trên trục}', { color: K.yellow, size: 0.8, anchor: 'left' });

    S.step('Đồ thị của một hàm bậc hai $y = ax^2 + bx + c$ là một đường cong gọi là <b>parabol</b>. Ở đây $a = -1 < 0$ nên parabol mở xuống.',
      [S.create(g, { dur: 2 }), S.write(ftex, { delay: 1 })]);
    S.step('Dạng tích $y = a(x - x_1)(x - x_2)$ cho ta <b>nghiệm</b>: tích bằng $0$ khi một thừa số bằng $0$, nên $x = 1$ hoặc $x = 5$.',
      [S.write(zp), S.write(zp2, { delay: 0.8 }), S.create([R1, R2], { delay: 1.2 })]);
    S.step('Hai điểm cùng độ cao thì đối xứng nhau qua đường thẳng đứng đi qua <b>trung điểm hai nghiệm</b>: trục đối xứng $x = 3$.',
      [S.create(ax), S.fadeIn([PL, PR, hz], { delay: 0.6 }), S.set(u, { v: 2.6, dur: 3, delay: 0.8, ease: 'inOut' }), S.write(axt, { delay: 1.5 })]);
    S.step('Đỉnh nằm trên trục đối xứng: $x = 3$ nên $y = -(3-1)(3-5) = 4$. Parabol mở xuống, đỉnh là điểm <b>cao nhất</b>.',
      [S.fadeOut([PL, PR, hz]), S.create(V, { delay: 0.4 }), S.write(vt, { delay: 0.8 })]);
    S.step('Thay $x = 0$ để được giao điểm với trục $Oy$: $y = -(0-1)(0-5) = -5$.',
      [S.create(Y), S.write(yt, { delay: 0.5 })]);
    S.step('Tóm lại: từ dạng tích đọc được <b>nghiệm</b>, suy ra <b>trục đối xứng</b> (trung điểm hai nghiệm) rồi <b>đỉnh</b>.',
      [S.write([sum, sum2, sum3]), S.indicate([R1, R2]), S.indicate(ax, { delay: 0.8 }), S.indicate(V, { delay: 1.6 })], { wait: 1.5 });
  }
});
