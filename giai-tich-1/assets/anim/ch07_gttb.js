/* Hoạt hình ch07 bài 1: định lý giá trị trung bình, f(x) = x³/8 − x trên [0 ; 4] */
GeoAnim.register('ch07_gttb', {
  bbox: [-2.6, 7.6, 8.6, -2.4], axes: 'numbers',
  build: function (S, K) {
    var f = function (x) { return x * x * x / 8 - x; };
    var df = function (x) { return 3 * x * x / 8 - 1; };
    var a = 0, b = 4, m = (f(b) - f(a)) / (b - a), c = Math.sqrt(16 / 3);
    var g = S.graph(f, -0.3, 4.4, { color: K.blue, width: 3.5 });
    var gl = S.tex([-2.4, 6.9], 'f(x) = \\dfrac{x^3}{8} - x', { color: K.blue, size: 0.95, anchor: 'left' });
    var A = S.point([a, f(a)], { color: K.orange, r: 6, label: 'A', labelDir: [-0.45, 0.35] });
    var B = S.point([b, f(b)], { color: K.orange, r: 6, label: 'B', labelDir: [0.4, -0.45] });
    var sec = S.line(A, B, { color: K.orange, width: 2.5 });
    var fm = S.tex([-2.4, 3.7], 'm = \\dfrac{f(4) - f(0)}{4 - 0} = \\dfrac{' + S.fmt(f(b), 0) + ' - ' + S.fmt(f(a), 0) + '}{4} = ' + S.fmt(m, 0), { color: K.orange, size: 0.85, anchor: 'left' });
    var t = S.value(0);
    var par = S.line(function () { return [0, t.s.v]; }, function () { return [1, 1 + t.s.v]; }, { color: K.teal, width: 2.5 });
    var tmin = f(c) - m * c;
    var C = S.point([c, f(c)], { color: K.yellow, r: 7, label: 'C', labelDir: [0.3, -0.5] });
    var tang = S.line(C, [c + 1, f(c) + m], { color: K.yellow, width: 3 });
    var cx = S.segment([c, 0], C, { color: K.yellow, width: 2, dash: 6 });
    var cl = S.tex([3.6, -1.7], 'c = \\dfrac{4}{\\sqrt 3} \\approx ' + S.fmt(c, 2), { color: K.yellow, size: 0.9, anchor: 'left' });
    var f2 = S.tex([-2.4, 2.4], "f'(c) = m \\Rightarrow \\dfrac{3c^2}{8} - 1 = 1", { color: K.yellow, size: 0.85, anchor: 'left' });
    var thm = S.tex([-2.4, 5.7], "\\exists\\, c \\in (a;b):\\ f'(c) = \\dfrac{f(b) - f(a)}{b - a}", { color: K.white, size: 0.9, anchor: 'left' });
    var cond = S.text([-2.4, 4.8], 'f liên tục trên $[a;b]$, khả vi trên $(a;b)$', { color: K.muted, size: 0.8, anchor: 'left' });

    S.step('Cho $f(x) = \\dfrac{x^3}{8} - x$ và đoạn $[0;\\,4]$. Đánh dấu hai điểm $A(0;\\,0)$ và $B(4;\\,4)$ trên đồ thị.',
      [S.create(g, { dur: 1.6 }), S.write(gl, { delay: 1 }), S.create([A, B], { delay: 1.5 })]);
    S.step('Nối $A$ với $B$ được cát tuyến. Hệ số góc của nó là <b>tốc độ thay đổi trung bình</b> của $f$ trên $[0;\\,4]$.',
      [S.create(sec), S.write(fm, { delay: 1 })]);
    S.step('Bây giờ tịnh tiến cát tuyến <b>song song với chính nó</b>, từ từ đi xuống phía dưới.',
      [S.create(par, { dur: 0.5 }), S.set(t, { v: -2, dur: 3, ease: 'inOut', delay: 0.6 })]);
    S.step('Dừng lại đúng lúc đường thẳng chỉ còn <b>chạm</b> đồ thị tại một điểm $C$: đó là vị trí thấp nhất mà nó còn gặp đồ thị.',
      [S.set(t, { v: tmin, dur: 2, ease: 'inOut' }), S.create(C, { delay: 1.6 })]);
    S.step('Đường thẳng chạm đồ thị mà không cắt nó chính là <b>tiếp tuyến</b> tại $C$, và nó song song với $AB$.',
      [S.create(tang, { dur: 0.8 }), S.fadeOut(par, { delay: 0.9 }), S.create(cx, { delay: 0.9 }), S.write(cl, { delay: 1.2 })]);
    S.step('Hai đường song song có cùng hệ số góc: $f\'(c) = m = 1$. Giải $\\dfrac{3c^2}{8} - 1 = 1$ ta được $c = \\dfrac{4}{\\sqrt 3} \\approx ' + S.fmt(c, 2) + '$, nằm trong $(0;\\,4)$.',
      [S.write(f2)]);
    S.step('Đó là <b>định lý giá trị trung bình</b>: tồn tại $c$ trong khoảng $(a;\\,b)$ sao cho tốc độ tức thời bằng tốc độ trung bình.',
      [S.write(thm), S.fadeIn(cond, { delay: 1.2 })]);
    S.step('Điều kiện bắt buộc: $f$ <b>liên tục</b> trên đoạn và <b>khả vi</b> trong khoảng. Thiếu một điều kiện, kết luận có thể sai.',
      [S.indicate([thm, cond], { dur: 1.2 }), S.indicate(tang, { delay: 0.6 })], { wait: 1.5 });
  }
});
