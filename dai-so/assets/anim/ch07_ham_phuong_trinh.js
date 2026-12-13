/* Hoạt hình ch07 bài 2: từ phương trình hai ẩn đến hàm số y = f(x) */
GeoAnim.register('ch07_ham_phuong_trinh', {
  bbox: [-8, 6.5, 8, -4.5], axes: 'numbers',
  build: function (S, K) {
    var f = function (x) { return 6 - 3 * x; };
    var a = S.value(0.5);
    var eq1 = S.tex([-5, 5.2], '3x + y = 6', { color: K.white, size: 1.2 });
    var eq2 = S.tex([-5, 3.9], 'y = 6 - 3x', { color: K.blue, size: 1.2 });
    var g = S.graph(f, -0.1, 3.4, { color: K.blue, width: 3 });
    var vl = S.segment(function () { return [a.s.v, -4.5]; }, function () { return [a.s.v, 6.5]; }, { color: K.orange, width: 2.5 });
    var P = S.point(function () { return [a.s.v, f(a.s.v)]; }, { color: K.yellow, r: 6 });
    var lab = S.tex([-5, 2.2], function () { return 'x = ' + S.fmt(a.s.v, 1) + '\\;\\Rightarrow\\; y = ' + S.fmt(f(a.s.v), 1); }, { color: K.yellow, size: 1.05 });
    var fl = S.tex([-5, 1.0], 'f(2) = 6 - 3 \\cdot 2 = 0', { color: K.green, size: 1.05 });
    var eq3 = S.tex([-5, 5.2], 'y^2 = x', { color: K.white, size: 1.2 });
    var pts = [];
    for (var i = 0; i <= 60; i++) { var t = -2.4 + 4.8 * i / 60; pts.push([t * t, t]); }
    var par = S.path(pts, { color: K.purple, width: 3 });
    var sq = function (x) { return Math.sqrt(Math.max(0, x)); };
    var Q1 = S.point(function () { return [a.s.v, sq(a.s.v)]; }, { color: K.red, r: 6 });
    var Q2 = S.point(function () { return [a.s.v, -sq(a.s.v)]; }, { color: K.red, r: 6 });
    var two = S.tex([-5, 3.2], 'x = 4 \\Rightarrow y = 2 \\text{ hoặc } y = -2', { color: K.red, size: 1 });
    var sm = S.tex([-4.6, 2.0], 'y \\text{ không là hàm số của } x', { color: K.red, size: 1 });
    var fin = S.tex([-5, 5.2], 'y = f(x) \\iff \\text{mỗi } x \\text{ có} \\le 1 \\text{ giá trị } y', { color: K.yellow, size: 1, anchor: 'left' });

    S.step('Phương trình hai ẩn $3x + y = 6$ liên hệ $x$ với $y$. Liệu $y$ có là hàm số của $x$?',
      [S.write(eq1)]);
    S.step('Cô lập $y$: $y = 6 - 3x$. Mỗi giá trị $x$ cho ra một giá trị $y$, ta vẽ được đồ thị.',
      [S.write(eq2), S.create(g, { delay: 0.6, dur: 1.6 })]);
    S.step('Quét một đường thẳng đứng $x = a$ qua đồ thị: nó luôn cắt tại đúng <b>một</b> điểm.',
      [S.fadeIn([vl, P, lab]), S.set(a, { v: 3, dur: 3.5, delay: 0.5, ease: 'inOut' })]);
    S.step('Vậy $y$ là hàm số của $x$ với quy tắc $f(x) = 6 - 3x$. Chẳng hạn $f(2) = 0$.',
      [S.set(a, { v: 2, dur: 1 }), S.write(fl, { delay: 0.8 }), S.indicate(P, { delay: 1 })]);
    S.step('Xét $y^2 = x$. Với $x = 4$ có cả $y = 2$ lẫn $y = -2$.',
      [S.fadeOut([eq1, eq2, g, P, lab, fl]), S.write(eq3, { delay: 0.5 }), S.create(par, { delay: 0.6, dur: 1.5 }),
       S.set(a, { v: 4, dur: 1.5, delay: 2.2, ease: 'inOut' }), S.fadeIn([Q1, Q2], { delay: 2.2 })]);
    S.step('Một đường thẳng đứng cắt đường cong tại <b>hai</b> điểm: đầu vào $4$ có hai đầu ra, nên $y$ không là hàm số của $x$.',
      [S.write(two), S.write(sm, { delay: 1 }), S.indicate([Q1, Q2], { color: K.red, delay: 0.5 })]);
    S.step('Kết luận: $y$ là hàm số của $x$ khi mỗi $x$ có nhiều nhất một $y$; khi đó giải $y$ theo $x$ để lấy $f(x)$.',
      [S.fadeOut([eq3, two, sm]), S.write(fin, { delay: 0.5 })], { wait: 1.5 });
  }
});
