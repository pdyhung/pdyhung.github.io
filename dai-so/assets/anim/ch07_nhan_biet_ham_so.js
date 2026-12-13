/* Hoạt hình ch07 bài 5: phép thử đường thẳng đứng nhận biết hàm số */
GeoAnim.register('ch07_nhan_biet_ham_so', {
  bbox: [-6, 4.5, 6, -4.5], axes: 'numbers',
  build: function (S, K) {
    var bg = K.bg || '#0f1117';
    var pf = function (x) { return x * x / 2 - 2; };
    var a = S.value(-3.1);
    var vl = S.segment(function () { return [a.s.v, -4.5]; }, function () { return [a.s.v, 4.5]; }, { color: K.orange, width: 2.5 });
    var par = S.graph(pf, -3.1, 3.1, { color: K.blue, width: 3 });
    var pt1 = S.point(function () { return [a.s.v, pf(a.s.v)]; }, { color: K.yellow, r: 6 });
    var cnt1 = S.tex([-5.8, -3.7], function () { return '\\text{số giao điểm với } x = ' + S.fmt(a.s.v, 1) + ':\\ 1'; }, { color: K.yellow, size: 0.95, anchor: 'left' });
    var pt2 = S.tex([-5.8, 3.0], 'y = \\dfrac{x^2}{2} - 2', { color: K.blue, size: 1, anchor: 'left' });
    var cir = S.circle([0, 0], 3, { color: K.purple, width: 3 });
    var inC = function () { return Math.abs(a.s.v) < 3; };
    var q1 = S.point(function () { return [a.s.v, Math.sqrt(Math.max(0, 9 - a.s.v * a.s.v))]; }, { color: K.red, r: 6, visible: inC });
    var q2 = S.point(function () { return [a.s.v, -Math.sqrt(Math.max(0, 9 - a.s.v * a.s.v))]; }, { color: K.red, r: 6, visible: inC });
    var cnt2 = S.tex([-5.7, 4.0], function () { return '\\text{số giao điểm: } ' + (inC() ? 2 : 0); }, { color: K.red, size: 0.95, anchor: 'left' });
    var ceq = S.tex([-5.7, 3.2], 'x^2 + y^2 = 9', { color: K.purple, size: 1, anchor: 'left' });
    var two = S.tex([3.6, 3.6], '\\text{một } x \\Rightarrow \\text{hai } y', { color: K.red, size: 0.95 });
    var A1 = S.point([-3, -1], { color: K.blue, r: 6, label: '(-3;\\ -1)', labelDir: [0.1, -0.7] });
    var B1 = S.point([-1, 2], { color: K.blue, r: 6, label: '(-1;\\ 2)', labelDir: [-0.2, 0.55] });
    var C1 = S.point([2, 3], { color: K.green, r: 6, label: '(2;\\ 3)', labelDir: [0.9, 0.2] });
    var D1 = S.point([2, -2], { color: K.red, r: 6, label: '(2;\\ -2)', labelDir: [0.95, -0.1] });
    var D2 = S.point([4, -2], { color: K.green, r: 6, label: '(4;\\ -2)', labelDir: [0.95, -0.1] });
    var v2 = S.segment([2, -4.5], [2, 4.5], { color: K.orange, dash: 8, width: 2 });
    var tb1 = S.tex([-5.8, -3.8], 'x = 2:\\ y = 3 \\text{ và } y = -2', { color: K.red, size: 0.95, anchor: 'left' });
    var tb2 = S.tex([-5.8, -3.8], '\\text{mỗi } x \\text{ một } y', { color: K.green, size: 0.95, anchor: 'left' });
    var xc = S.line([-3.5, -4.5], [-3.5, 4.5], { color: K.red, width: 3 });
    var yc = S.line([-6, -3], [6, -3], { color: K.green, width: 3 });
    var xct = S.tex([0.2, 3.6], 'x = c:\\ \\text{không là hàm số}', { color: K.red, size: 0.95 });
    var yct = S.tex([2.4, -2.4], 'y = c:\\ \\text{hàm hằng}', { color: K.green, size: 0.95 });
    var fin = S.tex([0, 3.6], '\\text{hàm số} \\iff \\text{mọi đường thẳng đứng cắt} \\le 1 \\text{ điểm}', { color: K.yellow, size: 0.95 });

    S.step('Làm sao biết một đường cong có phải là đồ thị hàm số? Ta quét một đường thẳng đứng $x = a$ qua đồ thị parabol.',
      [S.create(par, { dur: 1.5 }), S.write(pt2, { delay: 0.8 })]);
    S.step('Đường thẳng đứng chính là một đầu vào $a$. Nó chỉ cắt parabol tại <b>một</b> điểm: mỗi đầu vào có một đầu ra.',
      [S.fadeIn([vl, pt1, cnt1]), S.set(a, { v: 3.1, dur: 5, delay: 0.5, ease: 'inOut' })]);
    S.step('Đổi sang đường tròn $x^2 + y^2 = 9$ và quét lại từ bên trái.',
      [S.fadeOut([par, pt1, cnt1, pt2]), S.set(a, { v: -3.5, dur: 0.01 }), S.create(cir, { delay: 0.5, dur: 1.5 }), S.write(ceq, { delay: 1 })]);
    S.step('Với $-3 < x < 3$, đường thẳng đứng cắt đường tròn tại <b>hai</b> điểm: một đầu vào có hai đầu ra.',
      [S.fadeIn([q1, q2, cnt2]), S.set(a, { v: 3.5, dur: 5, delay: 0.3, ease: 'inOut' })]);
    S.step('Vậy đường tròn không phải đồ thị của hàm số. Chỉ cần một đường thẳng đứng cắt hai điểm là đủ để loại.',
      [S.set(a, { v: 1.5, dur: 1.5 }), S.write(two, { delay: 0.8 }), S.indicate([q1, q2], { color: K.red, delay: 1.2 })]);
    S.step('Với bảng số cũng vậy: hai điểm $(2;\\ 3)$ và $(2;\\ -2)$ cùng $x = 2$ thì không phải hàm số.',
      [S.fadeOut([cir, q1, q2, cnt2, ceq, two, vl]), S.fadeIn([A1, B1, C1, D1], { delay: 0.5 }), S.create(v2, { delay: 1 }), S.write(tb1, { delay: 1.4 })]);
    S.step('Nếu đổi $(2;\\ -2)$ thành $(4;\\ -2)$ thì mỗi $x$ chỉ có một $y$: lại là hàm số.',
      [S.fadeOut([tb1, v2]), S.fadeOut(D1, { dur: 0.6 }), S.fadeIn(D2, { delay: 0.6 }), S.write(tb2, { delay: 1.2 })]);
    S.step('Đường thẳng đứng $x = c$ không là đồ thị hàm số, còn đường thẳng ngang $y = c$ là hàm hằng.',
      [S.fadeOut([A1, B1, C1, D2, tb2]), S.create(xc, { delay: 0.3 }), S.create(yc, { delay: 0.8 }), S.write(xct, { delay: 1.2 }), S.write(yct, { delay: 1.8 })]);
    S.step('Tổng kết: là hàm số khi mọi đường thẳng đứng cắt đồ thị tại không quá một điểm.',
      [S.fadeOut([xct, yct, xc, yc]), S.write(fin, { delay: 0.5 }), S.indicate(fin, { delay: 1.5 })], { wait: 1.5 });
  }
});
