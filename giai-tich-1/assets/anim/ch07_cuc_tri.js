/* Hoạt hình ch07 bài 4: cực trị địa phương theo dấu hiệu thứ nhất. f(x) = x⁴/4 − x²/2 */
GeoAnim.register('ch07_cuc_tri', {
  bbox: [-4.2, 3.7, 4.2, -1.7], axes: 'numbers',
  build: function (S, K) {
    var f = function (x) { return x * x * x * x / 4 - x * x / 2; };
    var df = function (x) { return x * x * x - x; };
    var g = S.graph(f, -2, 2, { color: K.blue, width: 3.5 });
    var gl = S.tex([-4.0, 3.2], 'f(x) = \\dfrac{x^4}{4} - \\dfrac{x^2}{2}', { color: K.blue, size: 0.9, anchor: 'left' });
    var fd = S.tex([-4.0, 2.3], "f'(x) = x(x-1)(x+1)", { color: K.white, size: 0.9, anchor: 'left' });
    var xv = S.value(-1.7);
    var P = S.point(function () { return [xv.s.v, f(xv.s.v)]; }, { color: K.orange, r: 6 });
    var tang = S.line(P, function () { return [xv.s.v + 1, f(xv.s.v) + df(xv.s.v)]; }, { color: K.orange, width: 2.5 });
    var sl = S.tex([1.4, 3.2], function () { return "f'(x) = " + S.fmt(df(xv.s.v), 2); }, { color: K.orange, size: 0.9, anchor: 'left' });
    var m1 = S.point([-1, f(-1)], { color: K.green, r: 7 }), m0 = S.point([0, 0], { color: K.red, r: 7 }), m2 = S.point([1, f(1)], { color: K.green, r: 7 });
    var n1 = S.text([-1.0, -0.7], 'cực tiểu', { color: K.green, size: 0.85 });
    var n0 = S.text([0, 0.55], 'cực đại', { color: K.red, size: 0.85 });
    var n2 = S.text([1.0, -0.7], 'cực tiểu', { color: K.green, size: 0.85 });
    var cv = S.tex([-4.0, 2.9], "\\begin{array}{c|ccccccc} x & & -1 & & 0 & & 1 & \\\\ \\hline f' & - & 0 & + & 0 & - & 0 & + \\end{array}", { color: K.white, size: 0.8, anchor: 'left' });
    var w = S.tex([-4.0, -1.3], "f'(c) = 0 \\ \\text{nhưng } f' \\text{ không đổi dấu} \\Rightarrow \\text{không là cực trị}", { color: K.yellow, size: 0.65, anchor: 'left' });

    S.step('Xét $f(x) = \\dfrac{x^4}{4} - \\dfrac{x^2}{2}$. Cực trị là nơi đồ thị chuyển từ đi xuống sang đi lên (hoặc ngược lại).',
      [S.create(g, { dur: 1.6 }), S.write(gl, { delay: 1 })]);
    S.step('Điểm tới hạn là nghiệm của $f\'(x) = x(x-1)(x+1) = 0$, tức $x = -1,\\ 0,\\ 1$.',
      [S.write(fd)]);
    S.step('Cho điểm $P$ chạy từ trái sang phải cùng tiếp tuyến. Đến $x = -1$ hệ số góc đổi từ <b>âm sang dương</b>: đồ thị hết đi xuống, bắt đầu đi lên.',
      [S.create([P, tang], { dur: 0.6 }), S.write(sl, { delay: 0.4 }), S.set(xv, { v: -0.5, dur: 3.5, ease: 'inOut', delay: 0.8 }), S.create(m1, { delay: 2.3 })]);
    S.step('Đổi dấu $-\\to+$ nên $x = -1$ là điểm <b>cực tiểu</b>.',
      [S.fadeIn(n1)]);
    S.step('Tiếp tục: qua $x = 0$ hệ số góc đổi từ <b>dương sang âm</b>. Đổi dấu $+\\to-$ nên đó là điểm <b>cực đại</b>.',
      [S.set(xv, { v: 0.5, dur: 3, ease: 'inOut' }), S.create(m0, { delay: 1.5 }), S.fadeIn(n0, { delay: 1.8 })]);
    S.step('Qua $x = 1$ hệ số góc lại đổi từ $-$ sang $+$: một điểm <b>cực tiểu</b> nữa.',
      [S.set(xv, { v: 1.7, dur: 3, ease: 'inOut' }), S.create(m2, { delay: 1.3 }), S.fadeIn(n2, { delay: 1.6 })]);
    S.step('Tóm tắt bằng bảng xét dấu $f\'$. Cực trị nằm ở những điểm tới hạn mà $f\'$ <b>đổi dấu</b>.',
      [S.fadeOut([P, tang, sl, gl, fd]), S.write(cv, { delay: 0.5 })]);
    S.step('<b>Cẩn thận:</b> chỉ có $f\'(c) = 0$ chưa đủ. Chẳng hạn $y = x^3$ có $y\'(0) = 0$ nhưng $y\'\\ge 0$ ở cả hai bên, nên $0$ không là cực trị.',
      [S.fadeIn(w), S.indicate(w, { delay: 0.8 })], { wait: 1.5 });
  }
});
