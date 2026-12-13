/* Hoạt hình ch14 bài 7: căn bậc hai của A bình phương bằng |A| — hai đồ thị y = x - 3 và y = căn((x-3)^2) */
GeoAnim.register('ch14_tri_tuyet_doi', {
  bbox: [-5, 6, 9, -4], axes: true,
  build: function (S, K) {
    var Af = function (x) { return x - 3; };
    var Rf = function (x) { return Math.sqrt(Af(x) * Af(x)); };
    function curve(fn, x0, x1, n) { var a = []; for (var i = 0; i <= n; i++) { var x = x0 + (x1 - x0) * i / n, y = fn(x); if (y <= 6.2 && y >= -4.2) a.push([x, y]); } return a; }
    var c1 = S.tex([-1.5, 4.4], '\\sqrt{(-3)^{2}}=\\sqrt{9}=3\\ne -3', { color: K.yellow, size: 1.15 });
    var gA = S.path(curve(Af, -5, 9, 140), { color: K.blue, width: 3 });
    var gAl = S.tex([6.9, -2.2], 'y=A=x-3', { color: K.blue, size: 1.0 });
    var x = S.value(6);
    var P = S.point(function () { return [x.s.v, Af(x.s.v)]; }, { color: K.blue, r: 7 });
    var Q = S.point(function () { return [x.s.v, Rf(x.s.v)]; }, { color: K.orange, r: 7 });
    var link = S.segment(P, Q, { color: K.muted, dash: 5, width: 2 });
    var rdA = S.tex([2.2, -2.7], function () { return 'A=' + S.fmt(Af(x.s.v), 1); }, { color: K.blue, size: 1.0, anchor: 'left' });
    var rdR = S.tex([2.2, -3.5], function () { return '\\sqrt{A^{2}}=' + S.fmt(Rf(x.s.v), 1); }, { color: K.orange, size: 1.0, anchor: 'left' });
    var gR = S.path(curve(Rf, -5, 9, 280), { color: K.orange, width: 3 });
    var gRl = S.tex([1.5, 5.3], 'y=\\sqrt{(x-3)^{2}}=|x-3|', { color: K.orange, size: 1.0 });
    var m1 = S.tex([1.5, 4.0], '7-4\\sqrt3=(2-\\sqrt3)^{2}', { color: K.green, size: 1.0 });
    var m2 = S.tex([1.5, 2.8], '\\sqrt{7-4\\sqrt3}=|2-\\sqrt3|=2-\\sqrt3', { color: K.green, size: 1.0 });
    var m3 = S.tex([1.5, 1.6], '\\sqrt{7-4\\sqrt3}\\approx ' + S.fmt(Math.sqrt(7 - 4 * Math.sqrt(3)), 3) + ',\\ 2-\\sqrt3\\approx ' + S.fmt(2 - Math.sqrt(3), 3), { color: K.muted, size: 0.85 });
    var sq = S.path(function () { var a = []; for (var i = 0; i <= 120; i++) { var xx = 2 + 7 * i / 120; a.push([xx, Math.sqrt(xx - 2)]); } return a; }, { color: K.teal, width: 3 });
    var sql = S.tex([6.6, -1.0], 'y=\\sqrt{x-2}', { color: K.teal, size: 1.0 });
    var dm = S.tex([6.6, -2.2], 'x-2\\ge 0\\iff x\\ge 2', { color: K.teal, size: 0.95 });
    var s1 = S.tex([2.0, 4.4], '\\sqrt{A^{2}}=|A|', { color: K.yellow, size: 1.5 });
    var s2 = S.tex([2.0, 3.0], '\\sqrt{A}\\text{ có nghĩa}\\iff A\\ge 0', { color: K.teal, size: 1.05 });
    var s3 = S.tex([2.0, 1.8], '\\text{xét dấu rồi bỏ }|\\ |', { color: K.orange, size: 1.05 });

    S.step('Tính $\\sqrt{(-3)^{2}}$: bình phương trước được $9$, căn bậc hai là $3$. Kết quả <b>không phải</b> $-3$, vì căn luôn không âm.',
      [S.write(c1)]);
    S.step('So sánh $A=x-3$ (đường xanh) với $\\sqrt{A^{2}}$. Khi $A$ nhận giá trị âm, điều gì xảy ra?',
      [S.fadeOut(c1, { dur: 0.4 }), S.create(gA, { dur: 1.6, delay: 0.3 }), S.write(gAl, { delay: 1.4 })]);
    S.step('Kéo $x$ từ $6$ sang $-2$. Điểm cam ($\\sqrt{A^{2}}$) trùng điểm xanh khi $A\\ge0$, và là <b>đối</b> của nó khi $A<0$.',
      [S.fadeIn([P, Q, link, rdA, rdR], { delay: 0.3 }), S.set(x, { v: -0.5, dur: 4, delay: 0.8, ease: 'inOut' })]);
    S.step('Điểm cam vạch nên chữ <b>V</b>: đồ thị của $|x-3|$. Vậy $\\sqrt{A^{2}}=|A|$.',
      [S.create(gR, { dur: 1.8 }), S.write(gRl, { delay: 1.2 }), S.set(x, { v: 3, dur: 1.5 })]);
    S.step('Ứng dụng: $\\sqrt{7-4\\sqrt3}$. Nhận ra $7-4\\sqrt3=(2-\\sqrt3)^{2}$ và $2>\\sqrt3$ nên giá trị tuyệt đối bỏ được.',
      [S.fadeOut([P, Q, link, rdA, rdR, gAl, gA, gR, gRl], { dur: 0.5 }), S.write(m1, { delay: 0.5 }), S.write(m2, { delay: 1.6 }), S.write(m3, { delay: 2.8 })]);
    S.step('Điều kiện xác định: $\\sqrt{A}$ chỉ có nghĩa khi $A\\ge0$; đồ thị $y=\\sqrt{x-2}$ bắt đầu từ $x=2$.',
      [S.fadeOut([m1, m2, m3], { dur: 0.5 }), S.create(sq, { delay: 0.5, dur: 1.5 }), S.write(sql, { delay: 1.5 }), S.write(dm, { delay: 2.2 })]);
    S.step('Tổng kết: $\\sqrt{A^{2}}=|A|$; đặt điều kiện $A\\ge0$ trước; khi rút gọn phải xét dấu bên trong.',
      [S.fadeOut([sq, sql, dm], { dur: 0.5 }), S.write(s1, { delay: 0.6 }), S.write(s2, { delay: 1.6 }), S.write(s3, { delay: 2.6 }), S.indicate(s1, { delay: 3.6 })], { wait: 1.2 });
  }
});
